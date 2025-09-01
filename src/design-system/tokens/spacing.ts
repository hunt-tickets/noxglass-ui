/**
 * Hunt Design System - Spacing Tokens
 * Unified spacing system for consistent layouts
 */

export const spacing = {
  // Base unit: 4px
  // Most spacing should be multiples of 4px for consistent alignment
  
  // Pixel values
  px: '1px',
  0: '0px',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  2.5: '10px',
  3: '12px',
  3.5: '14px',
  4: '16px',
  5: '20px',
  6: '24px',
  7: '28px',
  8: '32px',
  9: '36px',
  10: '40px',
  11: '44px',
  12: '48px',
  14: '56px',
  16: '64px',
  20: '80px',
  24: '96px',
  28: '112px',
  32: '128px',
  36: '144px',
  40: '160px',
  44: '176px',
  48: '192px',
  52: '208px',
  56: '224px',
  60: '240px',
  64: '256px',
  72: '288px',
  80: '320px',
  96: '384px',
  
  // Extended spacing for large layouts
  112: '28rem',   // 448px
  144: '36rem',   // 576px
  192: '48rem',   // 768px
  256: '64rem',   // 1024px
  320: '80rem',   // 1280px
  
  // Semantic spacing names
  semantic: {
    none: '0px',
    xs: '4px',      // 1
    sm: '8px',      // 2
    md: '16px',     // 4
    lg: '24px',     // 6
    xl: '32px',     // 8
    '2xl': '48px',  // 12
    '3xl': '64px',  // 16
    '4xl': '96px',  // 24
    '5xl': '128px', // 32
  },
  
  // Component-specific spacing
  components: {
    // Button padding
    buttonPaddingX: {
      sm: '12px',    // 3
      md: '16px',    // 4
      lg: '20px',    // 5
    },
    buttonPaddingY: {
      sm: '6px',     // 1.5
      md: '8px',     // 2
      lg: '12px',    // 3
    },
    
    // Card padding
    cardPadding: {
      sm: '12px',    // 3
      md: '16px',    // 4
      lg: '24px',    // 6
    },
    
    // Section spacing
    sectionSpacing: {
      sm: '32px',    // 8
      md: '48px',    // 12
      lg: '64px',    // 16
      xl: '96px',    // 24
    },
    
    // Gap spacing for layouts
    gap: {
      xs: '4px',     // 1
      sm: '8px',     // 2
      md: '16px',    // 4
      lg: '24px',    // 6
      xl: '32px',    // 8
    },
    
    // Container padding
    containerPadding: {
      mobile: '16px',   // 4
      tablet: '24px',   // 6
      desktop: '32px',  // 8
    },
  },
} as const;

// Border Radius tokens
export const borderRadius = {
  none: '0px',
  sm: '2px',
  default: '4px',
  md: '4px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '9999px',
  
  // Component-specific radius
  components: {
    button: '8px',
    card: '12px',
    input: '8px',
    modal: '16px',
    avatar: '50%',
  },
} as const;

// Shadow tokens
export const shadows = {
  // Base shadows
  none: 'none',
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
  default: '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
  md: '0px 4px 16px -2px rgba(0, 0, 0, 0.08), 0px 2px 4px -1px rgba(0, 0, 0, 0.08)',
  lg: '0px 12px 32px -4px rgba(0, 0, 0, 0.08), 0px 4px 8px -2px rgba(0, 0, 0, 0.08)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  
  // Hunt-specific shadows
  glass: '0 8px 32px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1)',
  wallet: '0 20px 40px rgba(0, 0, 0, 0.3)',
  float: '0 20px 40px rgba(0, 0, 0, 0.5)',
  overlay: '0px 12px 32px -4px rgba(0, 0, 0, 0.08), 0px 4px 8px -2px rgba(0, 0, 0, 0.08)',
  
  // Glow effects
  glow: {
    sm: '0 0 5px rgb(59 130 246 / 0.5)',
    md: '0 0 10px rgb(59 130 246 / 0.5)',
    lg: '0 0 20px rgb(59 130 246 / 0.5)',
  },
} as const;

// CSS Custom Properties for Spacing
export const spacingVariables = {
  '--radius': borderRadius.lg,
  '--radius-sm': borderRadius.sm,
  '--radius-md': borderRadius.md,
  '--radius-lg': borderRadius.lg,
  '--radius-xl': borderRadius.xl,
  
  // Component spacing
  '--button-padding-x': spacing.components.buttonPaddingX.md,
  '--button-padding-y': spacing.components.buttonPaddingY.md,
  '--card-padding': spacing.components.cardPadding.md,
  '--container-padding': spacing.components.containerPadding.desktop,
} as const;

export type SpacingScale = keyof typeof spacing;
export type BorderRadiusScale = keyof typeof borderRadius;
export type ShadowScale = keyof typeof shadows;