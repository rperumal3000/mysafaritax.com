import { Box, Button } from '@mui/material';
import { Component, lazy, Suspense, useState, type ReactNode } from 'react';

const PageBlocks = lazy(() => import('./PageText').then((m) => ({ default: m.PageBlocks })));

class LoadError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p role="alert">The policy could not be loaded. Check your connection and refresh the page.</p>
      : this.props.children;
  }
}

/** Expands the full policy in place. Its text downloads on first open. */
export function InlinePolicy() {
  const [open, setOpen] = useState(false);
  return (
    <Box sx={{ mt: 3 }}>
      <Button variant="outlined" aria-expanded={open} aria-controls="standards-policy" onClick={() => setOpen(!open)}>
        {open ? 'Hide the full standards policy' : 'Read the full standards policy'}
      </Button>
      <Box id="standards-policy" hidden={!open} sx={{ mt: 3, p: { xs: 2, sm: 4 }, bgcolor: 'white', border: '1px solid #e3e8f0', borderRadius: 1.5, overflowWrap: 'anywhere', '& > :first-of-type': { mt: 0 } }}>
        {open && (
          <LoadError>
            <Suspense fallback={<p role="status">Loading…</p>}>
              <PageBlocks slug="quality-and-security" nested />
            </Suspense>
          </LoadError>
        )}
      </Box>
      {open && <Button onClick={() => { setOpen(false); document.getElementById('standards')?.scrollIntoView({ behavior: 'instant' }); }} sx={{ mt: 1 }}>Close policy</Button>}
    </Box>
  );
}
