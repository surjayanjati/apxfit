export const theme = {
  colors: {
    black: '#000000',
    white: '#FFFFFF',
    gray: {
      light: '#F5F5F5',
      medium: '#CCCCCC',
      dark: '#666666',
    },
  },
  typography: {
    h1: {
      fontSize: 48,
      fontWeight: '700' as const,
      letterSpacing: -1,
    },
    h2: {
      fontSize: 36,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    h3: {
      fontSize: 28,
      fontWeight: '600' as const,
      letterSpacing: -0.5,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    button: {
      fontSize: 18,
      fontWeight: '600' as const,
      letterSpacing: 0.5,
    },
    caption: {
      fontSize: 8,
      fontWeight: '700' as const,
      letterSpacing: 0.3,
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
};
