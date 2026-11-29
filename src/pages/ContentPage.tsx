import { Box, Container, Typography } from '@mui/material';
import { use } from 'react';
import { PageHeader } from '../components/Common';
import { Link } from '../components/Link';
import type { ContentSlug } from '../lib/routes';

interface Block {
  type: string;
  level?: number;
  text?: string;
  items?: string[];
  links?: { label: string; href: string; note: string }[];
}
interface Page { title: string; sourceModified: string; blocks: Block[] }

// Each page's text is a separate download, so phones fetch only the page being read.
const files = import.meta.glob<Page>(['../content/*.json', '!../content/service*.json', '!../content/site.json'], { import: 'default' });
const requests = new Map<ContentSlug, Promise<Page>>();
function load(slug: ContentSlug) {
  let request = requests.get(slug);
  if (!request) {
    request = files[`../content/${slug}.json`]();
    requests.set(slug, request);
  }
  return request;
}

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
  if (block.type === 'links') {
    return (
      <Box sx={{ display: 'grid', gap: 1.5, mb: 2 }}>
        {block.links?.map((link) => (
          <Box component={Link} key={link.href} href={link.href} sx={{ display: 'block', p: 2, bgcolor: 'white', border: '1px solid #e3e8f0', borderRadius: 1.5, color: 'inherit', textDecoration: 'none' }}>
            <Typography sx={{ fontWeight: 700, color: 'secondary.main' }}>{link.label} →</Typography>
            <Typography variant="body2" color="text.secondary">{link.note}</Typography>
          </Box>
        ))}
      </Box>
    );
  }
  return <Typography sx={{ mb: 2 }}>{block.text}</Typography>;
}

export function ContentPage({ slug }: { slug: ContentSlug }) {
  const page = use(load(slug));
  return (
    <>
      <PageHeader title={page.title} />
      <Container maxWidth="md" sx={{ py: 5, overflowWrap: 'anywhere' }}>
        {page.blocks.map((block, index) => <ContentBlock key={`${slug}-${index}`} block={block} />)}
      </Container>
    </>
  );
}
