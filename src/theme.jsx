import { createTheme , responsiveFontSizes  } from '@mui/material/styles'

const palettes = {
  light: {
    background: { default: '#ffffff', paper: '#ffffff' },
    text: { primary: '#000000', secondary: '#555555' },
    primary: { main: '#000000', contrastText: '#ffffff' },
    divider: '#e0e0e0',
  },
  dark: {
    background: { default: '#0a0a0a', paper: '#141414' },
    text: { primary: '#ffffff', secondary: '#b0b0b0' },
    primary: { main: '#ffffff', contrastText: '#000000' },
    divider: '#2a2a2a',
  },
}

export const getTheme = (mode ,dir = 'ltr' ) =>
   responsiveFontSizes(
  createTheme({
    direction: dir,
    palette: { mode, ...palettes[mode] },

    shape: { borderRadius: 8 },

    typography: {
      fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
      h1: { fontWeight: 800 },
      h2: { fontWeight: 800 },
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 600 },
    },

    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 8 },
          containedPrimary: {
            '&:hover': { opacity: 0.85 },
          },
        },
      },
      MuiCard: {
        defaultProps: { variant: 'outlined' },
      },
      MuiAppBar: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
    },
  }) 
)