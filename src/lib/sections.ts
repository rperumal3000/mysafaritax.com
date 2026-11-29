/** Home page sections in page order. The number is shown beside each heading and in the hero index. */
export const homeSections = [
  { id: 'about', number: '01', label: 'About us' },
  { id: 'solutions', number: '02', label: 'Solutions' },
  { id: 'bookkeeping', number: '03', label: 'Bookkeeping' },
  { id: 'payroll', number: '04', label: 'Payroll' },
  { id: 'standards', number: '05', label: 'Our standards' },
  { id: 'team', number: '06', label: 'Our team' },
  { id: 'contact', number: '07', label: 'Contact' },
] as const;
export type SectionId = (typeof homeSections)[number]['id'];
export const sectionIds: readonly SectionId[] = homeSections.map((section) => section.id);
