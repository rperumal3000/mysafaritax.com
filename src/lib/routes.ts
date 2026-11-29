export const contentSlugs = [
  'about',
  'quality-and-security',
  'payroll-processing-services',
  'book-keeping-services',
  'privacy',
  'safari-tax-llc-terms-of-use',
  'my-safari-tax-terms-of-use',
  'mysafaritax-terms-of-service',
] as const;
export type ContentSlug = (typeof contentSlugs)[number];

/** Old WordPress account and commerce URLs. These need the PilotCore backend. */
export const accountPaths = [
  'login', 'register', 'logout', 'account', 'password-reset', 'client', 'client-list',
  'profile', 'members', 'welcome', 'cart', 'checkout', 'payment', 'mc_unsubscribe',
] as const;

export type Route =
  | { page: 'home' | 'services' | 'team' | 'contact' | 'account' | 'not-found' }
  | { page: 'content'; slug: ContentSlug }
  | { page: 'service'; slug: string };

export function resolveRoute(pathname: string): Route {
  const [first = '', second, ...rest] = pathname.split('/').filter(Boolean);
  if (!first) return { page: 'home' };
  if (first === 'product' && second && !rest.length) return { page: 'service', slug: second };
  if (first === 'account') return { page: 'account' };
  if (second) return { page: 'not-found' };
  if (first === 'services' || first === 'shop') return { page: 'services' };
  if (first === 'our-team') return { page: 'team' };
  if (first === 'contact') return { page: 'contact' };
  if ((accountPaths as readonly string[]).includes(first)) return { page: 'account' };
  const slug = contentSlugs.find((item) => item === first);
  return slug ? { page: 'content', slug } : { page: 'not-found' };
}
