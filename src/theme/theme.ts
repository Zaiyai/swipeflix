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
  sm: 2, // 0.125rem ≈ 2px
  DEFAULT: 4, // 0.25rem ≈ 4px
  md: 6, // 0.375rem ≈ 6px
  lg: 8, // 0.5rem ≈ 8px
  xl: 12, // 0.75rem ≈ 12px
  full: 9999,
};

export const spacing = {
  gutter: 16, // 1rem ≈ 16px (base font size)
  gutterDesktop: 24, // 1.5rem
  margin: 16,
  marginTablet: 32,
  marginDesktop: 56,
  spaceXs: 4,
  spaceSm: 8,
  spaceMd: 16,
  spaceLg: 24,
  spaceXl: 40,
};

// Typography definitions – values are kept as strings for easy use with style sheets
export const typography = {
  displayHero: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 72,
    fontWeight: '400',
    lineHeight: 72,
    letterSpacing: 0.04,
  },
  displayHeroMobile: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 44,
    fontWeight: '400',
    lineHeight: 46,
    letterSpacing: 0.03,
  },
  headlineLg: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 40,
    fontWeight: '400',
    lineHeight: 44,
    letterSpacing: 0.03,
  },
  headlineLgMobile: {
    fontFamily: 'BebasNeue_400Regular',
    fontSize: 28,
    fontWeight: '400',
    lineHeight: 32,
    letterSpacing: 0.02,
  },
  headlineMd: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: -0.01,
  },
  headlineSm: {
    fontFamily: 'SpaceGrotesk_600SemiBold',
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyLg: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMd: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodySm: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0.01,
  },
  labelMd: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
    letterSpacing: 0.06,
  },
  labelSm: {
    fontFamily: 'SpaceGrotesk_600SemiBold',
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 12,
    letterSpacing: 0.08,
  },
};

export const theme = {
  colors,
  rounded,
  spacing,
  typography,
};
