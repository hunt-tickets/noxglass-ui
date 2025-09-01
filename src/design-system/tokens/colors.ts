/**
 * Hunt Design System - Unified Color Tokens
 * Extracted and unified from hunt-tickets-nextjs and hunt-admin-panel
 */

export const colors = {
  // Core Brand Colors (Hunt Tickets signature)
  brand: {
    50: 'rgb(23, 23, 23)',
    100: 'rgb(38, 38, 38)', 
    200: 'rgb(64, 64, 64)',
    300: 'rgb(82, 82, 82)',
    400: 'rgb(115, 115, 115)',
    500: 'rgb(163, 163, 163)',
    600: 'rgb(212, 212, 212)',
    700: 'rgb(229, 229, 229)',
    800: 'rgb(245, 245, 245)',
    900: 'rgb(250, 250, 250)',
  },

  // Neutral scale - primary grayscale
  neutral: {
    0: 'rgb(8, 8, 8)',       // Background base
    50: 'rgb(15, 15, 15)',
    100: 'rgb(26, 26, 26)',
    200: 'rgb(42, 42, 42)',
    300: 'rgb(64, 64, 64)',
    400: 'rgb(90, 90, 90)',
    500: 'rgb(128, 128, 128)',
    600: 'rgb(168, 168, 168)',
    700: 'rgb(208, 208, 208)',
    800: 'rgb(230, 230, 230)',
    900: 'rgb(248, 248, 248)',
    950: 'rgb(8, 8, 8)',
  },

  // Status Colors
  error: {
    50: 'rgb(20, 0, 0)',
    100: 'rgb(35, 0, 0)',
    200: 'rgb(50, 0, 0)',
    300: 'rgb(70, 0, 0)',
    400: 'rgb(90, 0, 0)',
    500: 'rgb(255, 0, 0)',
    600: 'rgb(255, 40, 40)',
    700: 'rgb(255, 80, 80)',
    800: 'rgb(255, 140, 140)',
    900: 'rgb(255, 200, 200)',
  },

  success: {
    50: 'rgb(0, 25, 5)',
    100: 'rgb(0, 45, 10)',
    200: 'rgb(0, 65, 15)',
    300: 'rgb(0, 85, 20)',
    400: 'rgb(0, 110, 25)',
    500: 'rgb(0, 200, 50)',
    600: 'rgb(50, 220, 90)',
    700: 'rgb(100, 240, 130)',
    800: 'rgb(150, 250, 170)',
    900: 'rgb(200, 255, 210)',
  },

  warning: {
    50: 'rgb(25, 8, 0)',
    100: 'rgb(45, 15, 0)',
    200: 'rgb(65, 20, 0)',
    300: 'rgb(85, 25, 0)',
    400: 'rgb(110, 35, 0)',
    500: 'rgb(255, 100, 0)',
    600: 'rgb(255, 130, 40)',
    700: 'rgb(255, 160, 80)',
    800: 'rgb(255, 190, 120)',
    900: 'rgb(255, 230, 180)',
  },

  // Chart/Data Visualization Colors
  chart: {
    1: '#000d33',    // Very Dark Blue
    2: '#001a66',    // Dark Blue
    3: '#002699',    // Deep Blue
    4: '#0033ff',    // Medium Blue
    5: '#0055ff',    // Vibrant Blue
    6: '#0077ff',    // Bright Blue
    7: '#0099ff',    // Electric Blue
    8: '#33bbff',    // Light Blue
    9: '#66ddff',    // Very Light Blue
    10: '#99eeff',   // Pale Blue
  },

  // Hunt-specific colors (from hunt-tickets-nextjs)
  hunt: {
    bg: '#0a0a0a',
    glass: 'rgba(255, 255, 255, 0.03)',
    border: 'rgba(255, 255, 255, 0.08)',
    textPrimary: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.6)',
    textTertiary: 'rgba(255, 255, 255, 0.8)',
    blue: '#3b82f6',
    green: '#10b981',
    purple: '#8b5cf6',
    yellow: '#fbbf24',
    red: '#ef4444',
  },

  // Legacy/Semantic shortcuts
  semantic: {
    // Surfaces
    'surface-primary': '#0a0a0a',
    'surface-secondary': '#151515',
    'surface-tertiary': '#202020',
    'surface-elevated': '#151515',
    
    // Text
    'text-primary': '#ffffff',
    'text-secondary': '#b8b8b8',
    'text-tertiary': '#6c757d',
    'text-inverse': '#0a0a0a',
    
    // Interactive
    'interactive-primary': '#ffffff',
    'interactive-secondary': '#202020',
    'interactive-hover': '#2a2a2a',
    'interactive-active': '#404040',
    
    // Borders
    'border-primary': '#303030',
    'border-secondary': '#404040',
    'border-focus': '#606060',
    
    // Status
    'status-error': '#ef4444',
    'status-success': '#22c55e',
    'status-warning': '#f59e0b',
    'status-info': '#3b82f6',
  }
} as const;

// CSS Custom Properties generator
export const cssVariables = {
  // Surface levels for depth hierarchy
  '--surface-primary': colors.semantic['surface-primary'],
  '--surface-secondary': colors.semantic['surface-secondary'],
  '--surface-tertiary': colors.semantic['surface-tertiary'],
  '--surface-elevated': colors.semantic['surface-elevated'],
  
  // Text hierarchy
  '--text-primary': colors.semantic['text-primary'],
  '--text-secondary': colors.semantic['text-secondary'],
  '--text-tertiary': colors.semantic['text-tertiary'],
  '--text-inverse': colors.semantic['text-inverse'],
  
  // Interactive elements
  '--interactive-primary': colors.semantic['interactive-primary'],
  '--interactive-secondary': colors.semantic['interactive-secondary'],
  '--interactive-hover': colors.semantic['interactive-hover'],
  '--interactive-active': colors.semantic['interactive-active'],
  
  // Borders and dividers
  '--border-primary': colors.semantic['border-primary'],
  '--border-secondary': colors.semantic['border-secondary'],
  '--border-focus': colors.semantic['border-focus'],
  
  // Status colors
  '--status-error': colors.semantic['status-error'],
  '--status-success': colors.semantic['status-success'],
  '--status-warning': colors.semantic['status-warning'],
  '--status-info': colors.semantic['status-info'],
  
  // Chart colors
  '--chart-1': colors.chart[1],
  '--chart-2': colors.chart[2],
  '--chart-3': colors.chart[3],
  '--chart-4': colors.chart[4],
  '--chart-5': colors.chart[5],
} as const;

export type ColorToken = keyof typeof colors.semantic;
export type ChartColor = keyof typeof colors.chart;