import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { Box } from '@mui/material';
import { goldLight, navy } from '../theme';

/** Gold square mark used by the header and footer (USLN design). */
export function BrandMark() {
  return (
    <Box aria-hidden sx={{ width: 42, height: 42, flexShrink: 0, borderRadius: '10px', bgcolor: goldLight, color: navy, display: 'grid', placeItems: 'center' }}>
      <ReceiptLongIcon sx={{ fontSize: 22 }} />
    </Box>
  );
}
