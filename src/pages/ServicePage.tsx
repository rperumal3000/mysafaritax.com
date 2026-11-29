import { Button, Container, Stack, Typography } from '@mui/material';
import { PageHeader } from '../components/Common';
import { Link } from '../components/Link';
import { contact } from '../data';
import { formatPrice, requestLink, type Service } from '../lib/catalog';

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <PageHeader title={service.name} subtitle={service.category === 'individual' ? 'Individual service' : 'Business service'} />
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="h3" component="p" color="secondary">{formatPrice(service)}</Typography>
          {service.description && <Typography>{service.description}</Typography>}
          <Typography color="text.secondary">Online ordering is not available yet. Email us to request this service.</Typography>
          <Button href={requestLink(contact.email, service.name)} variant="contained" size="large">Request this service</Button>
          <Button component={Link} href="/services/">Back to all services</Button>
        </Stack>
      </Container>
    </>
  );
}
