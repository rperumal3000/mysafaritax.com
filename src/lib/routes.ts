export const contentSlugs = [
  'legal',
  'privacy',
  'security',
  'terms-of-service',
  'quality-and-security',
  'privacy-statement-2018',
  'safari-tax-llc-terms-of-use',
  'my-safari-tax-terms-of-use',
  'mysafaritax-terms-of-service',
] as const;
export type ContentSlug = (typeof contentSlugs)[number];

/** Sections of the single-page home screen, in page order. */
export const sectionIds = ['about', 'solutions', 'bookkeeping', 'payroll', 'quality', 'team', 'contact'] as const;
export type SectionId = (typeof sectionIds)[number];

/** Old WordPress page URLs that are now sections of the home page. */
const sectionPaths: Record<string, SectionId> = {
  about: 'about',
  'book-keeping-services': 'bookkeeping',
  'payroll-processing-services': 'payroll',
  'our-team': 'team',
  contact: 'contact',
};

/** Old WordPress account and commerce URLs. These need the PilotCore backend. */
export const accountPaths = [
  'login', 'register', 'logout', 'account', 'password-reset', 'client', 'client-list',
  'profile', 'members', 'welcome', 'cart', 'checkout', 'payment', 'mc_unsubscribe',
] as const;

export type Route =
  | { page: 'home'; section?: SectionId }
  | { page: 'shop'; service?: string }
  | { page: 'account' | 'not-found' }
  | { page: 'content'; slug: ContentSlug };

export function resolveRoute(pathname: string): Route {
  const [first = '', second, ...rest] = pathname.split('/').filter(Boolean);
  if (!first) return { page: 'home' };
  if (first === 'product' && second && !rest.length) return { page: 'shop', service: second };
  if (first === 'account') return { page: 'account' };
  if (second) return { page: 'not-found' };
  if (first === 'shop' || first === 'services') return { page: 'shop' };
  if (Object.hasOwn(sectionPaths, first)) return { page: 'home', section: sectionPaths[first] };
  if ((accountPaths as readonly string[]).includes(first)) return { page: 'account' };
  const slug = contentSlugs.find((item) => item === first);
  return slug ? { page: 'content', slug } : { page: 'not-found' };
}
