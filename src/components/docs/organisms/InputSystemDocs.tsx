"use client"

import React from 'react';
import { Input, Textarea } from "@/design-system/components/foundations";
import { CodeExample } from '../molecules';
import { Card } from "@/design-system/components/foundations";
import { Type, Search, Mail } from "lucide-react";

export const InputSystemDocs: React.FC = () => {
  // Input Variants Data
  const inputVariants = [
    {
      component: <Input placeholder="Default input" className="w-full" />,
      title: "Default",
      description: "Standard input"
    },
    {
      component: <Input variant="glass" placeholder="Glass input" className="w-full" />,
      title: "Glass",
      description: "Glassmorphism style"
    },
    {
      component: <Input variant="error" placeholder="Error input" error="Field is required" className="w-full" />,
      title: "Error",
      description: "Validation error"
    }
  ];

  // Input with Icons Data
  const iconInputVariants = [
    {
      component: (
        <Input 
          placeholder="Search..." 
          leftIcon={<Search className="w-4 h-4" />}
          className="w-full"
        />
      ),
      title: "Left Icon",
      description: "Icon on left side"
    },
    {
      component: (
        <Input 
          placeholder="email@hunt.com"
          rightIcon={<Mail className="w-4 h-4" />}
          className="w-full"
        />
      ),
      title: "Right Icon", 
      description: "Icon on right side"
    }
  ];

  // Form Examples
  const formExamples = [
    {
      component: (
        <div className="space-y-2 w-full">
          <Input 
            label="Email Address"
            placeholder="john@hunttickets.com"
            helperText="We'll never share your email"
            className="w-full"
          />
        </div>
      ),
      title: "With Label",
      description: "Labeled input field"
    },
    {
      component: (
        <div className="space-y-2 w-full">
          <Textarea 
            label="Message"
            placeholder="Enter your message..."
            className="w-full min-h-[80px]"
          />
        </div>
      ),
      title: "Textarea",
      description: "Multi-line input"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Input System</h1>
        <p className="text-text-secondary">
          Form input components for Hunt Design System with validation states and creative variants.
        </p>
      </div>

      <div className="glassmorphism p-6 rounded-xl">
        <div className="flex items-center gap-2 mb-6">
          <Type className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Input Variants</h3>
        </div>
        
        <div className="space-y-8">
        {/* Input Variants */}
        <div>
          <h4 className="font-medium mb-4">Input Variants</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inputVariants.map((variant, index) => (
              <div key={index} className="space-y-2">
                {variant.component}
                <div className="text-center">
                  <div className="text-sm font-medium text-text-primary">{variant.title}</div>
                  <div className="text-xs text-text-tertiary">{variant.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input with Icons */}
        <div>
          <h4 className="font-medium mb-4">With Icons</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {iconInputVariants.map((variant, index) => (
              <div key={index} className="space-y-2">
                {variant.component}
                <div className="text-center">
                  <div className="text-sm font-medium text-text-primary">{variant.title}</div>
                  <div className="text-xs text-text-tertiary">{variant.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Examples */}
        <div>
          <h4 className="font-medium mb-4">Form Examples</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {formExamples.map((example, index) => (
              <div key={index} className="space-y-2">
                {example.component}
                <div className="text-center">
                  <div className="text-sm font-medium text-text-primary">{example.title}</div>
                  <div className="text-xs text-text-tertiary">{example.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code Example */}
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System inputs"
          code={`import { Input, Textarea } from "@/design-system/components/foundations";
import { Search, Mail } from "lucide-react";

export function ContactForm() {
  return (
    <form className="space-y-4">
      <Input
        label="Email Address"
        placeholder="john@hunttickets.com"
        leftIcon={<Mail className="w-4 h-4" />}
        helperText="We'll never share your email"
      />
      
      <Input
        label="Search"
        placeholder="Search events..."
        leftIcon={<Search className="w-4 h-4" />}
        variant="glass"
      />
      
      <Textarea
        label="Message"
        placeholder="Tell us about your event..."
        className="min-h-[100px]"
      />
    </form>
  );
}`}
          preview={
            <div className="space-y-4 w-full max-w-md">
              <Input
                label="Email Address"
                placeholder="john@hunttickets.com"
                leftIcon={<Mail className="w-4 h-4" />}
                helperText="We'll never share your email"
              />
              <Input
                label="Search"
                placeholder="Search events..."
                leftIcon={<Search className="w-4 h-4" />}
                variant="glass"
              />
              <Textarea
                label="Message"
                placeholder="Tell us about your event..."
                className="min-h-[80px]"
              />
            </div>
          }
        />
        </div>
      </div>

      {/* Code Example in separate glassmorphism container */}
      <div className="glassmorphism p-6 rounded-xl">
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System inputs"
          code={`import { Input, Textarea } from "@/design-system/components/foundations";
import { Search, Mail } from "lucide-react";

export function MyComponent() {
  return (
    <div className="space-y-4">
      <Input 
        placeholder="Search..." 
        leftIcon={<Search className="w-4 h-4" />}
      />
      <Input 
        variant="glass" 
        placeholder="Email address" 
        rightIcon={<Mail className="w-4 h-4" />}
      />
      <Textarea 
        placeholder="Your message"
        rows={4}
      />
    </div>
  );
}`}
          preview={
            <div className="space-y-4">
              <Input 
                placeholder="Search..." 
                leftIcon={<Search className="w-4 h-4" />}
              />
              <Input 
                variant="glass" 
                placeholder="Email address" 
                rightIcon={<Mail className="w-4 h-4" />}
              />
              <Textarea 
                placeholder="Your message"
                rows={4}
              />
            </div>
          }
        />
      </div>
    </div>
  );
};