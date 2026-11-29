import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { filterServices, formatPrice, requestLink, type Service } from '../src/lib/catalog.ts';
import { exploreNav, legalNav, mainNav } from '../src/lib/nav.ts';
import { accountPaths, contentSlugs, resolveRoute } from '../src/lib/routes.ts';
import { contentTitles } from '../src/lib/titles.ts';

const read = (path: string) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const services: Service[] = read('src/content/services.json');

test('catalog has 77 unique services in two categories', () => {
  assert.equal(services.length, 77);
  assert.equal(new Set(services.map((s) => s.slug)).size, 77);
  assert.equal(filterServices(services, '', 'individual').length, 17);
  assert.equal(filterServices(services, '', 'business').length, 60);
});

test('unconfirmed prices are withheld', () => {
  const held = services.filter((s) => s.priceUsd === null).map((s) => s.code);
  assert.deepEqual(held, ['17g', '25', '26', '30', '35', '36', '37', '38', '39', '42']);
  assert.ok(services.every((s) => s.priceUsd === null || s.priceUsd > 0));
});

test('price and search helpers', () => {
  assert.equal(formatPrice({ priceUsd: 1200, unit: null }), '$1,200');
  assert.equal(formatPrice({ priceUsd: 10, unit: 'per hour' }), '$10 per hour');
  assert.equal(formatPrice({ priceUsd: null, unit: 'per year' }), 'Contact us for pricing');
  assert.ok(filterServices(services, 'FEDERAL return', 'all').some((s) => s.code === '01'));
  assert.equal(filterServices(services, 'no-such-service', 'all').length, 0);
  assert.equal(requestLink('a@example.com', 'A & B'), 'mailto:a@example.com?subject=Service%20request%3A%20A%20%26%20B');
});

test('old WordPress URLs resolve', () => {
  assert.deepEqual(resolveRoute('/'), { page: 'home' });
  assert.deepEqual(resolveRoute('/shop/'), { page: 'services' });
  for (const slug of contentSlugs) {
    assert.deepEqual(resolveRoute(`/${slug}/`), { page: 'content', slug });
    assert.ok(existsSync(new URL(`../src/content/${slug}.json`, import.meta.url)));
    assert.ok(read(`src/content/${slug}.json`).blocks.length > 0);
  }
  for (const path of accountPaths) assert.equal(resolveRoute(`/${path}/`).page, 'account');
  assert.equal(resolveRoute('/account/orders/').page, 'account');
  for (const s of services) assert.deepEqual(resolveRoute(`/product/${s.slug}/`), { page: 'service', slug: s.slug });
  assert.equal(resolveRoute('/nope').page, 'not-found');
  assert.equal(resolveRoute('/about/extra').page, 'not-found');
});

test('content titles match content files', () => {
  for (const slug of contentSlugs) assert.equal(contentTitles[slug], read(`src/content/${slug}.json`).title);
});

test('header and footer links open real pages', () => {
  for (const [label, href] of [...mainNav, ...exploreNav, ...legalNav]) {
    assert.notEqual(resolveRoute(href).page, 'not-found', `${label} ${href}`);
  }
  assert.deepEqual(mainNav.at(-1), ['Contact Us', '/contact/']);
});

test('Cloudflare serves deep links from the single-page app', () => {
  const config = read('wrangler.jsonc');
  assert.equal(config.name, 'mysafaritax-com');
  assert.equal(config.assets.directory, './dist');
  assert.equal(config.assets.not_found_handling, 'single-page-application');
});
