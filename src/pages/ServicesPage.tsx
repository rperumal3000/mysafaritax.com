import { Container, Stack, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Grid, PageHeader, ServiceCard } from '../components/Common';
import { catalog } from '../data';
import { filterServices, type Category } from '../lib/catalog';

export function ServicesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const results = filterServices(catalog, query, category);

  return (
    <>
      <PageHeader title="Services" subtitle="For individuals, small and mid-size businesses and companies" />
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Stack spacing={3}>
          <Typography sx={{ maxWidth: 800 }}>
            Safari Tax provides services to all individuals, corporate companies, small and mid-size businesses. We are a blend of tax consultants and advisors under one rooftop.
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
          <Grid>{results.map((service) => <ServiceCard key={service.slug} service={service} />)}</Grid>
        </Stack>
      </Container>
    </>
  );
}
