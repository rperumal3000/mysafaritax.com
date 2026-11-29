import { Container } from '@mui/material';
import { PageHeader } from '../components/Common';
import { PageBlocks } from '../components/PageText';
import { contentTitles } from '../lib/titles';
import type { ContentSlug } from '../lib/routes';

export function ContentPage({ slug }: { slug: ContentSlug }) {
  return (
    <>
      <PageHeader title={contentTitles[slug]} />
      <Container maxWidth="md" sx={{ py: 5, overflowWrap: 'anywhere' }}>
        <PageBlocks slug={slug} />
      </Container>
    </>
  );
}
