import { Box } from '@mui/material';
import { useState, type ReactNode } from 'react';
import { catalog } from '../data';
import { filterServices } from '../lib/catalog';
import { discoveryNav, policyNav } from '../lib/nav';
import { Link } from './Link';

const serviceLinks = (category: 'individual' | 'business') =>
  filterServices(catalog, '', category).map((service) => [service.name, `/product/${service.slug}/`] as const);

const groups = [
  ['Browse all individual tax services', serviceLinks('individual')],
  ['Browse all business services', serviceLinks('business')],
  ['Browse all policies and terms', policyNav],
] as const;

/** A closed group renders no links, which keeps the first screen light on phones. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Box component="details" onToggle={(event) => setOpen((event.currentTarget as HTMLDetailsElement).open)} sx={{ borderTop: '1px solid #ffffff25', py: '12px', '@media (max-width:640px)': { py: 0, '& a': { py: '8px' } } }}>
      <Box component="summary" sx={{ cursor: 'pointer', '@media (max-width:640px)': { py: '15px' } }}>{title}</Box>
      {open && (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '13px', pt: '20px', '@media (max-width:640px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } }}>
          {children}
        </Box>
      )}
    </Box>
  );
}

/** Matches the USLN footer discovery block (styles.css: .discovery-footer). */
export function Discovery() {
  return (
    <Box component="section" aria-label="Service discovery" sx={{ mb: '35px', pb: '30px', borderBottom: '1px solid #ffffff30', fontSize: 12 }}>
      <Box component="nav" aria-label="Explore" sx={{ display: 'flex', flexWrap: 'wrap', gap: '15px 25px', mb: '23px', '@media (max-width:640px)': { rowGap: 0, '& a': { py: '15px' } } }}>
        {discoveryNav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </Box>
      {groups.map(([title, links]) => (
        <Group key={title} title={title}>
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </Group>
      ))}
    </Box>
  );
}
