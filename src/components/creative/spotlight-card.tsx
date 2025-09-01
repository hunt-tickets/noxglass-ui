"use client"

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  customSize?: boolean;
  glowColor?: "blue" | "purple" | "green" | "red" | "orange" | "yellow" | "pink";
}

const glowColors = {
  blue: "rgba(59, 130, 246, 0.5)",
  purple: "rgba(147, 51, 234, 0.5)", 
  green: "rgba(34, 197, 94, 0.5)",
  red: "rgba(239, 68, 68, 0.5)",
  orange: "rgba(249, 115, 22, 0.5)",
  yellow: "rgba(234, 179, 8, 0.5)",
  pink: "rgba(236, 72, 153, 0.5)",
};

const sizeClasses = {
  sm: "w-64 h-32",
  md: "w-80 h-48",
  lg: "w-96 h-64",
};

export const SpotlightCard = React.forwardRef<HTMLDivElement, SpotlightCardProps>(
  ({ children, className, size = "md", customSize = false, glowColor = "blue" }, ref) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!divRef.current || isFocused) return;

      const div = divRef.current;
      const rect = div.getBoundingClientRect();

      setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const handleFocus = () => {
      setIsFocused(true);
      setOpacity(1);
    };

    const handleBlur = () => {
      setIsFocused(false);
      setOpacity(0);
    };

    const handleMouseEnter = () => {
      setOpacity(1);
    };

    const handleMouseLeave = () => {
      setOpacity(0);
    };

    return (
      <div
        ref={ref || divRef}
        onMouseMove={handleMouseMove}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-6 shadow-2xl",
          customSize ? "" : sizeClasses[size],
          className
        )}
      >
        {/* Spotlight overlay */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColors[glowColor]}, transparent 40%)`,
          }}
        />
        
        {/* Border glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition duration-300"
          style={{
            opacity: opacity * 0.7,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, transparent, ${glowColors[glowColor]}, transparent)`,
            padding: "2px",
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          {children}
        </div>
        
        {/* Subtle inner glow */}
        <div 
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition duration-300"
          style={{
            opacity: opacity * 0.3,
            background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${glowColors[glowColor]}, transparent 50%)`,
          }}
        />
      </div>
    );
  }
);

SpotlightCard.displayName = "SpotlightCard";

// Alternative export for backward compatibility
export const GlowCard = SpotlightCard;