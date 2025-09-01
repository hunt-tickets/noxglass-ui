/**
 * Hunt Design System - Typography Tokens
 * Unified typography system from hunt-tickets-web and hunt-admin-panel
 */

export const typography = {
  // Font Families
  fontFamilies: {
    sans: ['Source Sans 3', 'system-ui', 'sans-serif'],
    mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    poppins: ['Poppins', 'system-ui', 'sans-serif'],
    montserrat: ['Montserrat', 'system-ui', 'sans-serif'],
  },

  // Font Weights
  fontWeights: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Font Sizes with line heights and letter spacing
  fontSize: {
    // Caption sizes
    caption: {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 300,
      letterSpacing: '0em',
    },
    'caption-bold': {
      fontSize: '14px',
      lineHeight: '16px',
      fontWeight: 400,
      letterSpacing: '0em',
    },

    // Body sizes
    body: {
      fontSize: '18px',
      lineHeight: '20px',
      fontWeight: 300,
      letterSpacing: '0em',
    },
    'body-bold': {
      fontSize: '18px',
      lineHeight: '20px',
      fontWeight: 400,
      letterSpacing: '0em',
    },

    // Headings
    'heading-3': {
      fontSize: '18px',
      lineHeight: '20px',
      fontWeight: 600,
      letterSpacing: '0em',
    },
    'heading-2': {
      fontSize: '22px',
      lineHeight: '24px',
      fontWeight: 600,
      letterSpacing: '0em',
    },
    'heading-1': {
      fontSize: '32px',
      lineHeight: '36px',
      fontWeight: 600,
      letterSpacing: '0em',
    },

    // Monospace
    'monospace-body': {
      fontSize: '16px',
      lineHeight: '20px',
      fontWeight: 400,
      letterSpacing: '0em',
    },

    // Additional common sizes
    xs: {
      fontSize: '12px',
      lineHeight: '16px',
      fontWeight: 400,
    },
    sm: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 400,
    },
    base: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 400,
    },
    lg: {
      fontSize: '18px',
      lineHeight: '28px',
      fontWeight: 400,
    },
    xl: {
      fontSize: '20px',
      lineHeight: '28px',
      fontWeight: 400,
    },
    '2xl': {
      fontSize: '24px',
      lineHeight: '32px',
      fontWeight: 400,
    },
    '3xl': {
      fontSize: '30px',
      lineHeight: '36px',
      fontWeight: 400,
    },
    '4xl': {
      fontSize: '36px',
      lineHeight: '40px',
      fontWeight: 400,
    },
  },

  // Letter Spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },

  // Line Heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },
} as const;

// CSS Custom Properties for Typography
export const typographyVariables = {
  // Font families
  '--font-sans': typography.fontFamilies.sans.join(', '),
  '--font-mono': typography.fontFamilies.mono.join(', '),
  '--font-poppins': typography.fontFamilies.poppins.join(', '),
  '--font-montserrat': typography.fontFamilies.montserrat.join(', '),
  
  // Semantic font families for specific use cases
  '--font-caption': typography.fontFamilies.sans.join(', '),
  '--font-body': typography.fontFamilies.sans.join(', '),
  '--font-heading': typography.fontFamilies.sans.join(', '),
  '--font-monospace': typography.fontFamilies.mono.join(', '),
} as const;

// Utility function to get font size configurations for Tailwind
export const getTailwindFontSizes = () => {
  const tailwindSizes: Record<string, [string, { lineHeight: string; fontWeight: number; letterSpacing: string }]> = {};
  
  Object.entries(typography.fontSize).forEach(([key, value]) => {
    tailwindSizes[key] = [
      value.fontSize,
      {
        lineHeight: value.lineHeight,
        fontWeight: value.fontWeight || typography.fontWeights.normal,
        letterSpacing: 'letterSpacing' in value ? value.letterSpacing : typography.letterSpacing.normal,
      },
    ];
  });
  
  return tailwindSizes;
};

export type FontFamily = keyof typeof typography.fontFamilies;
export type FontWeight = keyof typeof typography.fontWeights;
export type FontSize = keyof typeof typography.fontSize;