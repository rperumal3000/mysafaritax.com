import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import { Box, IconButton } from '@mui/material';
import { useEffect, useState } from 'react';
import { goldLight, navy, wrap } from '../theme';
import { BrandMark } from './Brand';
import { Link } from './Link';
import { mainNav } from '../lib/nav';

const tablet = '@media (max-width:1050px)';
const mobile = '@media (max-width:820px)';

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const current = path.replace(/\/*$/, '/');

  return (
    <Box
      component="header"
      onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}
      sx={{ position: 'sticky', top: 0, zIndex: 1100, bgcolor: navy, color: 'white', boxShadow: '0 10px 30px #0f172a29', maxHeight: '100dvh', overflowY: 'auto' }}
    >
      <Box sx={{ ...wrap, minHeight: 76, display: 'flex', alignItems: 'center', justifyContent: 'space-between', columnGap: 3, [mobile]: { minHeight: 70, flexWrap: 'wrap', pt: '14px', pb: open ? 0 : '14px' } }}>
        <Box component={Link} href="/" onClick={() => setOpen(false)} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'white', textDecoration: 'none' }}>
          <BrandMark />
          <Box component="span" sx={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2 }}>
            MySafariTax
            <Box component="small" sx={{ display: 'block', color: '#cfd6e5', fontSize: 9, fontWeight: 700, letterSpacing: '.5px', textTransform: 'uppercase' }}>
              Tax, Bookkeeping &amp; Payroll
            </Box>
          </Box>
        </Box>
        <IconButton
          color="inherit"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="header-navigation"
          onClick={() => setOpen(!open)}
          sx={{ display: 'none', width: 44, height: 44, [mobile]: { display: 'inline-flex', ml: 'auto' } }}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
        <Box
          component="nav"
          id="header-navigation"
          aria-label="Main"
          sx={{
            display: 'flex', alignItems: 'center', gap: '22px', fontSize: 12, fontWeight: 600,
            [tablet]: { gap: '12px', fontSize: 11 },
            [mobile]: { display: open ? 'flex' : 'none', width: '100%', flexDirection: 'column', alignItems: 'stretch', gap: 0, pt: 0.5, pb: 2.5 },
            '& a': { color: 'inherit', textDecoration: 'none', [mobile]: { py: '13px', fontSize: 14 } },
            '& a:hover, & a[aria-current="page"]': { color: goldLight },
            '& a:focus-visible': { outline: `2px solid ${goldLight}`, outlineOffset: 3 },
            '& a:last-of-type': {
              bgcolor: goldLight, color: navy, px: 2, py: '12px', borderRadius: '10px',
              [mobile]: { mt: 1, textAlign: 'center' },
            },
          }}
        >
          {mainNav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current === href || (href === '/shop/' && current.startsWith('/product/')) ? 'page' : undefined} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
