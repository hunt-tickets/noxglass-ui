import type { Config } from "tailwindcss";
import { colors } from './src/design-system/tokens/colors';
import { spacing, borderRadius, shadows } from './src/design-system/tokens/spacing';
import { animations } from './src/design-system/tokens/animations';
import { typography, getTailwindFontSizes } from './src/design-system/tokens/typography';

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/design-system/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Hunt Design System - Animation System
      keyframes: animations.keyframes,
      animation: {
        // Core animations from design system
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        'float-up': 'floatUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        "border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
        rainbow: "rainbow var(--speed, 2s) infinite linear",
        gradientShift: "gradientShift 8s ease infinite",
        rotate: "rotate 8s linear infinite",
        spotlight: "spotlight 2s ease .75s 1 forwards",
        
        // Hunt creative animations
        float: "float 3s ease-in-out infinite",
        'float-reverse': "float-reverse 3s ease-in-out infinite",
        'float-slow': "float-slow 6s ease-in-out infinite",
        'spin-slow': "spin-slow 3s linear infinite",
        aurora: "aurora 60s linear infinite",
        shimmer: "shimmer 1.5s infinite",
        'progressive-blur': "progressive-blur 1.5s ease-out forwards",
      },

      // Hunt Design System - Typography
      fontSize: getTailwindFontSizes(),
      fontFamily: {
        sans: typography.fontFamilies.sans,
        mono: typography.fontFamilies.mono,
        poppins: typography.fontFamilies.poppins,
        montserrat: typography.fontFamilies.montserrat,
      },
      fontWeight: typography.fontWeights,
      letterSpacing: typography.letterSpacing,
      lineHeight: typography.lineHeight,

      // Hunt Design System - Spacing & Layout
      spacing: {
        ...spacing.semantic,
        112: spacing[112],
        144: spacing[144],
        192: spacing[192],
        256: spacing[256],
        320: spacing[320],
      },
      borderRadius: {
        ...borderRadius,
        DEFAULT: borderRadius.md,
      },

      // Hunt Design System - Shadows
      boxShadow: shadows,

      // Hunt Design System - Colors
      colors: {
        // Brand colors
        brand: colors.brand,
        neutral: colors.neutral,
        
        // Status colors
        error: colors.error,
        success: colors.success,
        warning: colors.warning,
        
        // Chart colors
        chart: {
          "1": colors.chart[1],
          "2": colors.chart[2],
          "3": colors.chart[3],
          "4": colors.chart[4],
          "5": colors.chart[5],
        },
        
        // Hunt signature colors
        hunt: colors.hunt,
        
        // Semantic colors for design system
        "surface-primary": colors.semantic['surface-primary'],
        "surface-secondary": colors.semantic['surface-secondary'],
        "surface-tertiary": colors.semantic['surface-tertiary'],
        "surface-elevated": colors.semantic['surface-elevated'],
        "text-primary": colors.semantic['text-primary'],
        "text-secondary": colors.semantic['text-secondary'],
        "text-tertiary": colors.semantic['text-tertiary'],
        "text-inverse": colors.semantic['text-inverse'],
        "interactive-primary": colors.semantic['interactive-primary'],
        "interactive-secondary": colors.semantic['interactive-secondary'],
        "interactive-hover": colors.semantic['interactive-hover'],
        "interactive-active": colors.semantic['interactive-active'],
        "border-primary": colors.semantic['border-primary'],
        "border-secondary": colors.semantic['border-secondary'],
        "border-focus": colors.semantic['border-focus'],
        "status-error": colors.semantic['status-error'],
        "status-success": colors.semantic['status-success'],
        "status-warning": colors.semantic['status-warning'],
        "status-info": colors.semantic['status-info'],
        
        // Legacy compatibility
        "brand-primary": "rgb(212, 212, 212)",
        "default-font": "rgb(250, 250, 250)",
        "subtext-color": "rgb(163, 163, 163)",
        "neutral-border": "rgb(64, 64, 64)",
        black: "rgb(10, 10, 10)",
        "default-background": "rgb(10, 10, 10)",
        
        // Standard Tailwind + shadcn mapping
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },

      // Hunt Design System - Effects
      rotate: {
        '15': '15deg',
      },
      backgroundImage: {
        'noise': "url('https://www.reactbits.dev/assets/noise.png')",
        'glass-gradient': 'linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
        'hunt-gradient': `linear-gradient(45deg, ${colors.chart[1]}, ${colors.chart[2]}, ${colors.chart[3]}, ${colors.chart[4]}, ${colors.chart[5]})`,
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '25px',
      },
      
      // Hunt Design System - Transitions
      transitionDuration: {
        fast: animations.duration.fast,
        normal: animations.duration.normal,
        slow: animations.duration.slow,
        slower: animations.duration.slower,
        slowest: animations.duration.slowest,
      },
      transitionTimingFunction: {
        spring: animations.easing.spring,
        bounce: animations.easing.bounce,
        smooth: animations.easing.smooth,
        snappy: animations.easing.snappy,
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;