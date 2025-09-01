"use client"

import React from 'react';
import { ComponentCard } from '../atoms';

export interface ShowcaseItem {
  component: React.ReactNode;
  title: string;
  description: string;
}

export interface ComponentShowcaseProps {
  title: string;
  items: ShowcaseItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export const ComponentShowcase: React.FC<ComponentShowcaseProps> = ({
  title,
  items,
  columns = 4,
  className = ""
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4'
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <h4 className="font-medium mb-4 text-text-primary">{title}</h4>
      <div className={`grid ${gridCols[columns]} gap-4`}>
        {items.map((item, index) => (
          <ComponentCard
            key={index}
            title={item.title}
            description={item.description}
            variant="showcase"
          >
            {item.component}
          </ComponentCard>
        ))}
      </div>
    </div>
  );
};