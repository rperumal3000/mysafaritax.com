import { Box, Typography } from '@mui/material';
import { use } from 'react';
import type { Block, Page } from '../lib/content';
import type { ContentSlug } from '../lib/routes';
import { Link } from './Link';

// Each page's text is a separate download, so phones fetch only the text being read.
const files = import.meta.glob<Page>(['../content/*.json', '!../content/service*.json', '!../content/site.json'], { import: 'default' });
const requests = new Map<ContentSlug, Promise<Page>>();
/** Suspends until the page text has downloaded. A failed download can be retried. */
export function usePage(slug: ContentSlug) {
  let request = requests.get(slug);
  if (!request) {
    request = files[`../content/${slug}.json`]();
    request.catch(() => requests.delete(slug));
    requests.set(slug, request);
  }
  return use(request);
}

/** Text is rendered as React text nodes only; no HTML is injected. */
function ContentBlock({ block, nested }: { block: Block; nested: boolean }) {
  if (block.type === 'heading') {
    const major = (block.level ?? 2) <= 2;
    const level = (major ? 2 : 3) + (nested ? 1 : 0);
    return <Typography variant={major && !nested ? 'h3' : 'h4'} component={`h${level}` as 'h2'} sx={{ mt: 4, mb: 1.5 }}>{block.text}</Typography>;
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

/** `nested` lowers heading levels when the text sits inside a home page section. */
export function PageBlocks({ slug, nested = false }: { slug: ContentSlug; nested?: boolean }) {
  const page = usePage(slug);
  return <>{page.blocks.map((block, index) => <ContentBlock key={`${slug}-${index}`} block={block} nested={nested} />)}</>;
}
