// ─── Color Tokens ─────────────────────────────────────────────────────────────
// MD3-derived palette matching the ZonePool Stitch design

export const Colors = {
  // Primary — Dark Teal
  primary: '#00312d',
  primaryContainer: '#004a43',
  onPrimary: '#ffffff',
  onPrimaryContainer: '#4fbeb1',
  primaryFixed: '#89f5e7',
  primaryFixedDim: '#6bd8cb',

  // Secondary — Blue
  secondary: '#4059aa',
  secondaryContainer: '#8fa7fe',
  onSecondary: '#ffffff',
  onSecondaryContainer: '#1d3989',
  secondaryFixed: '#dce1ff',
  secondaryFixedDim: '#b6c4ff',

  // Tertiary — Green
  tertiary: '#003220',
  tertiaryContainer: '#004b32',
  onTertiary: '#ffffff',
  onTertiaryContainer: '#29c48b',
  tertiaryFixed: '#6ffbbe',
  tertiaryFixedDim: '#4edea3',

  // Surfaces
  background: '#f8f9ff',
  surface: '#f8f9ff',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#eef4ff',
  surfaceContainer: '#e5eeff',
  surfaceContainerHigh: '#dfe9fa',
  surfaceContainerHighest: '#d9e3f4',
  surfaceVariant: '#d9e3f4',
  surfaceDim: '#d1dbec',

  // On Surface
  onSurface: '#121c28',
  onSurfaceVariant: '#43474f',
  onBackground: '#121c28',

  // Outline
  outline: '#737780',
  outlineVariant: '#c3c6d1',

  // Error
  error: '#ba1a1a',
  errorContainer: '#ffdad6',
  onError: '#ffffff',
  onErrorContainer: '#93000a',

  // Inverse
  inverseSurface: '#27313e',
  inverseOnSurface: '#eaf1ff',
  inversePrimary: '#6bd8cb',

  // Semantic helpers
  warning: '#f59e0b',
  success: '#4edea3',
  info: '#4059aa',

  // Women-safety accent
  womenAccent: '#ec4899',
  womenAccentLight: '#fce7f3',
  womenAccentDark: '#9d174d',

  // Zone accent
  zoneBlue: '#1A4175',
};

// ─── Typography ───────────────────────────────────────────────────────────────

export const Typography = {
  headline: 'Manrope',   // Bold display, screen titles, card headers
  body: 'Inter',         // Body copy, descriptions, labels
  label: 'Inter',        // Tab labels, badges, caps text
  mono: 'JetBrainsMono', // Ride codes, IDs
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 40,
} as const;

// ─── Border Radius ────────────────────────────────────────────────────────────

export const Radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 9999,
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────

export const Shadow = {
  sm: {
    shadowColor: '#121c28',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#121c28',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#121c28',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius: 24,
    elevation: 8,
  },
  top: {
    shadowColor: '#121c28',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ─── Z-Index ──────────────────────────────────────────────────────────────────

export const ZIndex = {
  base: 0,
  card: 10,
  header: 20,
  modal: 30,
  toast: 40,
  overlay: 50,
} as const;
