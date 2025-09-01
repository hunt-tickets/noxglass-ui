/**
 * Hunt Design System - Animation Tokens
 * Unified animations and transitions from all Hunt projects
 */

export const animations: {
  duration: Record<string, string>;
  easing: Record<string, string>;
  keyframes: Record<string, Record<string, Record<string, string>>>;
  presets: Record<string, string>;
  transitions: Record<string, string>;
} = {
  // Duration tokens
  duration: {
    instant: '0ms',
    fast: '100ms',
    normal: '200ms',
    slow: '300ms',
    slower: '500ms',
    slowest: '1000ms',
  },

  // Easing functions
  easing: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
    
    // Custom cubic bezier functions
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    snappy: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },

  // Keyframes for common animations
  keyframes: {
    // From hunt-tickets-web
    'caret-blink': {
      '0%, 70%, 100%': { opacity: '1' },
      '20%, 50%': { opacity: '0' },
    },
    
    floatUp: {
      'from': {
        opacity: '0',
        transform: 'translateY(30px)',
      },
      'to': {
        opacity: '1',
        transform: 'translateY(0)',
      },
    },

    'border-beam': {
      '100%': {
        'offset-distance': '100%',
      },
    },

    rainbow: {
      '0%': { 'background-position': '0%' },
      '100%': { 'background-position': '200%' },
    },

    // From hunt-admin-panel
    gradientShift: {
      '0%': { 'background-position': '0% 50%' },
      '50%': { 'background-position': '100% 50%' },
      '100%': { 'background-position': '0% 50%' },
    },

    rotate: {
      '0%': { transform: 'rotate(0deg)' },
      '100%': { transform: 'rotate(360deg)' },
    },

    // Spotlight effect
    spotlight: {
      '0%': {
        opacity: '0',
        transform: 'translate(-72%, -62%) scale(0.5)',
      },
      '100%': {
        opacity: '1',
        transform: 'translate(-50%,-40%) scale(1)',
      },
    },

    // Float animations for creative components
    float: {
      '0%, 100%': {
        transform: 'translateY(0px)',
      },
      '50%': {
        transform: 'translateY(-10px)',
      },
    },

    'float-reverse': {
      '0%, 100%': {
        transform: 'translateY(0px)',
      },
      '50%': {
        transform: 'translateY(10px)',
      },
    },

    'float-slow': {
      '0%, 100%': {
        transform: 'translateY(0px) rotate(0deg)',
      },
      '33%': {
        transform: 'translateY(-8px) rotate(1deg)',
      },
      '66%': {
        transform: 'translateY(4px) rotate(-1deg)',
      },
    },

    // Pulse and glow effects
    pulse: {
      '0%, 100%': {
        opacity: '1',
      },
      '50%': {
        opacity: '0.5',
      },
    },

    ping: {
      '75%, 100%': {
        transform: 'scale(2)',
        opacity: '0',
      },
    },

    bounce: {
      '0%, 100%': {
        transform: 'translateY(-25%)',
        'animation-timing-function': 'cubic-bezier(0.8,0,1,1)',
      },
      '50%': {
        transform: 'none',
        'animation-timing-function': 'cubic-bezier(0,0,0.2,1)',
      },
    },

    // Spin variations
    spin: {
      'to': {
        transform: 'rotate(360deg)',
      },
    },

    'spin-slow': {
      'from': {
        transform: 'rotate(0deg)',
      },
      'to': {
        transform: 'rotate(360deg)',
      },
    },

    // Aurora effect from hunt-tickets-nextjs
    aurora: {
      'from': {
        'background-position': '50% 50%, 50% 50%',
      },
      'to': {
        'background-position': '350% 50%, 350% 50%',
      },
    },

    // Shimmer effect for skeletons
    shimmer: {
      '0%': { 'background-position': '-200% 0' },
      '100%': { 'background-position': '200% 0' },
    },

    // Progressive blur for image loading
    'progressive-blur': {
      '0%': {
        'clip-path': 'inset(100% 0 0 0)',
        filter: 'blur(20px)',
      },
      '50%': {
        'clip-path': 'inset(50% 0 0 0)',
        filter: 'blur(10px)',
      },
      '100%': {
        'clip-path': 'inset(0% 0 0 0)',
        filter: 'blur(0px)',
      },
    },
  },

  // Pre-built animation configurations
  presets: {
    'caret-blink': 'caret-blink 1.25s ease-out infinite',
    'float-up': 'floatUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
    'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
    'rainbow': 'rainbow var(--speed, 2s) infinite linear',
    'gradient-shift': 'gradientShift 8s ease infinite',
    'rotate': 'rotate 8s linear infinite',
    'spotlight': 'spotlight 2s ease .75s 1 forwards',
    'float': 'float 3s ease-in-out infinite',
    'float-reverse': 'float-reverse 3s ease-in-out infinite',
    'float-slow': 'float-slow 6s ease-in-out infinite',
    'spin': 'spin 1s linear infinite',
    'spin-slow': 'spin-slow 3s linear infinite',
    'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
    'ping': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
    'bounce': 'bounce 1s infinite',
    'aurora': 'aurora 60s linear infinite',
    'shimmer': 'shimmer 1.5s infinite',
    'progressive-blur': 'progressive-blur 1.5s ease-out forwards',
  },

  // Transition presets for common UI elements
  transitions: {
    // Base transitions
    fast: 'all 100ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: 'all 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Specific property transitions
    colors: 'background-color 0.2s ease-in-out, border-color 0.2s ease-in-out, color 0.2s ease-in-out',
    transform: 'transform 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    opacity: 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    shadow: 'box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Theme transition for dark mode
    theme: `background-color 0.2s ease-in-out, border-color 0.2s ease-in-out, color 0.2s ease-in-out, box-shadow 0.2s ease-in-out`,
    
    // Hover effects
    hover: `all 0.2s cubic-bezier(0.4, 0, 0.2, 1)`,
    'hover-float': `all 0.2s cubic-bezier(0.4, 0, 0.2, 1)`,
  },
} as const;

// CSS Custom Properties for animations
export const animationVariables = {
  // Durations
  '--duration-fast': animations.duration.fast,
  '--duration-normal': animations.duration.normal,
  '--duration-slow': animations.duration.slow,
  
  // Common easing
  '--easing-smooth': animations.easing.smooth,
  '--easing-bounce': animations.easing.bounce,
  '--easing-spring': animations.easing.spring,
  
  // Transition presets
  '--transition-fast': animations.transitions.fast,
  '--transition-normal': animations.transitions.normal,
  '--transition-theme': animations.transitions.theme,
} as const;

export type AnimationDuration = keyof typeof animations.duration;
export type AnimationEasing = keyof typeof animations.easing;
export type AnimationPreset = keyof typeof animations.presets;