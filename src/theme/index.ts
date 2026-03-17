import { createTheme, ThemeOptions } from '@mui/material/styles';

const palette = {
  primary: {
    main: '#e50914',
    light: '#ff3d47',
    dark: '#b20710',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#ffd700',
    light: '#ffed4a',
    dark: '#c7a600',
    contrastText: '#000000',
  },
  background: {
    default: '#0a0a0f',
    paper: '#141420',
  },
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.7)',
    disabled: 'rgba(255, 255, 255, 0.38)',
  },
  error: { main: '#ff4757', light: '#ff6b7a', dark: '#cc3945' },
  warning: { main: '#ffa502', light: '#ffb733', dark: '#cc8402' },
  success: { main: '#2ed573', light: '#58dd8f', dark: '#25aa5c' },
  info: { main: '#3742fa', light: '#5f68fb', dark: '#2c35c8' },
  divider: 'rgba(255, 255, 255, 0.08)',
};

const themeOptions: ThemeOptions = {
  palette,
  typography: {
    fontFamily: '"Outfit", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, fontSize: '3.5rem', lineHeight: 1.2, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, fontSize: '2.5rem', lineHeight: 1.3, letterSpacing: '-0.01em' },
    h3: { fontWeight: 700, fontSize: '2rem', lineHeight: 1.3 },
    h4: { fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
    h6: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.5 },
    subtitle1: { fontSize: '1.125rem', fontWeight: 500, lineHeight: 1.5 },
    subtitle2: { fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    button: { fontWeight: 600, fontSize: '0.875rem', textTransform: 'none', letterSpacing: '0.02em' },
    caption: { fontSize: '0.75rem', lineHeight: 1.5, color: 'rgba(255, 255, 255, 0.6)' },
    overline: { fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: '"Space Mono", monospace' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: '#3a3a4a #141420',
          '&::-webkit-scrollbar': { width: 8, height: 8 },
          '&::-webkit-scrollbar-thumb': { borderRadius: 8, backgroundColor: '#3a3a4a' },
          '&::-webkit-scrollbar-track': { backgroundColor: '#141420' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': { transform: 'translateY(-2px)' },
        },
        contained: { boxShadow: '0 4px 14px rgba(229, 9, 20, 0.4)' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #e50914 0%, #b20710 100%)',
          '&:hover': { background: 'linear-gradient(135deg, #ff3d47 0%, #e50914 100%)' },
        },
        outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#1a1a2e',
          backgroundImage: 'none',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.05)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(229, 9, 20, 0.3)',
          },
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
            '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
            '&.Mui-focused fieldset': { borderColor: palette.primary.main, borderWidth: 2 },
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundColor: '#1a1a2e', borderRadius: 20, border: '1px solid rgba(255, 255, 255, 0.1)' },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(10, 10, 15, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: 'none',
        },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: 6, fontWeight: 500 } } },
    MuiTabs: { styleOverrides: { indicator: { height: 3, borderRadius: '3px 3px 0 0' } } },
    MuiTab: {
      styleOverrides: {
        root: { fontWeight: 600, textTransform: 'none', '&.Mui-selected': { color: palette.primary.main } },
      },
    },
  },
};

const theme = createTheme(themeOptions);

export default theme;
export { palette };
