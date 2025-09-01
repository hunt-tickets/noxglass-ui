"use client"

import React from 'react';

export interface IconDisplayProps {
  icon: React.ReactNode;
  name: string;
  description?: string;
  className?: string;
}

export const IconDisplay: React.FC<IconDisplayProps> = ({
  icon,
  name,
  description,
  className = ""
}) => {
  return (
    <div className={`p-4 rounded-lg border border-border-primary hover:border-border-focus transition-all duration-normal text-center ${className}`}>
      <div className="flex justify-center mb-3">
        <div className="p-3 rounded-lg bg-interactive-primary/10 border border-interactive-primary/20">
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <div className="font-medium text-text-primary text-sm">{name}</div>
        {description && (
          <div className="text-xs text-text-secondary">{description}</div>
        )}
      </div>
    </div>
  );
};