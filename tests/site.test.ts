import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { filterServices, formatPrice, requestLink, type Service } from '../src/lib/catalog.ts';
import { icons } from '../src/lib/icons.ts';
import { discoveryNav, legalNav, mainNav, policyNav } from '../src/lib/nav.ts';
import { homeSections } from '../src/lib/sections.ts';
import { accountPaths, contentSlugs, resolveRoute, sectionIds } from '../src/lib/routes.ts';
import { contentTitles } from '../src/lib/titles.ts';

const text = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const read = (path: string) => JSON.parse(text(path));
const services: Service[] = read('src/content/services.json');
const details: Record<string, { subtitle: string; description: string; icon: string }> = read('src/content/service-details.json');

test('catalog has 77 unique services in two categories', () => {
  assert.equal(services.length, 77);
  assert.equal(new Set(services.map((s) => s.slug)).size, 77);
  assert.equal(filterServices(services, '', 'individual').length, 17);
  assert.equal(filterServices(services, '', 'business').length, 60);
});

test('every service has a subtitle, detailed description and icon', () => {
  assert.deepEqual(Object.keys(details).sort(), services.map((s) => s.code).sort());
  for (const [code, item] of Object.entries(details)) {
    assert.ok(item.subtitle.length > 10, `${code} subtitle`);
    assert.ok(item.description.length >= 100, `${code} description`);
    assert.ok(icons[item.icon], `${code} icon ${item.icon}`);
  }
  assert.equal(new Set(Object.values(details).map((d) => d.description)).size, 77);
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
  assert.deepEqual(resolveRoute('/shop/'), { page: 'shop' });
  assert.deepEqual(resolveRoute('/services/'), { page: 'shop' });
  assert.deepEqual(resolveRoute('/about/'), { page: 'home', section: 'about' });
  assert.deepEqual(resolveRoute('/our-team/'), { page: 'home', section: 'team' });
  assert.deepEqual(resolveRoute('/payroll-processing-services/'), { page: 'home', section: 'payroll' });
  assert.deepEqual(resolveRoute('/book-keeping-services/'), { page: 'home', section: 'bookkeeping' });
  assert.deepEqual(resolveRoute('/contact/'), { page: 'home', section: 'contact' });
  for (const slug of contentSlugs) {
    assert.deepEqual(resolveRoute(`/${slug}/`), { page: 'content', slug });
    assert.ok(existsSync(new URL(`../src/content/${slug}.json`, import.meta.url)));
    assert.ok(read(`src/content/${slug}.json`).blocks.length > 0);
  }
  for (const path of accountPaths) assert.equal(resolveRoute(`/${path}/`).page, 'account');
  assert.equal(resolveRoute('/account/orders/').page, 'account');
  for (const s of services) assert.deepEqual(resolveRoute(`/product/${s.slug}/`), { page: 'shop', service: s.slug });
  assert.equal(resolveRoute('/nope').page, 'not-found');
  assert.equal(resolveRoute('/constructor').page, 'not-found');
  assert.equal(resolveRoute('/about/extra').page, 'not-found');
});

test('content titles match content files', () => {
  for (const slug of contentSlugs) assert.equal(contentTitles[slug], read(`src/content/${slug}.json`).title);
});

test('menu and footer links open real pages and sections', () => {
  const home = text('src/pages/HomePage.tsx');
  for (const [label, href] of [...mainNav, ...legalNav, ...discoveryNav, ...policyNav]) {
    const [path, hash] = href.split('#');
    assert.notEqual(resolveRoute(path).page, 'not-found', `${label} ${href}`);
    if (hash && resolveRoute(path).page === 'home') assert.ok((sectionIds as readonly string[]).includes(hash), hash);
  }
  for (const id of sectionIds) assert.ok(home.includes(`<Section id="${id}"`), id);
  assert.deepEqual(mainNav.at(-1), ['Contact Us', '/#contact']);
});

test('footer has the legal links and every legal page link opens', () => {
  assert.deepEqual(legalNav.slice(0, 4).map(([label]) => label), ['Legal', 'Privacy', 'Security', 'Terms of Service']);
  const links = read('src/content/legal.json').blocks.flatMap((block: { links?: { href: string }[] }) => block.links ?? []);
  assert.equal(links.length, 8);
  for (const { href } of links) assert.equal(resolveRoute(href).page, 'content', href);
});

test('sections are numbered in page order and the policy expands in place', () => {
  assert.deepEqual(homeSections.map((s) => s.number), ['01', '02', '03', '04', '05', '06', '07']);
  const home = text('src/pages/HomePage.tsx');
  const order = homeSections.map((s) => home.indexOf(`<Section id="${s.id}"`));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(home.includes('<InlinePolicy />'));
  assert.ok(!home.includes('href="/quality-and-security/"'));
});

test('shop requests offer call or email, and old policies stay out of the footer', () => {
  const shop = text('src/pages/ShopPage.tsx');
  assert.ok(shop.includes('href={telLink}') && shop.includes('href={requestLink(contact.email, service.name)}'));
  const footer = [...legalNav, ...discoveryNav, ...policyNav].map(([, href]) => href as string);
  assert.ok(!footer.includes('/mysafaritax-terms-of-service/') && !footer.includes('/privacy-statement-2018/'));
});

test('contact line lists Zelle and working hours, with no Sunday hours', () => {
  const bar = text('src/components/ContactBar.tsx');
  assert.ok(bar.includes("'Zelle'"));
  assert.ok(bar.indexOf('contact.hours') > bar.indexOf('mailto:'));
  assert.deepEqual(Object.keys(JSON.parse(text('src/content/site.json')).contact.hours), ['Mon-Sat']);
});

test('Cloudflare serves deep links from the single-page app', () => {
  const config = read('wrangler.jsonc');
  assert.equal(config.name, 'mysafaritax-com');
  assert.equal(config.assets.directory, './dist');
  assert.equal(config.assets.not_found_handling, 'single-page-application');
});
