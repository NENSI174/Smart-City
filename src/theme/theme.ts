import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#6366f1' }, // Indigo
    secondary: { main: '#f43f5e' }, // Rose
    background: { default: '#f1f5f9' }
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

export default theme;