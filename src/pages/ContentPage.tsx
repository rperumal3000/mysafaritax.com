import { Box, Container, Typography } from '@mui/material';
import about from '../content/about.json';
import bookkeeping from '../content/book-keeping-services.json';
import myTerms from '../content/my-safari-tax-terms-of-use.json';
import serviceTerms from '../content/mysafaritax-terms-of-service.json';
import payroll from '../content/payroll-processing-services.json';
import privacy from '../content/privacy.json';
import quality from '../content/quality-and-security.json';
import useTerms from '../content/safari-tax-llc-terms-of-use.json';
import { PageHeader } from '../components/Common';
import type { ContentSlug } from '../lib/routes';

interface Block { type: string; level?: number; text?: string; items?: string[] }
interface Page { title: string; sourceModified: string; blocks: Block[] }

const pages: Record<ContentSlug, Page> = {
  about,
  'quality-and-security': quality,
  'payroll-processing-services': payroll,
  'book-keeping-services': bookkeeping,
  privacy,
  'safari-tax-llc-terms-of-use': useTerms,
  'my-safari-tax-terms-of-use': myTerms,
  'mysafaritax-terms-of-service': serviceTerms,
};

/** Text is rendered as React text nodes only; no HTML is injected. */
function ContentBlock({ block }: { block: Block }) {
  if (block.type === 'heading') {
    const major = (block.level ?? 2) <= 2;
    return <Typography variant={major ? 'h3' : 'h4'} component={major ? 'h2' : 'h3'} sx={{ mt: 4, mb: 1.5 }}>{block.text}</Typography>;
  }
  if (block.type === 'bullets' || block.type === 'ordered') {
    return (
      <Box component={block.type === 'ordered' ? 'ol' : 'ul'} sx={{ pl: 3 }}>
        {block.items?.map((item, index) => <Typography component="li" key={index} sx={{ mb: 0.75 }}>{item}</Typography>)}
      </Box>
    );
  }
  return <Typography sx={{ mb: 2 }}>{block.text}</Typography>;
}

export function ContentPage({ slug }: { slug: ContentSlug }) {
  const page = pages[slug];
  return (
    <>
      <PageHeader title={page.title} />
      <Container maxWidth="md" sx={{ py: 5, overflowWrap: 'anywhere' }}>
        {page.blocks.map((block, index) => <ContentBlock key={`${slug}-${index}`} block={block} />)}
      </Container>
    </>
  );
}
