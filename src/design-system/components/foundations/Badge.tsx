"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

// Hunt Design System - Badge Variants
const badgeVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-xs font-medium transition-all duration-normal border",
  {
    variants: {
      variant: {
        // Default - Neutral badge
        default: "bg-interactive-secondary text-text-primary border-border-primary hover:bg-interactive-hover",
        
        // Primary - Hunt's signature style
        primary: "bg-interactive-primary text-text-inverse border-transparent hover:bg-interactive-primary/90",
        
        // Status variants
        success: "bg-status-success/10 text-status-success border-status-success/20 hover:bg-status-success/20",
        error: "bg-status-error/10 text-status-error border-status-error/20 hover:bg-status-error/20",
        warning: "bg-status-warning/10 text-status-warning border-status-warning/20 hover:bg-status-warning/20",
        info: "bg-status-info/10 text-status-info border-status-info/20 hover:bg-status-info/20",
        
        // Creative variants
        glass: "backdrop-blur-glass bg-surface-elevated/20 border-border-primary text-text-primary hover:bg-surface-elevated/40",
        gradient: "bg-gradient-to-r from-chart-1 to-chart-3 text-text-inverse border-transparent animate-gradient-shift hover:animate-none",
        glow: "bg-interactive-primary text-text-inverse border-transparent shadow-lg hover:shadow-glow-md",
        
        // Outline variants
        outline: "bg-transparent text-text-primary border-border-primary hover:bg-interactive-hover",
        "outline-success": "bg-transparent text-status-success border-status-success hover:bg-status-success/10",
        "outline-error": "bg-transparent text-status-error border-status-error hover:bg-status-error/10",
        "outline-warning": "bg-transparent text-status-warning border-status-warning hover:bg-status-warning/10",
        "outline-info": "bg-transparent text-status-info border-status-info hover:bg-status-info/10",
      },
      size: {
        sm: "h-5 px-2 text-xs",
        md: "h-6 px-3 text-xs",
        lg: "h-7 px-4 text-sm",
        xl: "h-8 px-5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface BadgeProps 
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };