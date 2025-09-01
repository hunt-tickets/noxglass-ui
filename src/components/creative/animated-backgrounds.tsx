"use client";

import { cn } from "@/lib/utils";

// Note: These components require UnicornStudio integration
// For now, we'll create placeholder animated backgrounds using pure CSS

export function AnimatedBlueBackground({ className }: { className?: string }) {

  return (
    <div className={cn("fixed inset-0 z-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-blue-600/10 to-purple-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)] animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div 
            className="absolute w-32 h-32 bg-blue-500/15 rounded-full blur-xl animate-float" 
            style={{ 
              top: '25%', 
              left: '25%',
              animationDelay: '0s',
              animationDuration: '4s'
            }}
          ></div>
          <div 
            className="absolute w-48 h-48 bg-purple-500/12 rounded-full blur-2xl animate-float-reverse" 
            style={{ 
              bottom: '25%', 
              right: '25%',
              animationDelay: '1s',
              animationDuration: '6s'
            }}
          ></div>
          <div 
            className="absolute w-24 h-24 bg-cyan-500/18 rounded-full blur-lg animate-float" 
            style={{ 
              top: '50%', 
              left: '50%',
              animationDelay: '2s',
              animationDuration: '3s'
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export function RaycastRedBlueBackground({ className }: { className?: string }) {

  return (
    <div className={cn("fixed inset-0 z-0 overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/25 via-blue-600/15 to-purple-900/25">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(239,68,68,0.15),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.15),transparent_60%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div 
            className="absolute w-40 h-40 bg-red-500/12 rounded-full blur-2xl animate-float-slow" 
            style={{ 
              top: '33%', 
              left: '16%',
              animationDelay: '0s',
              animationDuration: '8s'
            }}
          ></div>
          <div 
            className="absolute w-56 h-56 bg-blue-500/10 rounded-full blur-3xl animate-float-reverse" 
            style={{ 
              bottom: '33%', 
              right: '16%',
              animationDelay: '2s',
              animationDuration: '10s'
            }}
          ></div>
          <div 
            className="absolute w-32 h-32 bg-purple-500/15 rounded-full blur-xl animate-float" 
            style={{ 
              top: '66%', 
              left: '66%',
              animationDelay: '4s',
              animationDuration: '6s'
            }}
          ></div>
        </div>
        {/* Rotating conic gradient overlay */}
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(239,68,68,0.08)_0deg,rgba(59,130,246,0.08)_120deg,rgba(147,51,234,0.08)_240deg,rgba(239,68,68,0.08)_360deg)] animate-spin-slow"></div>
      </div>
    </div>
  );
}

// Utility component for glass morphism overlays
export function GlassMorphismOverlay({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-lg shadow-xl", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-lg"></div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}