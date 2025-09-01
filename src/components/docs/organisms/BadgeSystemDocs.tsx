"use client"

import React from 'react';
import { Badge } from "@/design-system/components/foundations";
import { ComponentShowcase, VariantGrid, CodeExample } from '../molecules';
import { Card } from "@/design-system/components/foundations";
import { Paintbrush } from "lucide-react";

export const BadgeSystemDocs: React.FC = () => {
  // Default Variants Data
  const defaultVariants = [
    {
      component: <Badge variant="default">Default</Badge>,
      title: "Default",
      description: "Neutral badge"
    },
    {
      component: <Badge variant="primary">Primary</Badge>,
      title: "Primary",
      description: "Hunt signature"
    }
  ];

  // Status Variants Data
  const statusVariants = [
    {
      component: <Badge variant="success">Success</Badge>,
      title: "Success",
      description: "Positive state"
    },
    {
      component: <Badge variant="error">Error</Badge>,
      title: "Error",
      description: "Error state"
    },
    {
      component: <Badge variant="warning">Warning</Badge>,
      title: "Warning", 
      description: "Warning state"
    },
    {
      component: <Badge variant="info">Info</Badge>,
      title: "Info",
      description: "Info state"
    }
  ];

  // Creative Variants Data
  const creativeVariants = [
    {
      component: <Badge variant="glass">Glass</Badge>,
      title: "Glass",
      description: "Glassmorphism"
    },
    {
      component: <Badge variant="gradient">Gradient</Badge>,
      title: "Gradient",
      description: "Animated gradient"
    },
    {
      component: <Badge variant="glow">Glow</Badge>,
      title: "Glow",
      description: "Shadow effects"
    }
  ];

  // Size Variants Data
  const sizeVariants = [
    {
      component: <Badge variant="default" size="sm">Small</Badge>,
      label: "sm"
    },
    {
      component: <Badge variant="default" size="md">Medium</Badge>,
      label: "md"
    },
    {
      component: <Badge variant="default" size="lg">Large</Badge>,
      label: "lg"
    },
    {
      component: <Badge variant="default" size="xl">Extra Large</Badge>,
      label: "xl"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Badge System</h1>
        <p className="text-text-secondary">
          Status indicators and labels for Hunt Design System with semantic color variants.
        </p>
      </div>

      <div className="glassmorphism p-6 rounded-xl">
        <div className="flex items-center gap-2 mb-6">
          <Paintbrush className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Badge Variants</h3>
        </div>
        
        <div className="space-y-8">
        {/* Default Variants */}
        <ComponentShowcase
          title="Default Variants"
          items={defaultVariants}
          columns={4}
        />

        {/* Status Variants */}
        <ComponentShowcase
          title="Status Variants"
          items={statusVariants}
          columns={4}
        />

        {/* Creative Variants */}
        <ComponentShowcase
          title="Creative Variants"
          items={creativeVariants}
          columns={4}
        />

        {/* Size Variants */}
        <VariantGrid
          title="Size Variants"
          variants={sizeVariants}
          layout="flex"
        />

        {/* Code Example */}
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System badges"
          code={`import { Badge } from "@/design-system/components/foundations";

export function StatusIndicator() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="success" size="md">
        Active
      </Badge>
      
      <Badge variant="warning" size="md">
        Pending
      </Badge>
      
      <Badge variant="error" size="md">
        Inactive
      </Badge>
      
      <Badge variant="glass" size="lg">
        Premium
      </Badge>
    </div>
  );
}`}
          preview={
            <div className="flex flex-wrap gap-2">
              <Badge variant="success" size="md">Active</Badge>
              <Badge variant="warning" size="md">Pending</Badge>
              <Badge variant="error" size="md">Inactive</Badge>
              <Badge variant="glass" size="lg">Premium</Badge>
            </div>
          }
        />
        </div>
      </div>

      {/* Code Example in separate glassmorphism container */}
      <div className="glassmorphism p-6 rounded-xl">
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System badges"
          code={`import { Badge } from "@/design-system/components/foundations";

export function MyComponent() {
  return (
    <div className="space-x-2">
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="ghost">Draft</Badge>
    </div>
  );
}`}
          preview={
            <div className="space-x-2">
              <Badge variant="success">Active</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="ghost">Draft</Badge>
            </div>
          }
        />
      </div>
    </div>
  );
};