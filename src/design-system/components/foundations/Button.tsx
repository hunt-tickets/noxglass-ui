"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';

// Hunt Design System - Button Variants
const buttonVariants = cva(
  // Base styles with Hunt design system tokens
  "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-normal focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-border-focus disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Primary - Hunt's signature interactive style
        default: "bg-interactive-primary text-text-inverse hover:bg-interactive-primary/90 shadow-sm hover:shadow-md",
        
        // Secondary - Glass morphism effect
        secondary: "bg-interactive-secondary text-text-primary border border-border-primary hover:bg-interactive-hover glassmorphism",
        
        // Ghost - Subtle hover effect
        ghost: "text-text-primary hover:bg-interactive-hover hover:text-text-primary",
        
        // Outline - Border focus
        outline: "border border-border-primary bg-transparent text-text-primary hover:bg-interactive-hover hover:border-border-focus",
        
        // Link - Text-only style
        link: "text-text-primary underline-offset-4 hover:underline p-0 h-auto font-normal",
        
        // Destructive - Error state
        destructive: "bg-status-error text-text-inverse hover:bg-status-error/90 shadow-sm",
        
        // Hunt Creative Variants
        glass: "backdrop-blur-glass bg-surface-elevated/20 border border-border-primary text-text-primary hover:bg-surface-elevated/40 shadow-glass",
        
        gradient: "bg-hunt-gradient animate-gradient-shift text-text-inverse hover:animate-none shadow-lg hover:shadow-xl",
        
        glow: "bg-interactive-primary text-text-inverse shadow-lg hover:shadow-glow-md transition-all duration-slow",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-lg",
        icon: "h-10 w-10 p-0",
        "icon-sm": "h-8 w-8 p-0",
        "icon-lg": "h-12 w-12 p-0",
      },
      effect: {
        none: "",
        float: "hover-float",
        glow: "transition-all duration-slow hover:shadow-glow-lg",
        pulse: "hover:animate-pulse",
        bounce: "hover:animate-bounce",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      effect: "none",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    effect, 
    asChild = false, 
    loading = false,
    leftIcon,
    rightIcon,
    children,
    disabled,
    ...props 
  }, ref) => {
    const Comp = asChild ? Slot : "button";
    
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, effect }), className)}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {leftIcon && !loading && (
          <span className="mr-2">{leftIcon}</span>
        )}
        {children}
        {rightIcon && (
          <span className="ml-2">{rightIcon}</span>
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };