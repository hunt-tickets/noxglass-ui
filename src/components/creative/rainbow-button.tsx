"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const rainbowButtonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "text-white",
      },
      size: {
        sm: "px-3 py-1.5 text-xs",
        default: "px-6 py-2 text-sm",
        lg: "px-8 py-3 text-base",
        xl: "px-10 py-4 text-lg",
      },
      speed: {
        slow: "[--speed:3s]",
        default: "[--speed:2s]", 
        fast: "[--speed:1s]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      speed: "default",
    },
  }
)

interface RainbowButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof rainbowButtonVariants> {
  asChild?: boolean
}

const RainbowButton = React.forwardRef<HTMLButtonElement, RainbowButtonProps>(
  ({ className, variant, size, speed, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        ref={ref}
        className={cn(rainbowButtonVariants({ variant, size, speed, className }))}
        {...props}
      >
        {/* Animated rainbow background */}
        <div className="absolute inset-0 -z-10 animate-rainbow bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%]" />
        
        {/* Alternative rainbow gradient */}
        <div className="absolute inset-0 -z-20 animate-rainbow bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500 bg-[length:200%_100%] opacity-75" />
        
        {/* Content */}
        <span className="relative z-10 font-medium">
          {children}
        </span>
        
        {/* Shine overlay effect */}
        <div className="absolute inset-0 -z-5 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100 animate-rainbow" />
      </Comp>
    )
  }
)

RainbowButton.displayName = "RainbowButton"

// Variant with discrete rainbow colors
const DiscreteRainbowButton = React.forwardRef<HTMLButtonElement, RainbowButtonProps>(
  ({ className, variant, size, speed, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        ref={ref}
        className={cn(rainbowButtonVariants({ variant, size, speed, className }))}
        {...props}
      >
        {/* Discrete rainbow colors background */}
        <div className="absolute inset-0 -z-10 animate-rainbow bg-gradient-to-r from-[#ff6b6b] via-[#4ecdc4] via-[#45b7d1] via-[#96ceb4] via-[#ffeaa7] to-[#fd79a8] bg-[length:400%_100%]" />
        
        {/* Content */}
        <span className="relative z-10 font-medium drop-shadow-sm">
          {children}
        </span>
      </Comp>
    )
  }
)

DiscreteRainbowButton.displayName = "DiscreteRainbowButton"

// Pulsing rainbow variant
const PulsingRainbowButton = React.forwardRef<HTMLButtonElement, RainbowButtonProps>(
  ({ className, variant, size, speed, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"

    return (
      <Comp
        ref={ref}
        className={cn(
          rainbowButtonVariants({ variant, size, speed, className }),
          "before:absolute before:inset-0 before:-z-10 before:animate-rainbow before:rounded-md before:bg-gradient-to-r before:from-red-500 before:via-yellow-500 before:via-green-500 before:via-blue-500 before:via-indigo-500 before:to-purple-500 before:bg-[length:400%_100%] before:p-[1px] before:content-['']",
          "after:absolute after:inset-[1px] after:-z-5 after:rounded-[calc(0.375rem-1px)] after:bg-background after:content-['']"
        )}
        {...props}
      >
        {/* Content */}
        <span className="relative z-10 font-medium">
          {children}
        </span>
      </Comp>
    )
  }
)

PulsingRainbowButton.displayName = "PulsingRainbowButton"

export { 
  RainbowButton, 
  DiscreteRainbowButton, 
  PulsingRainbowButton,
  rainbowButtonVariants 
};