"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';

// Hunt Design System - Input Variants
const inputVariants = cva(
  // Base styles with Hunt design system tokens
  "flex w-full rounded-lg font-sans text-sm transition-all duration-normal file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-tertiary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        // Default input with Hunt design system colors
        default: "border border-border-secondary bg-surface-secondary text-text-primary focus-visible:border-border-focus focus-visible:ring-1 focus-visible:ring-border-focus",
        
        // Glass morphism input
        glass: "glassmorphism-input",
        
        // Outline variant
        outline: "border-2 border-border-primary bg-transparent text-text-primary focus-visible:border-border-focus",
        
        // Ghost variant - minimal styling
        ghost: "border-transparent bg-surface-secondary/30 text-text-primary focus-visible:bg-surface-secondary focus-visible:border-border-primary",
        
        // Error state
        error: "border-status-error bg-surface-secondary text-text-primary focus-visible:border-status-error focus-visible:ring-1 focus-visible:ring-status-error/20",
        
        // Success state  
        success: "border-status-success bg-surface-secondary text-text-primary focus-visible:border-status-success focus-visible:ring-1 focus-visible:ring-status-success/20",
        
        // Search variant with subtle styling
        search: "border border-border-primary bg-surface-elevated text-text-primary pl-10 focus-visible:border-border-focus",
      },
      size: {
        sm: "h-8 px-3 py-1 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-4 py-3 text-base",
        xl: "h-14 px-6 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const inputGroupVariants = cva(
  "relative flex items-center",
  {
    variants: {
      variant: {
        default: "",
        floating: "relative",
      }
    },
    defaultVariants: {
      variant: "default",
    }
  }
);

const inputLabelVariants = cva(
  "text-sm font-medium text-text-primary",
  {
    variants: {
      variant: {
        default: "block mb-1",
        floating: "absolute left-3 top-2 text-text-secondary transition-all duration-normal pointer-events-none",
        "floating-active": "absolute left-3 -top-2 text-xs text-border-focus bg-surface-primary px-1 transition-all duration-normal pointer-events-none",
      },
      required: {
        true: "after:content-['*'] after:text-status-error after:ml-1",
        false: "",
      }
    },
    defaultVariants: {
      variant: "default",
      required: false,
    }
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  labelVariant?: VariantProps<typeof inputLabelVariants>['variant'];
  required?: boolean;
  error?: string;
  success?: string;
  helperText?: string;
}

export interface InputGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof inputGroupVariants> {}

const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(inputGroupVariants({ variant }), className)}
      {...props}
    />
  )
);
InputGroup.displayName = "InputGroup";

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    variant, 
    size, 
    type, 
    leftIcon, 
    rightIcon,
    label,
    labelVariant = "default",
    required = false,
    error,
    success,
    helperText,
    id,
    ...props 
  }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const hasError = !!error;
    const hasSuccess = !!success && !hasError;
    
    // Determine the actual variant to use
    const actualVariant = hasError ? "error" : hasSuccess ? "success" : variant;
    
    const inputElement = (
      <input
        type={type}
        className={cn(
          inputVariants({ variant: actualVariant, size }),
          leftIcon && "pl-10",
          rightIcon && "pr-10",
          className
        )}
        ref={ref}
        id={inputId}
        {...props}
      />
    );

    // If no label, icons, or helper text, return just the input
    if (!label && !leftIcon && !rightIcon && !error && !success && !helperText) {
      return inputElement;
    }

    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(inputLabelVariants({ variant: labelVariant, required }))}
          >
            {label}
          </label>
        )}
        
        <InputGroup className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {leftIcon}
            </div>
          )}
          
          {inputElement}
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary">
              {rightIcon}
            </div>
          )}
        </InputGroup>
        
        {/* Helper/Error/Success text */}
        {(error || success || helperText) && (
          <div className="text-xs">
            {error && <p className="text-status-error">{error}</p>}
            {success && !error && <p className="text-status-success">{success}</p>}
            {helperText && !error && !success && <p className="text-text-secondary">{helperText}</p>}
          </div>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

// Textarea component with similar styling
const textareaVariants = cva(
  "flex min-h-[60px] w-full rounded-lg border border-border-secondary bg-surface-secondary px-4 py-3 text-sm text-text-primary transition-all duration-normal placeholder:text-text-tertiary focus-visible:outline-none focus-visible:border-border-focus focus-visible:ring-1 focus-visible:ring-border-focus disabled:cursor-not-allowed disabled:opacity-50 resize-none",
  {
    variants: {
      variant: {
        default: "",
        glass: "glassmorphism-input",
        error: "border-status-error focus-visible:border-status-error focus-visible:ring-status-error/20",
        success: "border-status-success focus-visible:border-status-success focus-visible:ring-status-success/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  label?: string;
  required?: boolean;
  error?: string;
  success?: string;
  helperText?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ 
    className, 
    variant, 
    label,
    required = false,
    error,
    success,
    helperText,
    id,
    ...props 
  }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;
    const hasError = !!error;
    const hasSuccess = !!success && !hasError;
    
    const actualVariant = hasError ? "error" : hasSuccess ? "success" : variant;

    const textareaElement = (
      <textarea
        className={cn(textareaVariants({ variant: actualVariant }), className)}
        ref={ref}
        id={textareaId}
        {...props}
      />
    );

    if (!label && !error && !success && !helperText) {
      return textareaElement;
    }

    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(inputLabelVariants({ variant: "default", required }))}
          >
            {label}
          </label>
        )}
        
        {textareaElement}
        
        {(error || success || helperText) && (
          <div className="text-xs">
            {error && <p className="text-status-error">{error}</p>}
            {success && !error && <p className="text-status-success">{success}</p>}
            {helperText && !error && !success && <p className="text-text-secondary">{helperText}</p>}
          </div>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { 
  Input, 
  InputGroup, 
  Textarea,
  inputVariants, 
  inputGroupVariants, 
  inputLabelVariants,
  textareaVariants,
};