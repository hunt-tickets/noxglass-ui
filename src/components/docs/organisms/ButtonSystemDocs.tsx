"use client"

import React from 'react';
import { Button } from "@/design-system/components/foundations";
import { ComponentShowcase, VariantGrid, CodeExample } from '../molecules';
import { MousePointer, Download, Upload, Star, Heart } from "lucide-react";

export const ButtonSystemDocs: React.FC = () => {
  // Core Variants Data
  const coreVariants = [
    {
      component: <Button variant="default" size="sm" className="w-full">Default</Button>,
      title: "Default",
      description: "Primary action"
    },
    {
      component: <Button variant="secondary" size="sm" className="w-full">Secondary</Button>,
      title: "Secondary", 
      description: "Glass morphism"
    },
    {
      component: <Button variant="outline" size="sm" className="w-full">Outline</Button>,
      title: "Outline",
      description: "Border focus"
    },
    {
      component: <Button variant="ghost" size="sm" className="w-full">Ghost</Button>,
      title: "Ghost",
      description: "Subtle hover"
    }
  ];

  // Creative Variants Data
  const creativeVariants = [
    {
      component: <Button variant="glass" size="sm" className="w-full">Glass</Button>,
      title: "Glass",
      description: "Glassmorphism"
    },
    {
      component: <Button variant="gradient" size="sm" className="w-full">Gradient</Button>,
      title: "Gradient",
      description: "Hunt gradient"
    },
    {
      component: <Button variant="glow" size="sm" className="w-full">Glow</Button>,
      title: "Glow",
      description: "Shadow effects"
    },
    {
      component: <Button variant="destructive" size="sm" className="w-full">Destructive</Button>,
      title: "Destructive",
      description: "Error actions"
    }
  ];

  // Size Variants Data
  const sizeVariants = [
    {
      component: <Button variant="default" size="sm">Small</Button>,
      label: "sm"
    },
    {
      component: <Button variant="default" size="md">Medium</Button>,
      label: "md"
    },
    {
      component: <Button variant="default" size="lg">Large</Button>,
      label: "lg"
    },
    {
      component: <Button variant="default" size="xl">Extra Large</Button>,
      label: "xl"
    },
    {
      component: <Button variant="default" size="icon" className="w-10 h-10"><Star className="w-4 h-4" /></Button>,
      label: "icon"
    }
  ];

  // Icon Examples Data  
  const iconExamples = [
    {
      component: <Button variant="default" leftIcon={<Download className="w-4 h-4" />}>Download</Button>,
      label: "Left Icon"
    },
    {
      component: <Button variant="outline" rightIcon={<Upload className="w-4 h-4" />}>Upload</Button>,
      label: "Right Icon"  
    },
    {
      component: <Button variant="glass" leftIcon={<Star className="w-4 h-4" />} rightIcon={<Heart className="w-4 h-4" />}>Both Icons</Button>,
      label: "Both Icons"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Button System</h1>
        <p className="text-text-secondary">
          Comprehensive button components for Hunt Design System with core and creative variants.
        </p>
      </div>

      <div className="glassmorphism p-6 rounded-xl">
        <div className="flex items-center gap-2 mb-6">
          <MousePointer className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Button Variants</h3>
        </div>
        
        <div className="space-y-10">
        {/* Core Variants */}
        <div>
          <ComponentShowcase
            title="Core Variants"
            items={coreVariants}
            columns={4}
            className="mb-2"
          />
        </div>

        {/* Creative Variants */}
        <div>
          <ComponentShowcase
            title="Creative Variants"
            items={creativeVariants}
            columns={4}
            className="mb-2"
          />
        </div>

        {/* Size Variants */}
        <div className="bg-surface-secondary/30 backdrop-blur-sm rounded-lg p-6 border border-border-primary/20">
          <VariantGrid
            title="Size Variants"
            variants={sizeVariants}
            layout="flex"
          />
        </div>

        {/* Icon Examples */}
        <div className="bg-surface-secondary/30 backdrop-blur-sm rounded-lg p-6 border border-border-primary/20">
          <VariantGrid
            title="With Icons"
            variants={iconExamples}
            layout="flex"
          />
        </div>

        </div>
      </div>

      {/* Code Example in separate glassmorphism container */}
      <div className="glassmorphism p-6 rounded-xl">
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System buttons"
          code={`import { Button } from "@/design-system/components/foundations";
import { Download } from "lucide-react";

export function MyComponent() {
  return (
    <div className="space-x-4">
      <Button variant="default" size="md">
        Primary Action
      </Button>
      
      <Button variant="outline" size="md">
        Secondary Action
      </Button>
      
      <Button 
        variant="glass" 
        size="md"
        leftIcon={<Download className="w-4 h-4" />}
      >
        Download File
      </Button>
    </div>
  );
}`}
          preview={
            <div className="space-x-4">
              <Button variant="default" size="md">Primary Action</Button>
              <Button variant="outline" size="md">Secondary Action</Button>
              <Button variant="glass" size="md" leftIcon={<Download className="w-4 h-4" />}>
                Download File
              </Button>
            </div>
          }
        />
      </div>
    </div>
  );
};