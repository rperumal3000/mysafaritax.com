import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Grid, ServiceCard } from '../components/Common';
import { Link } from '../components/Link';
import { catalog, heroSlides } from '../data';
import { goldLight, navy } from '../theme';

const highlights = [
  ['Business Incorporation Consulting', '/services/'],
  ['Bookkeeping Services', '/book-keeping-services/'],
  ['Payroll Processing Services', '/payroll-processing-services/'],
  ['Tax Returns Planning', '/services/'],
  ['Tax Preparation (1120, 1120S, 1065)', '/services/'],
] as const;

const featured = ['01', '02', '11', '14', '17', '17a']
  .map((code) => catalog.find((service) => service.code === code))
  .filter((service) => service !== undefined);

export function HomePage() {
  return (
    <>
      <Box sx={{ bgcolor: navy, color: 'white', py: { xs: 7, md: 11 } }}>
        <Container maxWidth="lg">
          <Typography sx={{ color: goldLight, fontWeight: 800, mb: 2 }}>{heroSlides[3]}</Typography>
          <Typography variant="h1" sx={{ maxWidth: 800 }}>{heroSlides[0]}</Typography>
          <Typography sx={{ mt: 2, maxWidth: 620, color: '#cfd6e5' }}>{heroSlides[1]}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: 'flex-start' }}>
            <Button component={Link} href="/services/" variant="contained" size="large" sx={{ bgcolor: goldLight, color: navy, '&:hover': { bgcolor: '#f2dfb8' } }}>
              View services and pricing
            </Button>
            <Button component={Link} href="/contact/" variant="outlined" size="large" sx={{ color: 'white', borderColor: 'white' }}>
              Get a quote
            </Button>
          </Stack>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ py: 7 }}>
        <Stack spacing={7}>
          <Box component="section" sx={{ maxWidth: 800 }}>
            <Typography variant="h2" gutterBottom>About Safari Tax</Typography>
            <Typography sx={{ mb: 2 }}>
              Taxes, their laws and policies are very vast and deep like a wild forest. That's why you need a safari for a smooth and impeccable tax filing experience. Safari Tax is a one stop destination for all tax consultation. Safari Tax provides a one call resolution for all your tax queries and concerns.
            </Typography>
            <Typography>
              Safari Tax is formed with a team of diligent and conscientious individuals who are enrolled agents, certified book keepers, chartered accountants (CAs), financial advisors and registered tax return preparers who hold preparers tax identification numbers (PTIN).
            </Typography>
          </Box>
          <Box component="section">
            <Typography variant="h2" gutterBottom>Business services</Typography>
            <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1.5 }}>
              {highlights.map(([label, href]) => (
                <Button key={label} component={Link} href={href} variant="outlined">{label}</Button>
              ))}
            </Stack>
          </Box>
          <Box component="section">
            <Typography variant="h2" gutterBottom>Popular services</Typography>
            <Grid>{featured.map((service) => <ServiceCard key={service.slug} service={service} />)}</Grid>
            <Button component={Link} href="/services/" variant="contained" sx={{ mt: 3 }}>See all {catalog.length} services</Button>
          </Box>
        </Stack>
      </Container>
    </>
  );
}
