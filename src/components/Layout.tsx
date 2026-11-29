import { Box } from '@mui/material';
import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box component="a" href="#main" sx={{ position: 'absolute', left: -9999, '&:focus': { left: 8, top: 8, zIndex: 2000, bgcolor: 'white', p: 1 } }}>
        Skip to content
      </Box>
      <Header path={path} />
      <Box component="main" id="main" sx={{ flex: 1 }}>{children}</Box>
      <Footer />
    </Box>
  );
}
