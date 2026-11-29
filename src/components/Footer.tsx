import { Box } from '@mui/material';
import { legalNav } from '../lib/nav';
import { goldLight, navy } from '../theme';
import { BrandMark } from './Brand';
import { Discovery } from './Discovery';
import { Link } from './Link';

/** Matches the USLN footer (safari-theme.css: .site-footer). */
export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: navy, color: 'white', lineHeight: 'normal', borderTop: '1px solid #ffffff14',
        py: '48px', px: 'max(24px, calc((100% - 1200px) / 2))',
        '& a': { color: 'inherit', textDecoration: 'none' },
        '& a:hover': { color: goldLight },
        '& a:focus-visible, & summary:focus-visible': { outline: `2px solid ${goldLight}`, outlineOffset: 3 },
      }}
    >
      <Discovery />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <BrandMark />
        <div>
          <Box component="strong" sx={{ display: 'block', fontSize: '1rem' }}>MySafariTax</Box>
          <Box component="span" sx={{ display: 'block', color: '#aab4c8', fontSize: '.72rem', mt: '2px' }}>Tax, bookkeeping and payroll services</Box>
        </div>
      </Box>
      <Box component="p" sx={{ color: '#aab4c8', fontSize: '.78rem', lineHeight: 1.7, maxWidth: 980, my: '24px', mx: 0 }}>
        MySafariTax serves individuals and businesses with tax preparation, bookkeeping, payroll and related business services. Service
        listings and prices are informational and website content is not tax or legal advice for your situation. A specialist will confirm
        the exact scope and fee. Services are subject to the applicable engagement and service agreements.
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '20px', color: '#7f8aa1', fontSize: '.78rem', '@media (max-width:640px)': { flexDirection: 'column' } }}>
        <span>© {new Date().getFullYear()} MySafariTax. All rights reserved. · v{__APP_VERSION__}</span>
        <Box component="nav" aria-label="Footer links" sx={{ display: 'flex', flexWrap: 'wrap', gap: '0 18px', '& a': { whiteSpace: 'nowrap', '@media (max-width:640px)': { py: '14px' } } }}>
          {legalNav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </Box>
      </Box>
    </Box>
  );
}
