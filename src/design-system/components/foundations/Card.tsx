"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

// Hunt Design System - Card Variants
const cardVariants = cva(
  // Base styles with Hunt design system tokens
  "rounded-lg border transition-all duration-normal",
  {
    variants: {
      variant: {
        // Default card with subtle border
        default: "border-border-primary bg-surface-primary text-text-primary shadow-sm",
        
        // Elevated card with more shadow
        elevated: "border-border-primary bg-surface-elevated text-text-primary shadow-md hover:shadow-lg",
        
        // Glass morphism card
        glass: "glassmorphism text-text-primary",
        
        // Outline only
        outline: "border-border-primary bg-transparent text-text-primary",
        
        // Ghost - no border, subtle background
        ghost: "border-transparent bg-surface-secondary/50 text-text-primary",
        
        // Creative variants
        gradient: "border-transparent bg-hunt-gradient text-text-inverse shadow-lg",
        
        glow: "border-border-focus bg-surface-elevated text-text-primary shadow-glow-sm",
        
        interactive: "border-border-primary bg-surface-primary text-text-primary hover:bg-surface-secondary hover:border-border-focus cursor-pointer hover-float",
      },
      size: {
        sm: "p-3",
        md: "p-6",
        lg: "p-8",
        xl: "p-10",
      },
      spacing: {
        none: "p-0",
        xs: "p-2",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const cardHeaderVariants = cva(
  "flex flex-col space-y-1.5",
  {
    variants: {
      spacing: {
        none: "p-0",
        sm: "p-4 pb-2",
        md: "p-6 pb-2",
        lg: "p-8 pb-2",
      }
    },
    defaultVariants: {
      spacing: "md",
    },
  }
);

const cardContentVariants = cva(
  "",
  {
    variants: {
      spacing: {
        none: "p-0",
        sm: "p-4 pt-0",
        md: "p-6 pt-0",
        lg: "p-8 pt-0",
      }
    },
    defaultVariants: {
      spacing: "md",
    },
  }
);

const cardFooterVariants = cva(
  "flex items-center",
  {
    variants: {
      spacing: {
        none: "p-0",
        sm: "p-4 pt-2",
        md: "p-6 pt-2",
        lg: "p-8 pt-2",
      }
    },
    defaultVariants: {
      spacing: "md",
    },
  }
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  asChild?: boolean;
}

export interface CardHeaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardHeaderVariants> {}

export interface CardContentProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardContentVariants> {}

export interface CardFooterProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardFooterVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, size, spacing, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, size, spacing }), className)}
      {...props}
    />
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, spacing, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardHeaderVariants({ spacing }), className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-semibold leading-none tracking-tight text-text-primary", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm text-text-secondary", className)}
      {...props}
    />
  )
);
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, spacing, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn(cardContentVariants({ spacing }), className)} 
      {...props} 
    />
  )
);
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, spacing, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardFooterVariants({ spacing }), className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent,
  cardVariants,
  cardHeaderVariants,
  cardContentVariants,
  cardFooterVariants,
};