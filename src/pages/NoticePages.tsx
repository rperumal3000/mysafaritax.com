import { Button, Container, Stack, Typography } from '@mui/material';
import { PageHeader } from '../components/Common';
import { Link } from '../components/Link';

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <>
      <PageHeader title={title} />
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Typography>{text}</Typography>
          <Button variant="contained" component={Link} href="/#contact">Contact us</Button>
        </Stack>
      </Container>
    </>
  );
}

export const AccountPage = () => (
  <Notice title="Online accounts" text="Sign-in, orders and document upload are not yet available on this version of the site. Contact us for help with your account." />
);

export const NotFoundPage = () => <Notice title="Page not found" text="We could not find that page." />;
