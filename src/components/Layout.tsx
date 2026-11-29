import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import { useState, type ReactNode } from 'react';
import { contact, telLink } from '../data';
import { goldLight, navy } from '../theme';
import { Link } from './Link';

const nav = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['About', '/about/'],
  ['Our Team', '/our-team/'],
  ['Quality & Security', '/quality-and-security/'],
  ['Contact', '/contact/'],
] as const;

const legal = [
  ['Privacy', '/privacy/'],
  ['Terms of Use', '/safari-tax-llc-terms-of-use/'],
  ['Terms of Service', '/mysafaritax-terms-of-service/'],
  ['Online Tax Preparation Terms', '/my-safari-tax-terms-of-use/'],
] as const;

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const current = (href: string) => (path.replace(/\/*$/, '/') === href ? ('page' as const) : undefined);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box component="a" href="#main" sx={{ position: 'absolute', left: -9999, '&:focus': { left: 8, top: 8, zIndex: 2000, bgcolor: 'white', p: 1 } }}>
        Skip to content
      </Box>
      <AppBar position="sticky" sx={{ bgcolor: navy }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 2 }}>
            <Typography component={Link} href="/" sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 800, fontSize: '1.15rem', mr: 'auto' }}>
              MySafari<Box component="span" sx={{ color: goldLight }}>Tax</Box>
            </Typography>
            <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
              {nav.map(([label, href]) => (
                <Button key={href} component={Link} href={href} aria-current={current(href)} sx={{ color: current(href) ? goldLight : 'white' }}>
                  {label}
                </Button>
              ))}
            </Box>
            <IconButton color="inherit" aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260 }}>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)} sx={{ m: 1 }}>
            <CloseIcon />
          </IconButton>
          <List component="nav" aria-label="Mobile">
            {nav.map(([label, href]) => (
              <ListItemButton key={href} component={Link} href={href} selected={Boolean(current(href))} onClick={() => setOpen(false)}>
                <ListItemText primary={label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
      <Box component="main" id="main" sx={{ flex: 1 }}>{children}</Box>
      <Box component="footer" sx={{ bgcolor: navy, color: '#cfd6e5', py: 5 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ justifyContent: 'space-between' }}>
            <Box>
              <Typography sx={{ color: 'white', fontWeight: 800 }}>MySafariTax</Typography>
              <Typography variant="body2">
                <a href={`mailto:${contact.email}`} style={{ color: 'inherit' }}>{contact.email}</a>
                {' · '}
                <a href={telLink} style={{ color: 'inherit' }}>{contact.phone}</a>
              </Typography>
            </Box>
            <Box component="nav" aria-label="Legal" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {legal.map(([label, href]) => (
                <Typography key={href} component={Link} href={href} variant="body2" sx={{ color: 'inherit' }}>{label}</Typography>
              ))}
            </Box>
          </Stack>
          <Typography variant="body2" sx={{ mt: 3, color: '#98a2b8' }}>
            © {new Date().getFullYear()} MySafariTax. All rights reserved. · v{__APP_VERSION__}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
