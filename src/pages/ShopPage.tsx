import { Box, Button, Container, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Grid, PageHeader } from '../components/Common';
import { contact, telLink } from '../data';
import { filterServices, formatPrice, requestLink, type Category, type Service } from '../lib/catalog';
import { icons } from '../lib/icons';
import { shopCatalog } from '../shopData';

function ServiceCard({ service, selected }: { service: Service; selected: boolean }) {
  // Phones show three lines until "Read more"; larger screens always show the full text.
  const [open, setOpen] = useState(selected);
  const [contacting, setContacting] = useState(false);
  return (
    <Box
      component="article"
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      sx={{ scrollMarginTop: 16, contentVisibility: 'auto', containIntrinsicHeight: 'auto 300px', display: 'flex', flexDirection: 'column', bgcolor: 'white', borderRadius: 1.5, p: { xs: 2, sm: 3 }, border: selected ? '2px solid #8b6429' : '1px solid #e3e8f0' }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
        <Box component="span" aria-hidden="true" sx={{ width: 28, height: 28, flexShrink: 0, display: 'grid', placeItems: 'center', borderRadius: 1, bgcolor: '#f1f3f5', color: '#425466', fontFamily: 'system-ui, sans-serif', fontSize: 20, lineHeight: 1 }}>
          {icons[service.icon ?? '']}
        </Box>
        <Box>
          <Typography variant="h4" component="h2" id={`${service.slug}-title`}>{service.name}</Typography>
          <Typography variant="body2" sx={{ mt: 0.5, color: 'secondary.main', fontWeight: 700 }}>{service.subtitle}</Typography>
        </Box>
      </Stack>
      <Typography
        id={`${service.slug}-description`}
        variant="body2"
        color="text.secondary"
        sx={{ mt: 2, lineHeight: 1.7, ...(!open && { display: { xs: '-webkit-box', sm: 'block' }, WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }) }}
      >
        {service.description}
      </Typography>
      <Button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`${service.slug}-description`}
        aria-label={`${open ? 'Show less' : 'Read more'}: ${service.name}`}
        sx={{ display: { sm: 'none' }, alignSelf: 'flex-start', px: 0, color: 'secondary.main' }}
      >
        {open ? 'Show less' : 'Read more'}
      </Button>
      <Stack direction="row" useFlexGap sx={{ mt: 'auto', pt: { xs: 1, sm: 2.5 }, flexWrap: 'wrap', gap: 1.5, alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 800, fontSize: '1.15rem' }}>{formatPrice(service)}</Typography>
        <Button variant="contained" onClick={() => setContacting(!contacting)} aria-expanded={contacting} aria-controls={contacting ? `${service.slug}-contact` : undefined} aria-label={`Request service: ${service.name}`}>
          Request service
        </Button>
      </Stack>
      {contacting && (
        <Stack id={`${service.slug}-contact`} role="group" aria-label={`Contact us about ${service.name}`} spacing={1} sx={{ mt: 2, pt: 2, borderTop: '1px solid #e3e8f0' }}>
          <Typography variant="body2" sx={{ fontWeight: 700 }}>How would you like to reach us?</Typography>
          <Button variant="outlined" href={telLink}>Call {contact.phone}</Button>
          <Button variant="outlined" href={requestLink(contact.email, service.name)} sx={{ overflowWrap: 'anywhere' }}>Email {contact.email}</Button>
        </Stack>
      )}
    </Box>
  );
}

const categoryFrom = (hash: string): Category | 'all' => (hash === '#individual' || hash === '#business' ? (hash.slice(1) as Category) : 'all');

/** `selected` is the slug from an old /product/<slug>/ link. */
export function ShopPage({ selected, hash }: { selected?: string; hash: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(() => categoryFrom(hash));
  const results = filterServices(shopCatalog, query, category);

  return (
    <>
      <PageHeader title="Shop" subtitle="Tax, accounting and business services with clear descriptions and pricing" />
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Stack spacing={3}>
          <Typography sx={{ maxWidth: 800 }}>
            Online ordering is not available yet. Choose Request service to call or email us, and we will confirm the scope and fee.
          </Typography>
          <Tabs value={category} onChange={(_, value) => setCategory(value)} variant="scrollable" aria-label="Service category">
            <Tab value="all" label="All" />
            <Tab value="individual" label="Individual" />
            <Tab value="business" label="Business" />
          </Tabs>
          <TextField label="Search services" type="search" value={query} onChange={(event) => setQuery(event.target.value)} sx={{ maxWidth: 480, bgcolor: 'white' }} />
          <Typography role="status" color="text.secondary">
            {results.length} {results.length === 1 ? 'service' : 'services'}
          </Typography>
          <Grid>{results.map((service) => <ServiceCard key={service.slug} service={service} selected={service.slug === selected} />)}</Grid>
        </Stack>
      </Container>
    </>
  );
}
