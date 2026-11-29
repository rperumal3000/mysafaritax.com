import { Box } from '@mui/material';
import { catalog, contact, telLink } from '../data';
import { filterServices } from '../lib/catalog';
import { exploreNav, legalNav } from '../lib/nav';
import { goldLight, navy } from '../theme';
import { BrandMark } from './Brand';
import { Link } from './Link';

const groups = [
  ['Browse all individual tax services', filterServices(catalog, '', 'individual')],
  ['Browse all business services', filterServices(catalog, '', 'business')],
] as const;

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: navy, color: 'white', borderTop: '1px solid #ffffff14',
        py: 6, px: 'max(24px, calc((100% - 1200px) / 2))',
        '& a': { color: 'inherit' },
        '& a:hover': { color: goldLight },
        '& a:focus-visible, & summary:focus-visible': { outline: `2px solid ${goldLight}`, outlineOffset: 3 },
      }}
    >
      <Box component="section" aria-label="Service discovery" sx={{ mb: '35px', pb: '30px', borderBottom: '1px solid #ffffff30', fontSize: 12, '& a': { textDecoration: 'none' } }}>
        <Box component="nav" aria-label="Explore" sx={{ display: 'flex', flexWrap: 'wrap', gap: '15px 25px', mb: '23px' }}>
          {exploreNav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </Box>
        {groups.map(([title, services]) => (
          <Box component="details" key={title} sx={{ borderTop: '1px solid #ffffff25', py: 1.5 }}>
            <Box component="summary" sx={{ cursor: 'pointer' }}>{title}</Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '13px', pt: 2.5, '@media (max-width:640px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' } }}>
              {services.map((service) => <Link key={service.slug} href={`/product/${service.slug}/`}>{service.name}</Link>)}
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <BrandMark />
        <div>
          <Box component="strong" sx={{ display: 'block', fontSize: '1rem' }}>MySafariTax</Box>
          <Box component="span" sx={{ display: 'block', color: '#aab4c8', fontSize: '.72rem', mt: '2px' }}>Tax, bookkeeping and payroll services</Box>
        </div>
      </Box>
      <Box sx={{ color: '#aab4c8', fontSize: '.78rem', lineHeight: 1.7, maxWidth: 980, my: 3 }}>
        <Box component="p" sx={{ mt: 0 }}>
          Service listings and prices are informational. Scope and fees are confirmed for each engagement, and website content is not
          tax or legal advice for your situation. Please do not send Social Security numbers, card numbers or bank details by email or chat.
        </Box>
        <Box component="p" sx={{ mb: 0 }}>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>{' · '}<a href={telLink}>{contact.phone}</a>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2.5, color: '#7f8aa1', fontSize: '.78rem', '@media (max-width:640px)': { flexDirection: 'column' } }}>
        <span>© {new Date().getFullYear()} MySafariTax. All rights reserved. · v{__APP_VERSION__}</span>
        <Box component="nav" aria-label="Legal" sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px 18px', '& a': { textDecoration: 'none', whiteSpace: 'nowrap' } }}>
          {legalNav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </Box>
      </Box>
    </Box>
  );
}
