import { Box, Button, Card, CardContent, Chip, Container, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { formatPrice, type Service } from '../lib/catalog';
import { goldLight, navy } from '../theme';
import { Link } from './Link';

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

export function Grid({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' } }}>
      {children}
    </Box>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card variant="outlined" sx={{ display: 'flex' }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Stack spacing={1.5} sx={{ flex: 1, alignItems: 'flex-start' }}>
          <Chip size="small" label={service.category === 'individual' ? 'Individual' : 'Business'} />
          <Typography variant="h4" component="h3">{service.name}</Typography>
          {service.description && <Typography variant="body2" color="text.secondary">{service.description}</Typography>}
          <Typography color="secondary" sx={{ fontWeight: 800, mt: 'auto !important' }}>{formatPrice(service)}</Typography>
          <Button component={Link} href={`/product/${service.slug}/`} variant="outlined" aria-label={`View details: ${service.name}`}>
            View details
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
