import { createTheme } from '@mui/material/styles';
import type { PaletteMode } from '@mui/material';

const typography = {
  fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  h1: {
    fontSize: '2.5rem',
    fontWeight: 600,
    lineHeight: 1.2,
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.3,
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 600,
    lineHeight: 1.4,
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 600,
    lineHeight: 1.5,
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 600,
    lineHeight: 1.5,
  },
  button: {
    textTransform: 'none',
    fontWeight: 600,
  },
};

const shape = { borderRadius: 12 };

const lightPalette = {
  primary: {
    main: '#FF6B35',
    light: '#FF8C5E',
    dark: '#E54D1F',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#1A936F',
    light: '#4CAF8D',
    dark: '#147556',
    contrastText: '#FFFFFF',
  },
  background: {
    default: '#F5F7FA',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#1F2933',
    secondary: '#52606D',
  },
  error: { main: '#E74C3C' },
  warning: { main: '#F39C12' },
  info: { main: '#3498DB' },
  success: { main: '#27AE60' },
};

const darkPalette = {
  primary: {
    main: '#FF7A1A',
    light: '#FF9B4D',
    dark: '#E06912',
    contrastText: '#0B1220',
  },
  secondary: {
    main: '#3B82F6',
    light: '#60A5FA',
    dark: '#2563EB',
    contrastText: '#0B1220',
  },
  background: {
    default: '#0B1220',
    paper: '#111827',
  },
  text: {
    primary: '#F9FAFB',
    secondary: '#CBD5E1',
  },
  error: { main: '#F87171' },
  warning: { main: '#F59E0B' },
  info: { main: '#38BDF8' },
  success: { main: '#34D399' },
  divider: 'rgba(148, 163, 184, 0.2)',
};

const shadows = [
  'none',
  '0px 2px 4px rgba(0,0,0,0.05)',
  '0px 4px 8px rgba(0,0,0,0.08)',
  '0px 6px 12px rgba(0,0,0,0.1)',
  '0px 8px 16px rgba(0,0,0,0.12)',
  '0px 10px 20px rgba(0,0,0,0.14)',
  '0px 12px 24px rgba(0,0,0,0.16)',
  '0px 14px 28px rgba(0,0,0,0.18)',
  '0px 16px 32px rgba(0,0,0,0.2)',
  '0px 18px 36px rgba(0,0,0,0.22)',
  '0px 20px 40px rgba(0,0,0,0.24)',
  '0px 22px 44px rgba(0,0,0,0.26)',
  '0px 24px 48px rgba(0,0,0,0.28)',
  '0px 26px 52px rgba(0,0,0,0.3)',
  '0px 28px 56px rgba(0,0,0,0.32)',
  '0px 30px 60px rgba(0,0,0,0.34)',
  '0px 32px 64px rgba(0,0,0,0.36)',
  '0px 34px 68px rgba(0,0,0,0.38)',
  '0px 36px 72px rgba(0,0,0,0.4)',
  '0px 38px 76px rgba(0,0,0,0.42)',
  '0px 40px 80px rgba(0,0,0,0.44)',
  '0px 42px 84px rgba(0,0,0,0.46)',
  '0px 44px 88px rgba(0,0,0,0.48)',
  '0px 46px 92px rgba(0,0,0,0.5)',
  '0px 48px 96px rgba(0,0,0,0.52)',
];

const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        padding: '10px 24px',
        fontSize: '1rem',
        boxShadow: 'none',
        '&:hover': {
          boxShadow: '0px 4px 8px rgba(0,0,0,0.15)',
        },
      },
      contained: {
        '&:hover': {
          boxShadow: '0px 6px 12px rgba(0,0,0,0.2)',
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        boxShadow: '0px 2px 8px rgba(0,0,0,0.08)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0px 4px 16px rgba(0,0,0,0.12)',
        },
      },
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        borderRight: 'none',
        boxShadow: '2px 0px 8px rgba(0,0,0,0.1)',
      },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: {
        boxShadow: '0px 2px 8px rgba(0,0,0,0.05)',
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 8,
        fontWeight: 600,
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: 8,
        },
      },
    },
  },
};

export const createAppTheme = (mode: PaletteMode = 'light') =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'dark' ? darkPalette : lightPalette),
    },
    typography,
    shape,
    shadows,
    components,
  });

export default createAppTheme('light');
