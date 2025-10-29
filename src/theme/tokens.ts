/**
 * Design Tokens - Single Source of Truth
 *
 * This file contains all design tokens used throughout the application.
 *
 * ⚠️ IMPORTANT: After changing the background color:
 * 1. Run: node scripts/sync-theme.js
 * 2. Restart your dev server
 *
 * The sync script will automatically update:
 * - src/theme/index.css (CSS variables)
 * - public/manifest.json (PWA manifest)
 * - index.html (dynamic manifests)
 */

export const colors = {
  // Brand Colors
  brand: {
    primary: '#DC2626',      // Bright red
    primaryDark: '#B91C1C',  // Hover state (darker red)
    dark: '#111827',         // Neutral dark text
    light: '#FFFFFF',        // Pure white
  },

  // Semantic Colors (Light Mode)
  light: {
    background: '#E5E7EB',   // Light gray
    foreground: '#111827',   // Neutral text
    primary: '#DC2626',      // Bright red
    primaryForeground: '#FFFFFF',
    secondary: '#F3F4F6',    // Lighter gray
    secondaryForeground: '#111827',
    accent: '#DC2626',       // Bright red
    accentForeground: '#FFFFFF',
    muted: '#F3F4F6',        // Light muted background
    mutedForeground: '#6B7280',  // Gray text
    destructive: '#DC2626',  // Bright red
    destructiveForeground: '#FFFFFF',
    border: '#D1D5DB',       // Medium gray border
    input: '#F3F4F6',
    ring: '#DC2626',         // Bright red
    card: '#FFFFFF',         // White cards
    cardForeground: '#111827',
    popover: '#FFFFFF',
    popoverForeground: '#111827',
  },

  // Semantic Colors (Dark Mode)
  dark: {
    background: '#191919',   // Dark gray
    foreground: '#FAFAFA',   // Near white
    primary: '#FAFAFA',      // Inverted to white
    primaryForeground: '#171717',
    secondary: '#2E2E2E',    // Medium dark gray
    secondaryForeground: '#FAFAFA',
    accent: '#2E2E2E',
    accentForeground: '#FAFAFA',
    muted: '#2E2E2E',
    mutedForeground: '#A3A3A3',
    destructive: '#991B1B',  // Dark red
    destructiveForeground: '#FAFAFA',
    border: '#2E2E2E',
    input: '#2E2E2E',
    ring: '#525252',
    card: '#191919',
    cardForeground: '#FAFAFA',
    popover: '#191919',
    popoverForeground: '#FAFAFA',
  },

  // Status Colors
  status: {
    ready: '#10b981',        // Green
    warning: '#f59e0b',      // Amber
    danger: '#ef4444',       // Red
    info: '#3b82f6',         // Blue
    success: '#10b981',      // Green (alias)
  },

  // Extended Gray Scale (Notion-style)
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Premium Color Scale
  premium: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },

  // Glass Morphism Colors
  glass: {
    light: {
      bg: 'rgba(229, 231, 235, 0.7)',
      border: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
      bg: 'rgba(37, 37, 37, 0.5)',
      border: 'rgba(255, 255, 255, 0.05)',
    },
  },
} as const;

export const spacing = {
  // Base spacing scale (matches Tailwind)
  0: '0',
  px: '1px',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  7: '1.75rem',     // 28px
  8: '2rem',        // 32px
  9: '2.25rem',     // 36px
  10: '2.5rem',     // 40px
  11: '2.75rem',    // 44px
  12: '3rem',       // 48px
  14: '3.5rem',     // 56px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
  28: '7rem',       // 112px
  32: '8rem',       // 128px
  36: '9rem',       // 144px
  40: '10rem',      // 160px
  44: '11rem',      // 176px
  48: '12rem',      // 192px
  52: '13rem',      // 208px
  56: '14rem',      // 224px
  60: '15rem',      // 240px
  64: '16rem',      // 256px
  72: '18rem',      // 288px
  80: '20rem',      // 320px
  96: '24rem',      // 384px

  // Semantic spacing
  section: '6rem',      // Large sections
  container: '1.5rem',  // Container padding
  card: '1.5rem',       // Card padding
  button: '1rem',       // Button padding
} as const;

export const typography = {
  // Font families
  fontFamily: {
    sans: ['Inter', 'Poppins', 'system-ui', '-apple-system', 'sans-serif'],
    display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
  },

  // Font sizes with line heights
  fontSize: {
    '2xs': { size: '0.625rem', lineHeight: '0.75rem' },    // 10px
    xs: { size: '0.75rem', lineHeight: '1rem' },           // 12px
    sm: { size: '0.875rem', lineHeight: '1.25rem' },       // 14px
    base: { size: '1rem', lineHeight: '1.5rem' },          // 16px
    lg: { size: '1.125rem', lineHeight: '1.75rem' },       // 18px
    xl: { size: '1.25rem', lineHeight: '1.75rem' },        // 20px
    '2xl': { size: '1.5rem', lineHeight: '2rem' },         // 24px
    '3xl': { size: '1.875rem', lineHeight: '2.25rem' },    // 30px
    '4xl': { size: '2.25rem', lineHeight: '2.5rem' },      // 36px
    '5xl': { size: '3rem', lineHeight: '3.5rem' },         // 48px
    '6xl': { size: '3.75rem', lineHeight: '1' },           // 60px
    '7xl': { size: '4.5rem', lineHeight: '1' },            // 72px
    '8xl': { size: '6rem', lineHeight: '1' },              // 96px
    '9xl': { size: '8rem', lineHeight: '1' },              // 128px
  },

  // Font weights (400-700 range)
  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',      // Primary weight
    medium: '500',      // Primary weight
    semibold: '600',    // Primary weight
    bold: '700',        // Primary weight
    extrabold: '800',
    black: '900',
  },

  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Line heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
} as const;

export const borderRadius = {
  none: '0',
  sm: 'calc(var(--radius) - 4px)',
  md: 'calc(var(--radius) - 2px)',
  lg: 'var(--radius)',
  xl: '0.75rem',      // 12px
  '2xl': '1rem',      // 16px
  '3xl': '1.25rem',   // 20px
  '4xl': '1.5rem',    // 24px
  full: '9999px',
} as const;

export const shadows = {
  // Standard shadows
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',

  // Custom shadows
  premium: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  glow: '0 0 20px rgba(0, 0, 0, 0.08)',
  'glow-lg': '0 0 30px rgba(0, 0, 0, 0.1)',
  '3d': '0 4px 8px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.08), 0 16px 32px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.04)',
  '3d-hover': '0 8px 16px rgba(0, 0, 0, 0.16), 0 16px 32px rgba(0, 0, 0, 0.12), 0 32px 64px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.08)',
  '3d-black': '0 8px 16px rgba(0, 0, 0, 0.3), 0 16px 32px rgba(0, 0, 0, 0.2), 0 32px 64px rgba(0, 0, 0, 0.1)',
  '3d-black-hover': '0 12px 24px rgba(0, 0, 0, 0.4), 0 24px 48px rgba(0, 0, 0, 0.3), 0 48px 96px rgba(0, 0, 0, 0.2)',

  // Status shadows
  'status-ready': '0 0 0 3px rgba(16, 185, 129, 0.1)',
  'status-warning': '0 0 0 3px rgba(245, 158, 11, 0.1)',
  'status-danger': '0 0 0 3px rgba(239, 68, 68, 0.1)',
} as const;

export const transitions = {
  duration: {
    fast: '150ms',
    base: '200ms',
    normal: '300ms',
    slow: '500ms',
    slower: '700ms',
  },
  timing: {
    ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const;

export const animations = {
  shimmer: 'shimmer 2s infinite linear',
  float: 'float 6s ease-in-out infinite',
  'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
  'slide-up': 'slide-up 0.6s ease-out',
  'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
  'spin-slow': 'spin 3s linear infinite',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modalBackdrop: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
  toast: 1700,
} as const;

// Type exports for TypeScript autocomplete
export type ColorToken = keyof typeof colors;
export type SpacingToken = keyof typeof spacing;
export type TypographyToken = keyof typeof typography;
export type BorderRadiusToken = keyof typeof borderRadius;
export type ShadowToken = keyof typeof shadows;
export type TransitionToken = keyof typeof transitions;
export type AnimationToken = keyof typeof animations;
export type BreakpointToken = keyof typeof breakpoints;
export type ZIndexToken = keyof typeof zIndex;

// Default export with all tokens
export const theme = {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  transitions,
  animations,
  breakpoints,
  zIndex,
} as const;

export default theme;
