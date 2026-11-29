import { Box, Container, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { homeSections, type SectionId } from '../lib/sections';
import { goldLight, navy } from '../theme';

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Box sx={{ bgcolor: navy, color: 'white', py: { xs: 5, md: 7 } }}>
      <Container maxWidth="lg">
        <Typography variant="h1">{title}</Typography>
        {subtitle && <Typography sx={{ mt: 1.5, color: goldLight }}>{subtitle}</Typography>}
      </Container>
    </Box>
  );
}

export function Grid({ children, columns = 3 }: { children: ReactNode; columns?: 2 | 3 | 4 }) {
  return (
    <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: `repeat(${columns}, minmax(0, 1fr))` } }}>
      {children}
    </Box>
  );
}

/** One section of the single-page home screen. */
export function Section({ id, title, intro, shaded, children }: { id: SectionId; title: string; intro?: string; shaded?: boolean; children: ReactNode }) {
  const { number, label } = homeSections.find((section) => section.id === id)!;
  return (
    <Box component="section" id={id} aria-labelledby={`${id}-title`} sx={{ scrollMarginTop: 76, py: { xs: 6, md: 9 }, bgcolor: shaded ? 'white' : 'transparent' }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: { xs: 1.5, sm: 2.5 } }}>
          <Box aria-hidden sx={{ flexShrink: 0, p: { xs: '9px', sm: '12px' }, borderRadius: '10px', bgcolor: '#f4e9d5', color: '#8b6429', fontSize: { xs: 16, sm: 20 }, fontWeight: 800, lineHeight: 1.2 }}>
            {number}
          </Box>
          <div>
            <Typography sx={{ color: 'secondary.main', fontSize: 11, fontWeight: 800, letterSpacing: '.15em', textTransform: 'uppercase', mb: 0.5 }}>{label}</Typography>
            <Typography variant="h2" id={`${id}-title`} sx={{ maxWidth: 760 }}>{title}</Typography>
          </div>
        </Box>
        {intro && <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 760 }}>{intro}</Typography>}
        <Box sx={{ mt: 4 }}>{children}</Box>
      </Container>
    </Box>
  );
}

export function InfoCard({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <Box sx={{ bgcolor: 'white', border: '1px solid #e3e8f0', borderRadius: 1.5, p: 3 }}>
      <Typography variant="h4" component="h3" gutterBottom>{title}</Typography>
      {text && <Typography variant="body2" color="text.secondary">{text}</Typography>}
      {children}
    </Box>
  );
}
