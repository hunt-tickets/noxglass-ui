"use client"

import React from 'react';

export interface VariantItem {
  component: React.ReactNode;
  label: string;
  description?: string;
}

export interface VariantGridProps {
  variants: VariantItem[];
  title?: string;
  layout?: 'grid' | 'flex';
  columns?: 2 | 3 | 4;
  className?: string;
}

export const VariantGrid: React.FC<VariantGridProps> = ({
  variants,
  title,
  layout = 'flex',
  columns = 4,
  className = ""
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',  
    4: 'grid-cols-2 md:grid-cols-4'
  };

  const containerClass = layout === 'grid' 
    ? `grid ${gridCols[columns]} gap-4`
    : 'flex flex-wrap gap-4 items-center';

  return (
    <div className={`space-y-4 ${className}`}>
      {title && <h4 className="font-medium text-text-primary">{title}</h4>}
      <div className={containerClass}>
        {variants.map((variant, index) => (
          <div key={index} className={layout === 'grid' ? 'space-y-2' : 'text-center space-y-1'}>
            {variant.component}
            <div className="text-xs text-text-tertiary">
              <div className="font-medium">{variant.label}</div>
              {variant.description && (
                <div className="text-text-secondary">{variant.description}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};