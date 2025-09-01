"use client"

import React from 'react';

export interface ComponentCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'showcase';
}

export const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  description,
  children,
  className = "",
  variant = 'default'
}) => {
  const showcaseClasses = variant === 'showcase' 
    ? 'p-4 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/30 text-center relative overflow-hidden hover:bg-surface-secondary/70 transition-colors'
    : 'p-6 rounded-lg border border-border-primary';

  const dotPattern = variant === 'showcase' && (
    <div 
      className="absolute inset-0 opacity-10" 
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)`,
        backgroundSize: '16px 16px'
      }}
    />
  );

  return (
    <div className={`${showcaseClasses} ${className}`}>
      {dotPattern}
      <div className="relative z-10">
        <div className="mb-4">
          <h4 className="font-medium text-text-primary mb-1">{title}</h4>
          <p className="text-xs font-mono text-text-tertiary">{description}</p>
        </div>
        {children}
      </div>
    </div>
  );
};