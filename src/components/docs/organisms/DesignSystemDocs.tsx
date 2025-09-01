"use client"

import React from 'react';
import { Card } from "@/design-system/components/foundations";
import { Type, Layout, Check, Zap } from "lucide-react";
import { colors } from "@/design-system/tokens/colors";
import { typography } from "@/design-system/tokens/typography";
import { spacing, borderRadius } from "@/design-system/tokens/spacing";

// Typography tokens for the demo - ordered from small to large
const typographyTokens = [
  { label: 'Body', fontSize: '1rem', lineHeight: '1.5', fontWeight: '400' },
  { label: 'Heading L', fontSize: '1.875rem', lineHeight: '1.3', fontWeight: '600' },
  { label: 'Heading XL', fontSize: '2.25rem', lineHeight: '1.2', fontWeight: '600' },
  { label: 'Display M', fontSize: '3rem', lineHeight: '1.15', fontWeight: '600' },
  { label: 'Display L', fontSize: '3.75rem', lineHeight: '1.1', fontWeight: '700' },
  { label: 'Display XL', fontSize: '4.5rem', lineHeight: '1.1', fontWeight: '700' }
];

const TypographyDemo = () => {
  const [currentIndex, setCurrentIndex] = React.useState(2);
  const currentToken = typographyTokens[currentIndex];

  return (
    <div className="relative glassmorphism rounded-2xl p-8 overflow-hidden">
      {/* Font Family Badge - Top Left */}
      <div className="absolute top-6 left-6 z-20">
        <span className="text-xs text-white font-mono bg-black/60 px-3 py-1.5 rounded-full border border-border-primary/20">
          Source Sans 3
        </span>
      </div>
      
      <div className="relative z-10">
        {/* Fixed height container for centered text */}
        <div className="h-48 flex items-center justify-center mb-6">
          <div 
            className="text-text-primary text-center transition-all duration-500 ease-out px-6"
            style={{ 
              fontSize: currentToken.fontSize, 
              lineHeight: currentToken.lineHeight,
              fontWeight: currentToken.fontWeight
            }}
          >
            {currentToken.label} — A quick brown fox jumps over the lazy dog
          </div>
        </div>
        
        <div className="text-xs text-text-secondary font-mono text-center mb-8">
          Hunt Design System • {currentToken.fontSize} • {currentToken.lineHeight} • {currentToken.fontWeight}
        </div>
        
        {/* Hunt Style Slider */}
        <div className="max-w-sm mx-auto">
          <div className="bg-surface-tertiary/30 backdrop-blur-sm rounded-xl p-6 border border-border-primary/10">
            <div className="flex items-center gap-4">
              {/* Small text icon */}
              <div className="text-text-secondary">
                <span className="text-xs font-bold">Aa</span>
              </div>
              
              <input
                type="range"
                min="0"
                max="5"
                step="1"
                value={currentIndex}
                onChange={(e) => setCurrentIndex(Number(e.target.value))}
                className="flex-1 h-2 bg-surface-primary rounded-full appearance-none cursor-pointer
                          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
                          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
                          [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:border-0
                          [&::-webkit-slider-thumb]:shadow-lg
                          [&::-webkit-slider-thumb]:hover:scale-110
                          [&::-webkit-slider-thumb]:transition-transform
                          [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full 
                          [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer 
                          [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-lg"
              />
              
              {/* Large text icon */}
              <div className="text-text-secondary">
                <span className="text-xl font-bold">Aa</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DesignSystemDocs: React.FC = () => {
  const [copiedColor, setCopiedColor] = React.useState<string | null>(null);

  // Helper function to copy color to clipboard
  const copyColorToClipboard = async (color: string, colorName: string) => {
    const hexColor = rgbToHex(color);
    try {
      await navigator.clipboard.writeText(hexColor);
      setCopiedColor(colorName);
      setTimeout(() => setCopiedColor(null), 2000);
    } catch (err) {
      console.error('Failed to copy color: ', err);
    }
  };

  // Helper function to convert RGB to HEX
  const rgbToHex = (rgb: string): string => {
    // If it's already a hex color, return it
    if (rgb.startsWith('#')) return rgb.toUpperCase();
    
    const match = rgb.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (!match) return rgb;
    
    const [, r, g, b] = match;
    return `#${[r, g, b].map(x => {
      const hex = parseInt(x, 10).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('')}`.toUpperCase();
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design Tokens</h1>
        <p className="text-text-secondary">
          Sistema de tokens de diseño unificado extraído de hunt-admin-panel y hunt-tickets-nextjs.
        </p>
      </div>

      <div className="space-y-8">
        {/* Primary Colors at Top */}
        <div className="glassmorphism p-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Primary Colors</h3>
            <div className="text-xs text-text-secondary font-mono">5 colors</div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="group hover:bg-surface-secondary/50 p-3 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(colors.neutral[0], 'hunt-primary')}>
              <div className="relative w-full h-12 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: colors.neutral[0] }}>
                {copiedColor === 'hunt-primary' ? (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-semibold">Copiado</span>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-mono">{rgbToHex(colors.neutral[0])}</span>
                  </div>
                )}
              </div>
              <div className="text-xs font-medium">Dark</div>
            </div>
            <div className="group hover:bg-surface-secondary/50 p-3 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(colors.neutral[900], 'default-font')}>
              <div className="relative w-full h-12 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: colors.neutral[900] }}>
                {copiedColor === 'default-font' ? (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-semibold">Copiado</span>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-black text-xs font-mono">{rgbToHex(colors.neutral[900])}</span>
                  </div>
                )}
              </div>
              <div className="text-xs font-medium">Light</div>
            </div>
            <div className="group hover:bg-surface-secondary/50 p-3 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(colors.neutral[500], 'subtle-color')}>
              <div className="relative w-full h-12 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: colors.neutral[500] }}>
                {copiedColor === 'subtle-color' ? (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-semibold">Copiado</span>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-mono">{rgbToHex(colors.neutral[500])}</span>
                  </div>
                )}
              </div>
              <div className="text-xs font-medium">Neutral</div>
            </div>
            <div className="group hover:bg-surface-secondary/50 p-3 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(colors.neutral[300], 'neutral-border')}>
              <div className="relative w-full h-12 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: colors.neutral[300] }}>
                {copiedColor === 'neutral-border' ? (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-semibold">Copiado</span>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-mono">{rgbToHex(colors.neutral[300])}</span>
                  </div>
                )}
              </div>
              <div className="text-xs font-medium">Gray</div>
            </div>
            <div className="group hover:bg-surface-secondary/50 p-3 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(colors.neutral[100], 'dark')}>
              <div className="relative w-full h-12 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: colors.neutral[100] }}>
                {copiedColor === 'dark' ? (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-semibold">Copiado</span>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-mono">{rgbToHex(colors.neutral[100])}</span>
                  </div>
                )}
              </div>
              <div className="text-xs font-medium">Medium</div>
            </div>
          </div>
        </div>

        {/* Color Palettes in One Card */}
        <div className="glassmorphism p-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Color Palettes</h3>
            <div className="text-xs text-text-secondary font-mono">Hunt Design System</div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Hunt Neutral Scale */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold">Neutral</h4>
                <div className="text-xs text-text-secondary font-mono">10</div>
              </div>
              <div className="space-y-0.5">
                {Object.entries(colors.neutral).filter(([key]) => key !== '0' && key !== '950').map(([key, value]) => (
                  <div key={key} className="group hover:bg-surface-secondary/50 p-2 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(value, `neutral-${key}`)}>
                    <div className="relative w-full h-10 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: value }}>
                      {copiedColor === `neutral-${key}` ? (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            <span className="text-white text-xs font-semibold">Copiado</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-mono">{rgbToHex(value)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Colors */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold">Success</h4>
                <div className="text-xs text-text-secondary font-mono">10</div>
              </div>
              <div className="space-y-0.5">
                {Object.entries(colors.success).map(([key, value]) => (
                  <div key={key} className="group hover:bg-surface-secondary/50 p-2 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(value, `success-${key}`)}>
                    <div className="relative w-full h-10 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: value }}>
                      {copiedColor === `success-${key}` ? (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            <span className="text-white text-xs font-semibold">Copiado</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-mono">{rgbToHex(value)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error Colors */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold">Error</h4>
                <div className="text-xs text-text-secondary font-mono">10</div>
              </div>
              <div className="space-y-0.5">
                {Object.entries(colors.error).map(([key, value]) => (
                  <div key={key} className="group hover:bg-surface-secondary/50 p-2 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(value, `error-${key}`)}>
                    <div className="relative w-full h-10 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: value }}>
                      {copiedColor === `error-${key}` ? (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            <span className="text-white text-xs font-semibold">Copiado</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-mono">{rgbToHex(value)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Warning Colors */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold">Warning</h4>
                <div className="text-xs text-text-secondary font-mono">10</div>
              </div>
              <div className="space-y-0.5">
                {Object.entries(colors.warning).map(([key, value]) => (
                  <div key={key} className="group hover:bg-surface-secondary/50 p-2 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(value, `warning-${key}`)}>
                    <div className="relative w-full h-10 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: value }}>
                      {copiedColor === `warning-${key}` ? (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            <span className="text-white text-xs font-semibold">Copiado</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-mono">{rgbToHex(value)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart Colors */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold">Notifications</h4>
                <div className="text-xs text-text-secondary font-mono">5</div>
              </div>
              <div className="space-y-0.5">
                {Object.entries(colors.chart).map(([key, value]) => (
                  <div key={key} className="group hover:bg-surface-secondary/50 p-2 rounded transition-colors cursor-pointer" onClick={() => copyColorToClipboard(value, `chart-${key}`)}>
                    <div className="relative w-full h-10 rounded border border-border-primary/20 mb-2 overflow-hidden" style={{ backgroundColor: value }}>
                      {copiedColor === `chart-${key}` ? (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <div className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            <span className="text-white text-xs font-semibold">Copiado</span>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white text-xs font-mono">{rgbToHex(value)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Typography Section */}
        <div className="glassmorphism p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Type className="w-5 h-5" />
            Typography System
          </h3>
          
          <div className="space-y-6">
            {/* Interactive Typography Demo */}
            <TypographyDemo />
          </div>
        </div>

        {/* Spacing Section */}
        <div className="glassmorphism p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Layout className="w-5 h-5" />
            Spacing System
          </h3>
          
          <div className="space-y-8">
            {/* Spacing Scale Visual - 2 Columns */}
            <div>
              <h4 className="font-medium mb-6">Spacing Scale</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(spacing.semantic).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-4 p-4 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20">
                    <div className="w-12 text-sm font-mono text-text-secondary">{key}</div>
                    <div className="flex items-center gap-3 flex-1">
                      <div 
                        className="bg-interactive-primary/20 border border-interactive-primary/40 rounded"
                        style={{ width: value, height: '12px' }}
                      ></div>
                      <span className="font-mono text-xs text-text-secondary">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Border Radius Visual */}
            <div>
              <h4 className="font-medium mb-6">Border Radius</h4>
              <div className="grid grid-cols-4 gap-4">
                {Object.entries(borderRadius).filter(([key]) => key !== 'sm' && typeof borderRadius[key as keyof typeof borderRadius] !== 'object').slice(0, 8).map(([key, value]) => {
                  return (
                    <div key={key} className="p-4 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center">
                      <div 
                        className="w-16 h-16 bg-interactive-primary/20 border border-interactive-primary/40 mx-auto mb-3"
                        style={{ borderRadius: value as string }}
                      ></div>
                      <div className="font-mono text-xs text-text-secondary mb-1">{key}</div>
                      <div className="font-mono text-xs text-text-tertiary">{value as string}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shadow System */}
            <div>
              <h4 className="font-medium mb-4">Sistema de Sombras</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-3 bg-surface-elevated rounded-lg shadow-glass border border-border-primary/20"></div>
                    <h5 className="font-semibold mb-1 text-interactive-primary">Glass Shadow</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">shadow-glass</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-3 bg-surface-elevated rounded-lg shadow-md"></div>
                    <h5 className="font-semibold mb-1 text-interactive-primary">Float Shadow</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">hover:shadow-lg</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-3 bg-surface-elevated rounded-xl" style={{ boxShadow: '0 4px 20px rgba(59, 130, 246, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)' }}></div>
                    <h5 className="font-semibold mb-1 text-interactive-primary">Wallet Shadow</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">wallet-shadow</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Layout Patterns */}
            <div>
              <h4 className="font-medium mb-4">Patrones de Layout</h4>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="space-y-3 mb-4">
                      <div className="h-3 bg-interactive-primary/30 rounded"></div>
                      <div className="h-3 bg-interactive-primary/30 rounded"></div>
                      <div className="h-3 bg-interactive-primary/30 rounded"></div>
                    </div>
                    <h5 className="font-semibold text-interactive-primary">Stack Layout</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">space-y-*</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      <div className="aspect-square bg-interactive-primary/30 rounded"></div>
                      <div className="aspect-square bg-interactive-primary/30 rounded"></div>
                      <div className="aspect-square bg-interactive-primary/30 rounded"></div>
                    </div>
                    <h5 className="font-semibold text-interactive-primary">Grid Layout</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">grid-cols-*</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="flex gap-2 mb-4">
                      <div className="flex-1 h-12 bg-interactive-primary/30 rounded"></div>
                      <div className="flex-1 h-12 bg-interactive-primary/30 rounded"></div>
                    </div>
                    <h5 className="font-semibold text-interactive-primary">Flex Layout</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">flex gap-*</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animation System */}
        <div className="glassmorphism p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Sistema de Animaciones Hunt
          </h3>
          
          <div className="space-y-8">
            {/* Animation Durations */}
            <div>
              <h4 className="font-medium mb-4">Duraciones</h4>
              <div className="grid grid-cols-3 gap-6">
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded-full animate-pulse" style={{ animationDuration: '100ms' }}></div>
                    <h5 className="font-semibold text-interactive-primary">Fast</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">100ms</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded-full animate-pulse" style={{ animationDuration: '200ms' }}></div>
                    <h5 className="font-semibold text-interactive-primary">Normal</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">200ms</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded-full animate-pulse" style={{ animationDuration: '300ms' }}></div>
                    <h5 className="font-semibold text-interactive-primary">Slow</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">300ms</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animation Effects */}
            <div>
              <h4 className="font-medium mb-4">Efectos de Animación</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded animate-bounce"></div>
                    <h5 className="font-semibold text-interactive-primary">Float</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">animate-bounce</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded animate-spin"></div>
                    <h5 className="font-semibold text-interactive-primary">Spin</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">animate-spin</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-chart-1 to-chart-3 rounded"></div>
                    <h5 className="font-semibold text-interactive-primary">Gradient</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">bg-gradient</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded animate-pulse"></div>
                    <h5 className="font-semibold text-interactive-primary">Pulse</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">animate-pulse</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Easing Functions */}
            <div>
              <h4 className="font-medium mb-4">Funciones de Easing</h4>
              <div className="grid grid-cols-3 gap-6">
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 ease-out transform hover:scale-x-150"></div>
                    <h5 className="font-semibold text-interactive-primary">Smooth</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">ease-out</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 ease-in-out transform hover:scale-x-150"></div>
                    <h5 className="font-semibold text-interactive-primary">Elastic</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">ease-in-out</div>
                  </div>
                </div>
                
                <div className="p-6 bg-surface-secondary/50 backdrop-blur-sm rounded-lg border border-border-primary/20 text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" 
                    style={{
                      backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                      backgroundSize: '20px 20px'
                    }}>
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 ease-linear transform hover:scale-x-150"></div>
                    <h5 className="font-semibold text-interactive-primary">Linear</h5>
                    <div className="text-xs font-mono text-text-tertiary mt-2">ease-linear</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};