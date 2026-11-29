import { createTheme } from '@mui/material/styles';

export const navy = '#0b1020';
export const goldLight = '#e8cf9d';

/** Shared header content width, matching the USLN design. */
export const wrap = {
  width: '100%',
  maxWidth: 1250,
  mx: 'auto',
  px: '24px',
  '@media (max-width:520px)': { px: '20px' },
} as const;

const serif = { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700 };

export const theme = createTheme({
  palette: {
    primary: { main: navy },
    secondary: { main: '#8b6429' },
    background: { default: '#f5f7fb' },
    text: { primary: '#121826', secondary: '#566074' },
  },
  shape: { borderRadius: 10 },
  components: {
    // 44px touch targets for phones.
    MuiButton: { styleOverrides: { root: { minHeight: 44 } } },
    MuiTab: { styleOverrides: { root: { minHeight: 48 } } },
  },
  typography: {
    fontFamily: '"Manrope", system-ui, sans-serif',
    h1: { ...serif, fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', lineHeight: 1.1 },
    h2: { ...serif, fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' },
    h3: { ...serif, fontSize: '1.45rem' },
    h4: { fontSize: '1.1rem', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
});
