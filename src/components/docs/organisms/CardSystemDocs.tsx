"use client"

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/design-system/components/foundations";
import { Button } from "@/design-system/components/foundations";
import { CodeExample } from '../molecules';
import { Layout, Star, Heart } from "lucide-react";

export const CardSystemDocs: React.FC = () => {
  // Card Variants Data
  const cardVariants = [
    {
      component: (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Default Card</CardTitle>
            <CardDescription>Standard card with clean design</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary">
              This is the default card style with subtle borders and clean typography.
            </p>
          </CardContent>
        </Card>
      ),
      title: "Default",
      description: "Standard card style"
    },
    {
      component: (
        <Card variant="glass" className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Glass Card</CardTitle>
            <CardDescription>Glassmorphism effect</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary">
              Glass morphism card with backdrop blur and translucent background.
            </p>
          </CardContent>
        </Card>
      ),
      title: "Glass",
      description: "Glassmorphism style"
    },
    {
      component: (
        <Card variant="elevated" className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Elevated Card</CardTitle>
            <CardDescription>Enhanced shadow depth</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary">
              Elevated card with enhanced shadows for premium content.
            </p>
          </CardContent>
        </Card>
      ),
      title: "Elevated",
      description: "Enhanced shadows"
    },
    {
      component: (
        <Card variant="interactive" className="w-full max-w-sm cursor-pointer">
          <CardHeader>
            <CardTitle>Interactive Card</CardTitle>
            <CardDescription>Hover and focus effects</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-text-secondary">
              Interactive card with hover animations and focus states.
            </p>
          </CardContent>
        </Card>
      ),
      title: "Interactive",
      description: "Hover animations"
    }
  ];

  // Complex Card Examples
  const complexExamples = [
    {
      component: (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-4 h-4 text-chart-2" />
              Premium Event
            </CardTitle>
            <CardDescription>Limited time offer</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-text-secondary">
              Experience the ultimate music festival with world-class artists.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-text-primary">$299</span>
              <Button variant="gradient" size="sm">
                Get Tickets
              </Button>
            </div>
          </CardContent>
        </Card>
      ),
      title: "Event Card",
      description: "Complete event display"
    },
    {
      component: (
        <Card variant="glass" className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-status-error" />
              User Profile
            </CardTitle>
            <CardDescription>Member since 2023</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-chart-1 to-chart-3"></div>
              <div>
                <div className="font-medium text-text-primary">John Doe</div>
                <div className="text-sm text-text-secondary">Event Organizer</div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full">
              View Profile
            </Button>
          </CardContent>
        </Card>
      ),
      title: "Profile Card",
      description: "User information display"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Card System</h1>
        <p className="text-text-secondary">
          Container components for Hunt Design System with flexible layouts and glassmorphism variants.
        </p>
      </div>

      <div className="glassmorphism p-6 rounded-xl">
        <div className="flex items-center gap-2 mb-6">
          <Layout className="w-5 h-5" />
          <h3 className="text-lg font-semibold">Card Variants</h3>
        </div>
        
        <div className="space-y-8">
        {/* Card Variants */}
        <div>
          <h4 className="font-medium mb-4">Card Variants</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cardVariants.map((variant, index) => (
              <div key={index} className="space-y-2">
                {variant.component}
                <div className="text-center pt-2">
                  <div className="text-sm font-medium text-text-primary">{variant.title}</div>
                  <div className="text-xs text-text-tertiary">{variant.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Complex Examples */}
        <div>
          <h4 className="font-medium mb-4">Complex Examples</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {complexExamples.map((example, index) => (
              <div key={index} className="space-y-2">
                {example.component}
                <div className="text-center pt-2">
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
          description="How to implement Hunt Design System cards"
          code={`import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent 
} from "@/design-system/components/foundations";
import { Button } from "@/design-system/components/foundations";
import { Star } from "lucide-react";

export function EventCard() {
  return (
    <Card variant="interactive" className="max-w-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-4 h-4 text-chart-2" />
          Premium Event
        </CardTitle>
        <CardDescription>
          Limited time offer
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-text-secondary">
          Experience the ultimate music festival.
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">$299</span>
          <Button variant="gradient" size="sm">
            Get Tickets
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}`}
          preview={
            <Card variant="interactive" className="max-w-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-chart-2" />
                  Premium Event
                </CardTitle>
                <CardDescription>Limited time offer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-text-secondary">
                  Experience the ultimate music festival with world-class artists.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-text-primary">$299</span>
                  <Button variant="gradient" size="sm">Get Tickets</Button>
                </div>
              </CardContent>
            </Card>
          }
        />
        </div>
      </div>

      {/* Code Example in separate glassmorphism container */}
      <div className="glassmorphism p-6 rounded-xl">
        <CodeExample
          title="Usage Example"
          description="How to implement Hunt Design System cards"
          code={`import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/design-system/components/foundations";
import { Button } from "@/design-system/components/foundations";
import { Star } from "lucide-react";

export function MyComponent() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Product Card</CardTitle>
        <CardDescription>Premium Hunt Design Component</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-text-secondary">
          Beautiful glassmorphism card with modern styling and interactive elements.
        </p>
        <Button variant="default" className="w-full">
          <Star className="w-4 h-4 mr-2" />
          Add to Favorites
        </Button>
      </CardContent>
    </Card>
  );
}`}
          preview={
            <Card className="max-w-sm mx-auto">
              <CardHeader>
                <CardTitle>Product Card</CardTitle>
                <CardDescription>Premium Hunt Design Component</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-text-secondary">
                  Beautiful glassmorphism card with modern styling and interactive elements.
                </p>
                <Button variant="default" className="w-full">
                  <Star className="w-4 h-4 mr-2" />
                  Add to Favorites
                </Button>
              </CardContent>
            </Card>
          }
        />
      </div>
    </div>
  );
};