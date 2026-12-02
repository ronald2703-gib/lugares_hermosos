import { createTheme, responsiveFontSizes } from '@mui/material/styles';

const serif = '"Playfair Display", Georgia, serif';

let theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0F766E', light: '#2DD4BF', dark: '#0B4F4A', contrastText: '#FFFFFF' },
    secondary: { main: '#E8590C', contrastText: '#FFFFFF' },
    background: { default: '#F7F5F0', paper: '#FFFFFF' },
    text: { primary: '#14211F', secondary: '#4B5B58' },
    divider: 'rgba(20, 33, 31, 0.10)',
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontFamily: serif, fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontFamily: serif, fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontFamily: serif, fontWeight: 700 },
    h4: { fontFamily: serif, fontWeight: 700 },
    h5: { fontFamily: serif, fontWeight: 600 },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        'section[id]': { scrollMarginTop: '80px' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 22 } },
    },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 20 } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 20 } } },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 14, backgroundColor: '#fff' } } },
    MuiToggleButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 24 } } },
  },
});

theme = responsiveFontSizes(theme, { factor: 3 });

export default theme;
