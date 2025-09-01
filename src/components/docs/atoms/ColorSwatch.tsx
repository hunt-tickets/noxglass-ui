"use client"

import React from 'react';

export interface ColorSwatchProps {
  color: string;
  name: string;
  value: string;
  description?: string;
  className?: string;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  color,
  name,
  value,
  description,
  className = ""
}) => {
  return (
    <div className={`group p-4 rounded-lg border border-border-primary hover:border-border-focus transition-all duration-normal ${className}`}>
      <div 
        className="w-full h-16 rounded-md border border-border-secondary mb-3"
        style={{ backgroundColor: color }}
      />
      <div className="space-y-1">
        <div className="font-medium text-text-primary text-sm">{name}</div>
        <div className="font-mono text-xs text-text-tertiary">{value}</div>
        {description && (
          <div className="text-xs text-text-secondary">{description}</div>
        )}
      </div>
    </div>
  );
};