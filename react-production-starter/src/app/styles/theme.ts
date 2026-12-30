import {
  createTheme,
  responsiveFontSizes,
  type Shadows,
} from '@mui/material/styles'

// The app uses only these five colors.
export const palette = {
  background: '#FFF6E5',
  light: '#FCE1B4',
  main: '#FACC7C',
  accent: '#F19B29',
  dark: '#C77B20',
} as const

// Soft shadows tinted with the dark brand color.
const soft = '0 10px 30px rgba(199, 123, 32, 0.16)'
const shadows = ['none', ...Array.from({ length: 24 }, () => soft)] as Shadows

export const theme = responsiveFontSizes(
  createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: palette.dark,
        light: palette.accent,
        dark: palette.dark,
        contrastText: palette.background,
      },
      secondary: {
        main: palette.main,
        light: palette.light,
        dark: palette.accent,
        contrastText: palette.dark,
      },
      error: { main: palette.accent, contrastText: palette.background },
      warning: { main: palette.accent, contrastText: palette.dark },
      info: { main: palette.main, contrastText: palette.dark },
      success: { main: palette.dark, contrastText: palette.background },
      background: {
        default: palette.background,
        paper: palette.light,
      },
      text: {
        primary: palette.dark,
        secondary: palette.dark,
      },
      divider: palette.accent,
    },
    shape: { borderRadius: 16 },
    shadows,
    typography: {
      fontFamily:
        '"Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { fontWeight: 800, letterSpacing: '-0.02em' },
      h3: { fontWeight: 800, letterSpacing: '-0.02em' },
      h4: { fontWeight: 700, letterSpacing: '-0.01em' },
      h5: { fontWeight: 700 },
      button: { fontWeight: 700 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 24,
            paddingBlock: 10,
            textTransform: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: { borderRadius: 20 },
        },
      },
      MuiTextField: {
        defaultProps: { color: 'secondary' },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { borderRadius: 14 },
          notchedOutline: { borderColor: palette.accent },
        },
      },
      MuiBackdrop: {
        styleOverrides: {
          root: { backgroundColor: 'rgba(199, 123, 32, 0.35)' },
        },
      },
    },
  }),
)
