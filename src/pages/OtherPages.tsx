import { Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import { Grid, PageHeader } from '../components/Common';
import { Link } from '../components/Link';
import { contact, team, telLink, whatsappLink } from '../data';

export function TeamPage() {
  return (
    <>
      <PageHeader title="Our Team" />
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid>
          {team.map((person) => (
            <Card variant="outlined" key={person.name}>
              <CardContent>
                <Typography variant="h3" component="h2">{person.name}</Typography>
                <Typography color="text.secondary">{person.role}</Typography>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" subtitle="We are here to help" />
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Stack spacing={4}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: 'flex-start' }}>
            <Button variant="contained" href={`mailto:${contact.email}`}>{contact.email}</Button>
            <Button variant="outlined" href={telLink}>Call {contact.phone}</Button>
            <Button variant="outlined" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp {contact.whatsapp}</Button>
          </Stack>
          <Typography color="text.secondary">
            Please do not send Social Security numbers, card numbers or bank details by email or chat.
          </Typography>
          <Grid>
            {Object.entries(contact.addresses).map(([state, address]) => (
              <Card variant="outlined" key={state}>
                <CardContent>
                  <Typography variant="h4" component="h2">{state}</Typography>
                  <Typography>{address}</Typography>
                </CardContent>
              </Card>
            ))}
          </Grid>
          <Box>
            <Typography variant="h3" component="h2" gutterBottom>Working hours</Typography>
            {Object.entries(contact.hours).map(([day, hours]) => <Typography key={day}>{day}: {hours}</Typography>)}
          </Box>
        </Stack>
      </Container>
    </>
  );
}

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <>
      <PageHeader title={title} />
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Typography>{text}</Typography>
          <Button variant="contained" component={Link} href="/contact/">Contact us</Button>
        </Stack>
      </Container>
    </>
  );
}

export const AccountPage = () => (
  <Notice title="Online accounts" text="Sign-in, orders and document upload are not yet available on this version of the site. Contact us for help with your account." />
);

export const NotFoundPage = () => (
  <Notice title="Page not found" text="We could not find that page." />
);
