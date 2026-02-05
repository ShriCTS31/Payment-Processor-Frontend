import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0a4595' }, // brand-like blue
    secondary: { main: '#e4002b' }, // action red
    background: { default: '#f7f8fa' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: [
      'Inter',
      'Roboto',
      'Helvetica',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: { fontWeight: 700, letterSpacing: 0.2 },
  },
  components: {
    MuiButton: {
      defaultProps: { variant: 'contained' },
    },
    MuiLink: {
      styleOverrides: { root: { cursor: 'pointer' } },
    },
  },
});

export default theme;