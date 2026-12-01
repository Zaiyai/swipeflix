// Centralized design theme based on DESIGN.md specifications

export const colors = {
  // Surface and background tones
  surface: '#121414',
  surfaceDim: '#121414',
  surfaceBright: '#383939',
  surfaceContainerLowest: '#0d0e0f',
  surfaceContainerLow: '#1b1c1c',
  surfaceContainer: '#1f2020',
  surfaceContainerHigh: '#292a2a',
  surfaceContainerHighest: '#343535',
  onSurface: '#e3e2e2',
  onSurfaceVariant: '#e9bcb6',
  inverseSurface: '#e3e2e2',
  inverseOnSurface: '#2f3031',
  outline: '#af8782',
  outlineVariant: '#5e3f3b',
  surfaceTint: '#ffb4aa',

  // Primary & secondary palette
  primary: '#ffb4aa',
  onPrimary: '#690003',
  primaryContainer: '#e50914',
  onPrimaryContainer: '#fff7f6',
  inversePrimary: '#c0000c',
  secondary: '#c8c6c5',
  onSecondary: '#303030',
  secondaryContainer: '#474746',
  onSecondaryContainer: '#b7b5b4',

  // Tertiary & error
  tertiary: '#a7c8ff',
  onTertiary: '#003061',
  tertiaryContainer: '#0072d7',
  onTertiaryContainer: '#f8f9ff',
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',

  // Fixed variants
  primaryFixed: '#ffdad5',
  primaryFixedDim: '#ffb4aa',
  onPrimaryFixed: '#410001',
  onPrimaryFixedVariant: '#930007',
  secondaryFixed: '#e5e2e1',
  secondaryFixedDim: '#c8c6c5',
  onSecondaryFixed: '#1b1c1c',
  onSecondaryFixedVariant: '#474746',
  tertiaryFixed: '#d5e3ff',
  tertiaryFixedDim: '#a7c8ff',
  onTertiaryFixed: '#001b3c',
  onTertiaryFixedVariant: '#004689',

  background: '#121414',
  onBackground: '#e3e2e2',
  surfaceVariant: '#343535',
};

export const rounded = {
  sm: 2,
  DEFAULT: 4,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
};

export const spacing = {
  gutter: 16,
  gutterDesktop: 24,
  margin: 16,
  marginTablet: 32,
  marginDesktop: 56,
  spaceXs: 4,
  spaceSm: 8,
  spaceMd: 16,
  spaceLg: 24,
  spaceXl: 40,
};

// Font family CSS variable references – loaded via next/font in layout.tsx
export const fontFamily = {
  bebas: 'var(--font-bebas-neue)',
  spaceGrotesk: 'var(--font-space-grotesk)',
  inter: 'var(--font-inter)',
};

// Typography definitions mapped to CSS font families
export const typography = {
  displayHero: {
    fontFamily: fontFamily.bebas,
    fontSize: 72,
    fontWeight: '400' as const,
    lineHeight: 72,
    letterSpacing: '0.04em',
  },
  displayHeroMobile: {
    fontFamily: fontFamily.bebas,
    fontSize: 44,
    fontWeight: '400' as const,
    lineHeight: 46,
    letterSpacing: '0.03em',
  },
  headlineLg: {
    fontFamily: fontFamily.bebas,
    fontSize: 40,
    fontWeight: '400' as const,
    lineHeight: 44,
    letterSpacing: '0.03em',
  },
  headlineLgMobile: {
    fontFamily: fontFamily.bebas,
    fontSize: 28,
    fontWeight: '400' as const,
    lineHeight: 32,
    letterSpacing: '0.02em',
  },
  headlineMd: {
    fontFamily: fontFamily.spaceGrotesk,
    fontSize: 22,
    fontWeight: '700' as const,
    lineHeight: 28,
    letterSpacing: '-0.01em',
  },
  headlineSm: {
    fontFamily: fontFamily.spaceGrotesk,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: '0',
  },
  bodyLg: {
    fontFamily: fontFamily.inter,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: '0',
  },
  bodyMd: {
    fontFamily: fontFamily.inter,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: '0',
  },
  bodySm: {
    fontFamily: fontFamily.inter,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: '0.01em',
  },
  labelMd: {
    fontFamily: fontFamily.spaceGrotesk,
    fontSize: 12,
    fontWeight: '700' as const,
    lineHeight: 16,
    letterSpacing: '0.06em',
  },
  labelSm: {
    fontFamily: fontFamily.spaceGrotesk,
    fontSize: 10,
    fontWeight: '600' as const,
    lineHeight: 12,
    letterSpacing: '0.08em',
  },
};

export const theme = {
  colors,
  rounded,
  spacing,
  typography,
};
