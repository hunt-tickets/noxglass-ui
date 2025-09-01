/**
 * Hunt Design System - Design Tokens
 * Unified design tokens from all Hunt projects
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './animations';

import { colors, cssVariables as colorVariables } from './colors';
import { typography, typographyVariables } from './typography';
import { spacing, borderRadius, shadows, spacingVariables } from './spacing';
import { animations, animationVariables } from './animations';

// Combined design tokens export
export const designTokens = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animations,
} as const;

// Combined CSS variables for easy integration
export const allCssVariables = {
  ...colorVariables,
  ...typographyVariables,
  ...spacingVariables,
  ...animationVariables,
} as const;

// Helper function to generate CSS custom properties string
export const generateCssVariables = (variables = allCssVariables) => {
  return Object.entries(variables)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');
};

// Theme configuration for easy theming
export const themeConfig = {
  // Default dark theme (Hunt's signature look)
  dark: {
    background: colors.semantic['surface-primary'],
    foreground: colors.semantic['text-primary'],
    primary: colors.semantic['interactive-primary'],
    secondary: colors.semantic['interactive-secondary'],
    muted: colors.semantic['surface-secondary'],
    border: colors.semantic['border-primary'],
    accent: colors.semantic['interactive-hover'],
    destructive: colors.semantic['status-error'],
  },
  
  // Light theme (for accessibility)
  light: {
    background: '#ffffff',
    foreground: '#0a0a0a',
    primary: '#0a0a0a',
    secondary: '#f5f5f5',
    muted: '#f8f9fa',
    border: '#e5e5e5',
    accent: '#e9ecef',
    destructive: '#ef4444',
  },
} as const;

export type DesignTokens = typeof designTokens;
export type ThemeConfig = typeof themeConfig;