"use client"

import React from "react";
// Import Hunt Design System components
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/design-system/components/foundations";
import { Button } from "@/design-system/components/foundations";  
import { Input, Textarea, Badge } from "@/design-system/components/foundations";
import { 
  Type, 
  Move, 
  Download, 
  Upload,
  Eye,
  Paintbrush,
  MousePointer,
  Layout,
  ToggleLeft,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Bell,
  Table,
  Image as ImageIcon,
  Loader,
  Shield,
  Zap,
  Star,
  Heart,
  Share,
  MessageSquare,
  Check
} from "lucide-react";

// Import creative components
import { SpotlightCard } from "@/components/creative/spotlight-card";
import { MetalButton } from "@/components/creative/metal-button";
import { LiquidGlassButton } from "@/components/creative/liquid-glass-button";
import { 
  RainbowButton, 
  DiscreteRainbowButton, 
  PulsingRainbowButton 
} from "@/components/creative/rainbow-button";
import { 
  BorderBeam, 
  CircularBorderBeam, 
  RainbowBorderBeam, 
  PulsingBorderBeam 
} from "@/components/creative/border-beam";
import { GridMotion } from "@/components/creative/grid-motion";
import { AppleWalletPreview } from "@/components/creative/apple-wallet-preview";
import { LoadingSpinner } from "@/components/creative/loading-spinner";
import { 
  AnimatedBlueBackground, 
  RaycastRedBlueBackground, 
  GlassMorphismOverlay 
} from "@/components/creative/animated-backgrounds";

// Import design tokens
import { colors } from "@/design-system/tokens/colors";
import { typography } from "@/design-system/tokens/typography";
import { spacing, borderRadius } from "@/design-system/tokens/spacing";

interface DocsTabProps {
  activeSection?: string;
}

// Typography Demo Component with Discrete Steps
function TypographyDemo() {
  // Hunt Typography tokens ordered by size
  const typographyTokens = [
    { key: 'caption', label: 'Caption', ...typography.fontSize.caption },
    { key: 'body', label: 'Body', ...typography.fontSize.body },
    { key: 'heading-3', label: 'Heading 3', ...typography.fontSize['heading-3'] },
    { key: 'heading-2', label: 'Heading 2', ...typography.fontSize['heading-2'] },
    { key: 'heading-1', label: 'Heading 1', ...typography.fontSize['heading-1'] },
    { key: '4xl', label: 'Display Large', ...typography.fontSize['4xl'] },
  ];
  
  const [currentIndex, setCurrentIndex] = React.useState(5); // Start with Display Large
  const currentToken = typographyTokens[currentIndex];
  
  return (
    <div className="bg-surface-secondary rounded-lg p-8 border border-border-primary/20 relative overflow-hidden">
      {/* Dots pattern background */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* Current Token Display - Top Right */}
      <div className="absolute top-6 right-6 z-20">
        <span className="text-xs text-white font-mono bg-black/60 px-3 py-1.5 rounded-full border border-border-primary/20">
          {currentToken.key}
        </span>
      </div>
      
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
}

export function DocsTab({ activeSection = 'overview' }: DocsTabProps) {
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


  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">NoxGlass UI</h1>
              <p className="text-text-secondary">
                Sistema de componentes centralizados para el ecosistema Hunt Tickets.
              </p>
            </div>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Hunt Design System</h2>
              <div className="prose prose-slate max-w-none">
                <p>Sistema de diseño unificado que consolida todos los componentes y tokens de diseño del ecosistema Hunt Tickets.</p>
                
                <h3>🎯 Design System Completo</h3>
                <ul>
                  <li><strong>Design Tokens Unificados</strong>: Colores, tipografía, espaciado y animaciones consistentes</li>
                  <li><strong>Componentes Base</strong>: Button, Card, Input con múltiples variantes</li>
                  <li><strong>Componentes Creativos</strong>: Efectos avanzados y animaciones</li>
                  <li><strong>Sistema de Temas</strong>: Dark mode nativo con transiciones suaves</li>
                </ul>

                <h3>🔧 Tecnologías</h3>
                <ul>
                  <li>Next.js 15 con App Router y Turbopack</li>
                  <li>TypeScript estricto con tipado completo</li>
                  <li>Tailwind CSS 4 con tokens personalizados</li>
                  <li>Radix UI para accesibilidad</li>
                  <li>Framer Motion + GSAP para animaciones</li>
                  <li>Class Variance Authority para variantes</li>
                </ul>

                <h3>📊 Estado Actual</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <h4 className="font-semibold text-status-success mb-2">✅ Design System (100%)</h4>
                    <ul className="text-sm space-y-0.5">
                      <li>Design Tokens</li>
                      <li>Color System</li>
                      <li>Typography Scale</li>
                      <li>Animation System</li>
                      <li>Component Architecture</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <h4 className="font-semibold text-status-success mb-2">✅ Components (9)</h4>
                    <ul className="text-sm space-y-0.5">
                      <li>Button (8 variants)</li>
                      <li>Card (8 variants)</li>
                      <li>Input + Textarea</li>
                      <li>SpotlightCard</li>
                      <li>MetalButton</li>
                      <li>LiquidGlassButton</li>
                      <li>RainbowButton (3 variantes)</li>
                      <li>BorderBeam (4 variantes)</li>
                      <li>GridMotion</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <h4 className="font-semibold text-status-info mb-2">🔄 Next Steps</h4>
                    <ul className="text-sm space-y-0.5">
                      <li>Migration from hunt-admin-panel</li>
                      <li>Advanced form components</li>
                      <li>Navigation components</li>
                      <li>Data visualization</li>
                      <li>Modal system</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'design-tokens':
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
              <Card className="p-6">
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
              </Card>

              {/* Color Palettes in One Card */}
              <Card className="p-6">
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
                      <div className="text-xs text-text-secondary font-mono">10</div>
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
              </Card>

            </div>

            {/* Typography Section */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Type className="w-5 h-5" />
                Typography System
              </h3>
              
              <div className="space-y-6">
                {/* Interactive Typography Demo */}
                <TypographyDemo />
              </div>
            </Card>

            {/* Spacing Section */}
            <Card className="p-6">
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
                      <div key={key} className="flex items-center gap-4 p-4 bg-surface-secondary rounded-lg border border-border-primary/20">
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
                        <div key={key} className="p-4 bg-surface-secondary rounded-lg text-center border border-border-primary/20">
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
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
            </Card>

            {/* Animation System */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Sistema de Animaciones Hunt
              </h3>
              
              <div className="space-y-8">
                {/* Animation Durations */}
                <div>
                  <h4 className="font-medium mb-4">Duraciones</h4>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded animate-float"></div>
                        <h5 className="font-semibold text-interactive-primary">Float</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">animate-float</div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 mx-auto mb-3 bg-interactive-primary/30 rounded animate-spin-slow"></div>
                        <h5 className="font-semibold text-interactive-primary">Spin</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">animate-spin-slow</div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-chart-1 to-chart-3 rounded animate-gradient-shift"></div>
                        <h5 className="font-semibold text-interactive-primary">Gradient</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">animate-gradient-shift</div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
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
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 ease-out transform hover:scale-x-150"></div>
                        <h5 className="font-semibold text-interactive-primary">Smooth</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">ease-smooth</div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 transform hover:scale-x-150" style={{ transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' }}></div>
                        <h5 className="font-semibold text-interactive-primary">Bounce</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">ease-bounce</div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20" 
                        style={{
                          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                          backgroundSize: '20px 20px'
                        }}>
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/30 rounded transition-all duration-1000 transform hover:scale-x-150" style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}></div>
                        <h5 className="font-semibold text-interactive-primary">Spring</h5>
                        <div className="text-xs font-mono text-text-tertiary mt-2">ease-spring</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        );

      case 'inputs':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Inputs</h1>
              <p className="text-text-secondary">
                Sistema completo de inputs con validación, estados y múltiples variantes.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Variantes de Input</h3>
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h4 className="font-medium mb-3">Input Básico</h4>
                    <Input placeholder="Input básico del design system..." />
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Con Label y Validación</h4>
                    <Input 
                      label="Email"
                      placeholder="correo@ejemplo.com"
                      required
                      helperText="Ingresa un email válido"
                    />
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Estados de Validación</h4>
                    <div className="space-y-0.5">
                      <Input 
                        label="Campo con Error"
                        error="Este campo es requerido"
                        placeholder="Campo con error..."
                      />
                      <Input 
                        label="Campo Exitoso"
                        success="Email válido"
                        placeholder="Campo exitoso..."
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Variantes de Estilo</h4>
                    <div className="space-y-0.5">
                      <Input variant="glass" placeholder="Glass variant..." />
                      <Input variant="outline" placeholder="Outline variant..." />
                      <Input variant="ghost" placeholder="Ghost variant..." />
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Tamaños</h4>
                    <div className="space-y-0.5">
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Small (sm)</label>
                        <Input className="h-8 px-3 py-1 text-xs" placeholder="Small input..." />
                      </div>
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Medium (md) - Default</label>
                        <Input placeholder="Medium input (default)..." />
                      </div>
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Large (lg)</label>
                        <Input className="h-12 px-4 py-3 text-base" placeholder="Large input..." />
                      </div>
                      <div>
                        <label className="text-xs text-text-secondary mb-1 block">Extra Large (xl)</label>
                        <Input className="h-14 px-6 py-4 text-lg" placeholder="Extra large input..." />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Con Iconos</h4>
                    <div className="space-y-0.5">
                      <Input 
                        leftIcon={<Type className="w-4 h-4" />}
                        placeholder="Input con icono izquierdo..."
                      />
                      <Input 
                        rightIcon={<Eye className="w-4 h-4" />}
                        placeholder="Input con icono derecho..."
                      />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Textarea</h3>
                <div className="space-y-6 max-w-2xl">
                  <div>
                    <h4 className="font-medium mb-3">Textarea Básico</h4>
                    <Textarea 
                      placeholder="Escribe tu mensaje aquí..."
                      className="min-h-[100px]"
                    />
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Con Label y Helper Text</h4>
                    <Textarea 
                      label="Descripción"
                      placeholder="Describe tu experiencia..."
                      helperText="Máximo 500 caracteres"
                      className="min-h-[120px]"
                    />
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Variantes de Textarea</h4>
                    <div className="space-y-0.5">
                      <Textarea 
                        variant="glass" 
                        placeholder="Textarea con glass effect..."
                        className="min-h-[80px]"
                      />
                      <Textarea 
                        variant="error" 
                        placeholder="Textarea con error..."
                        error="Campo requerido"
                        className="min-h-[80px]"
                      />
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Código de Ejemplo</h3>
                <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <div className="text-text-secondary mb-2">{`// Importar desde el Design System`}</div>
                  <div className="text-syntax-import">import</div> {`{ Input } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/design-system&apos;</div>;
                  <br /><br />
                  <div className="text-text-secondary mb-2">{`// Input con validación`}</div>
                  <div className="text-syntax-tag">&lt;Input</div> 
                  <br />  <div className="text-syntax-attr">label</div>=<div className="text-syntax-string">&quot;Email&quot;</div>
                  <br />  <div className="text-syntax-attr">required</div>
                  <br />  <div className="text-syntax-attr">error</div>=<div className="text-syntax-string">&quot;Email inválido&quot;</div>
                  <br />  <div className="text-syntax-attr">leftIcon</div>={`{<Mail />}`}
                  <br />  <div className="text-syntax-attr">placeholder</div>=<div className="text-syntax-string">&quot;tu@email.com&quot;</div>
                  <br /><div className="text-syntax-tag">/&gt;</div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'buttons':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Buttons</h1>
              <p className="text-text-secondary">
                Sistema completo de botones con múltiples variantes, tamaños y efectos.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Variantes Principales</h3>
                <div className="flex flex-wrap gap-4 mb-4">
                  <Button variant="default">Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                  <Button variant="destructive">Destructive</Button>
                </div>
                
                <h4 className="font-medium mb-3">Variantes Creativas</h4>
                <div className="flex flex-wrap gap-4">
                  <Button variant="glass">Glass</Button>
                  <Button variant="gradient">Gradient</Button>
                  <Button variant="glow">Glow</Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Tamaños</h3>
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                  <Button size="xl">Extra Large</Button>
                </div>
                
                <h4 className="font-medium mb-3">Botones de Icono</h4>
                <div className="flex flex-wrap items-center gap-4">
                  <Button size="icon-sm" variant="outline">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="secondary">
                    <Star className="w-4 h-4" />
                  </Button>
                  <Button size="icon-lg" variant="default">
                    <Share className="w-5 h-5" />
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Efectos Interactivos</h3>
                <div className="flex flex-wrap gap-4 mb-4">
                  <Button effect="float">Float Effect</Button>
                  <Button effect="glow" variant="secondary">Glow Effect</Button>
                  <Button effect="pulse" variant="outline">Pulse Effect</Button>
                  <Button effect="bounce" variant="ghost">Bounce Effect</Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Estados y Iconos</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">Con Iconos</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button leftIcon={<Download className="w-4 h-4" />}>
                        Download
                      </Button>
                      <Button rightIcon={<Upload className="w-4 h-4" />} variant="secondary">
                        Upload
                      </Button>
                      <Button 
                        leftIcon={<MessageSquare className="w-4 h-4" />}
                        rightIcon={<Share className="w-4 h-4" />}
                        variant="outline"
                      >
                        Share Message
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Loading State</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button loading>Loading...</Button>
                      <Button loading variant="secondary">Processing</Button>
                      <Button disabled>Disabled</Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Código de Ejemplo</h3>
                <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm">
                  <div className="text-text-secondary mb-2">{`// Importar desde el Design System`}</div>
                  <div className="text-syntax-import">import</div> {`{ Button } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/design-system&apos;</div>;
                  <br /><br />
                  <div className="text-text-secondary mb-2">{`// Uso básico`}</div>
                  <div className="text-syntax-tag">&lt;Button</div> <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;default&quot;</div><div className="text-syntax-tag">&gt;</div>
                  <br />  Click me
                  <br /><div className="text-syntax-tag">&lt;/Button&gt;</div>
                  <br /><br />
                  <div className="text-text-secondary mb-2">{`// Con efectos e iconos`}</div>
                  <div className="text-syntax-tag">&lt;Button</div> 
                  <br />  <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div>
                  <br />  <div className="text-syntax-attr">effect</div>=<div className="text-syntax-string">&quot;float&quot;</div>
                  <br />  <div className="text-syntax-attr">leftIcon</div>={`{<Star />}`}
                  <br /><div className="text-syntax-tag">&gt;</div>
                  <br />  Glass Button
                  <br /><div className="text-syntax-tag">&lt;/Button&gt;</div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'cards':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Cards</h1>
              <p className="text-text-secondary">
                Sistema completo de tarjetas con múltiples variantes y efectos.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Variantes de Card</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Default</h4>
                    <Card variant="default" className="p-4">
                      <h5 className="font-semibold mb-2">Card Default</h5>
                      <p className="text-text-secondary text-sm">Tarjeta básica del sistema.</p>
                    </Card>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Glass</h4>
                    <Card variant="glass" className="p-4">
                      <h5 className="font-semibold mb-2">Card Glass</h5>
                      <p className="text-text-secondary text-sm">Con efecto glassmorphism.</p>
                    </Card>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Elevated</h4>
                    <Card variant="elevated" className="p-4">
                      <h5 className="font-semibold mb-2">Card Elevated</h5>
                      <p className="text-text-secondary text-sm">Con sombra elevada.</p>
                    </Card>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Interactive</h4>
                    <Card variant="interactive" className="p-4 cursor-pointer">
                      <h5 className="font-semibold mb-2">Card Interactive</h5>
                      <p className="text-text-secondary text-sm">Hover para efectos.</p>
                    </Card>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Gradient</h4>
                    <Card variant="gradient" className="p-4">
                      <h5 className="font-semibold mb-2">Card Gradient</h5>
                      <p className="text-text-secondary text-sm">Con fondo degradado.</p>
                    </Card>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">Outline</h4>
                    <Card variant="outline" className="p-4">
                      <h5 className="font-semibold mb-2">Card Outline</h5>
                      <p className="text-text-secondary text-sm">Solo con borde.</p>
                    </Card>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Tamaños y Padding</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Size Variants</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <Card size="sm" className="text-center">
                        <h5 className="font-medium">Small</h5>
                        <p className="text-xs text-text-secondary">Compacto</p>
                      </Card>
                      <Card size="md" className="text-center">
                        <h5 className="font-medium">Medium</h5>
                        <p className="text-xs text-text-secondary">Default</p>
                      </Card>
                      <Card size="lg" className="text-center">
                        <h5 className="font-medium">Large</h5>
                        <p className="text-xs text-text-secondary">Espacioso</p>
                      </Card>
                      <Card size="xl" className="text-center">
                        <h5 className="font-medium">Extra Large</h5>
                        <p className="text-xs text-text-secondary">Muy espacioso</p>
                      </Card>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Efectos Interactivos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card variant="interactive" className="p-4">
                    <h5 className="font-semibold mb-2">Interactive Card</h5>
                    <p className="text-text-secondary text-sm">Hover para efectos interactivos.</p>
                  </Card>
                  
                  <Card variant="glow" className="p-4">
                    <h5 className="font-semibold mb-2">Glow Card</h5>
                    <p className="text-text-secondary text-sm">Card con efecto de brillo.</p>
                  </Card>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Código de Ejemplo</h3>
                <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
                  <div className="text-text-secondary mb-2">{`// Importar desde el Design System`}</div>
                  <div className="text-syntax-import">import</div> {`{ Card } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/design-system&apos;</div>;
                  <br /><br />
                  <div className="text-text-secondary mb-2">{`// Card interactiva`}</div>
                  <div className="text-syntax-tag">&lt;Card</div> 
                  <br />  <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div>
                  <br />  <div className="text-syntax-attr">size</div>=<div className="text-syntax-string">&quot;lg&quot;</div>
                  <br /><div className="text-syntax-tag">&gt;</div>
                  <br />  Contenido de la tarjeta
                  <br /><div className="text-syntax-tag">&lt;/Card&gt;</div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'creative-components':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Creative Components</h1>
              <p className="text-text-secondary">
                Componentes creativos con efectos avanzados, animaciones y interactividad del ecosistema Hunt.
              </p>
            </div>

            {/* SpotlightCard */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5" />
                SpotlightCard
              </h3>
              <p className="text-text-secondary mb-4">
                Tarjeta interactiva con efecto de spotlight que sigue el cursor del mouse.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-6">
                <SpotlightCard glowColor="blue" size="md">
                  <div className="text-center text-white">
                    <h4 className="text-lg font-semibold mb-2">Blue Glow</h4>
                    <p className="text-sm opacity-80">Hover me!</p>
                  </div>
                </SpotlightCard>
                <SpotlightCard glowColor="purple" size="md">
                  <div className="text-center text-white">
                    <h4 className="text-lg font-semibold mb-2">Purple Glow</h4>
                    <p className="text-sm opacity-80">Try it out!</p>
                  </div>
                </SpotlightCard>
                <SpotlightCard glowColor="green" size="md">
                  <div className="text-center text-white">
                    <h4 className="text-lg font-semibold mb-2">Green Glow</h4>
                    <p className="text-sm opacity-80">Interactive!</p>
                  </div>
                </SpotlightCard>
              </div>
            </Card>

            {/* MetalButton */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                MetalButton
              </h3>
              <p className="text-text-secondary mb-4">
                Botón con estilo metálico skeuomórfico con sombras realistas y animaciones de presión.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <MetalButton variant="default">Default</MetalButton>
                <MetalButton variant="primary">Primary</MetalButton>
                <MetalButton variant="success">Success</MetalButton>
                <MetalButton variant="error">Error</MetalButton>
                <MetalButton variant="gold">Gold</MetalButton>
                <MetalButton variant="bronze">Bronze</MetalButton>
              </div>
            </Card>

            {/* RainbowButton */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Paintbrush className="w-5 h-5" />
                RainbowButton
              </h3>
              <p className="text-text-secondary mb-4">
                Botones con gradientes arcoiris animados y efectos de brillo.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <RainbowButton>Rainbow Button</RainbowButton>
                <DiscreteRainbowButton>Discrete Rainbow</DiscreteRainbowButton>
                <PulsingRainbowButton>Pulsing Rainbow</PulsingRainbowButton>
              </div>
            </Card>

            {/* LiquidGlassButton */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Move className="w-5 h-5" />
                LiquidGlassButton
              </h3>
              <p className="text-text-secondary mb-4">
                Botón con efectos de vidrio líquido usando filtros SVG avanzados.
              </p>
              <div className="flex flex-wrap gap-4 mb-6">
                <LiquidGlassButton>Liquid Glass</LiquidGlassButton>
                <LiquidGlassButton size="lg">Large Glass</LiquidGlassButton>
                <LiquidGlassButton size="xl">XL Glass</LiquidGlassButton>
              </div>
            </Card>

            {/* BorderBeam */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Layout className="w-5 h-5" />
                BorderBeam
              </h3>
              <p className="text-text-secondary mb-4">
                Efectos de borde animados con diferentes patrones y colores.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="relative p-6 bg-surface-secondary rounded-lg">
                  <BorderBeam />
                  <h4 className="font-semibold mb-2">Border Beam</h4>
                  <p className="text-sm text-text-secondary">Efecto de haz animado</p>
                </div>
                <div className="relative p-6 bg-surface-secondary rounded-full">
                  <CircularBorderBeam />
                  <div className="text-center">
                    <h4 className="font-semibold mb-2">Circular Beam</h4>
                    <p className="text-sm text-text-secondary">Efecto circular</p>
                  </div>
                </div>
                <div className="relative p-6 bg-surface-secondary rounded-lg">
                  <RainbowBorderBeam />
                  <h4 className="font-semibold mb-2">Rainbow Beam</h4>
                  <p className="text-sm text-text-secondary">Efecto arcoiris</p>
                </div>
                <div className="relative p-6 bg-surface-secondary rounded-lg">
                  <PulsingBorderBeam />
                  <h4 className="font-semibold mb-2">Pulsing Beam</h4>
                  <p className="text-sm text-text-secondary">Efecto pulsante</p>
                </div>
              </div>
            </Card>

            {/* GridMotion */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MousePointer className="w-5 h-5" />
                GridMotion
              </h3>
              <p className="text-text-secondary mb-4">
                Grid interactivo con efectos parallax que sigue el movimiento del mouse usando GSAP.
              </p>
              <div className="text-sm text-text-secondary mb-4">
                <strong>Nota:</strong> Este componente requiere pantalla completa para la mejor experiencia. 
                Aquí se muestra una versión compacta de demostración.
              </div>
              <div className="h-64 bg-black rounded-lg overflow-hidden relative">
                <GridMotion 
                  rows={2} 
                  cols={4} 
                  motionIntensity={100}
                  centerContent={
                    <div className="text-center">
                      <div className="text-2xl font-black text-white mb-2">DEMO</div>
                      <div className="text-sm text-white/80">Move your mouse</div>
                    </div>
                  }
                />
              </div>
            </Card>

            {/* Code Examples */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Código de Ejemplo</h3>
              <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
                <div className="text-text-secondary mb-2">{`// Importar componentes creativos`}</div>
                <div className="text-syntax-import">import</div> {`{ SpotlightCard, MetalButton, GridMotion } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/components/creative&apos;</div>;
                <br /><br />
                <div className="text-text-secondary mb-2">{`// SpotlightCard con efectos`}</div>
                <div className="text-syntax-tag">&lt;SpotlightCard</div> <div className="text-syntax-attr">glowColor</div>=<div className="text-syntax-string">&quot;blue&quot;</div> <div className="text-syntax-attr">size</div>=<div className="text-syntax-string">&quot;md&quot;</div><div className="text-syntax-tag">&gt;</div>
                <br />  Tu contenido aquí
                <br /><div className="text-syntax-tag">&lt;/SpotlightCard&gt;</div>
                <br /><br />
                <div className="text-text-secondary mb-2">{`// MetalButton con variantes`}</div>
                <div className="text-syntax-tag">&lt;MetalButton</div> <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;gold&quot;</div><div className="text-syntax-tag">&gt;</div>
                <br />  Gold Button
                <br /><div className="text-syntax-tag">&lt;/MetalButton&gt;</div>
              </div>
            </Card>
          </div>
        );

      case 'preview':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Vista Global</h1>
              <p className="text-text-secondary">
                Panorama completo del sistema de diseño unificado con métricas reales.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Métricas del Sistema</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-surface-secondary rounded-lg text-center">
                    <div className="text-2xl font-bold text-status-success mb-2">
                      {Object.keys(colors.semantic).length}
                    </div>
                    <div className="text-sm text-text-secondary">Design Tokens</div>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg text-center">
                    <div className="text-2xl font-bold text-status-info mb-2">12</div>
                    <div className="text-sm text-text-secondary">Componentes Base</div>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg text-center">
                    <div className="text-2xl font-bold text-status-warning mb-2">9</div>
                    <div className="text-sm text-text-secondary">Componentes Creativos</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Estado de Implementación</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Hunt Design System completo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Dark mode nativo implementado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Componentes foundation listos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Componentes creativos funcionales</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Documentación interactiva actualizada</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Arquitectura del Sistema</h3>
                <div className="space-y-0.5 text-sm">
                  <div className="flex justify-between p-2 bg-surface-secondary rounded">
                    <span>Design Tokens:</span>
                    <span className="font-mono">/src/design-system/tokens/</span>
                  </div>
                  <div className="flex justify-between p-2 bg-surface-secondary rounded">
                    <span>Foundation Components:</span>
                    <span className="font-mono">/src/design-system/components/foundations/</span>
                  </div>
                  <div className="flex justify-between p-2 bg-surface-secondary rounded">
                    <span>Creative Components:</span>
                    <span className="font-mono">/src/components/creative/</span>
                  </div>
                  <div className="flex justify-between p-2 bg-surface-secondary rounded">
                    <span>Documentation:</span>
                    <span className="font-mono">/src/components/docs/</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'media':
        return <MediaContent />;
      
      case 'overlays':
        return <OverlaysContent />;
        
      case 'interactive':
        return <InteractiveContent />;
        
      case 'interactive-elements':
        return <InteractiveContent />;
        
      case 'security':
        return <SecurityContent />;
        
      case 'events':
        return <EventsContent />;
        
      case 'notifications':
        return <NotificationsContent />;
        
      case 'feedback':
        return <FeedbackContent />;
        
      case 'data':
        return <DataContent />;
        
      case 'ui-components':
        return <UIComponentsContent />;
        
      case 'navigation':
        return <NavigationContent />;

      default:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Sección en Desarrollo</h1>
              <p className="text-text-secondary">
                Esta sección está siendo migrada desde hunt-admin-panel.
              </p>
            </div>
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Loader className="w-5 h-5 animate-spin" />
                <span className="font-medium">Migrando contenido...</span>
              </div>
              <p className="text-text-secondary">
                El contenido completo de esta sección será migrado desde el sistema DocsTab 
                avanzado de hunt-admin-panel que contiene más de 29,000 tokens de documentación.
              </p>
            </Card>
          </div>
        );
    }
  };

  // Content components for different sections
  const MediaContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Media</h1>
        <p className="text-text-secondary">
          Componentes multimedia con efectos avanzados y glassmorphism.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Apple Wallet Preview
          </h3>
          <p className="text-text-secondary mb-4">
            Vista previa realista de tickets estilo Apple Wallet con QR codes, códigos de barras y efectos glassmorphism.
          </p>
          <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm mb-4">
            <div className="text-text-secondary mb-2">{`// Componente migrado de hunt-tickets-nextjs`}</div>
            <div className="text-syntax-import">import</div> {`{ AppleWalletPreview } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/components/creative/apple-wallet-preview&apos;</div>;
            <br /><br />
            <div className="text-syntax-tag">&lt;AppleWalletPreview</div>
            <br />  <div className="text-syntax-attr">eventName</div>=<div className="text-syntax-string">&quot;Hunt Conference 2024&quot;</div>
            <br />  <div className="text-syntax-attr">venue</div>=<div className="text-syntax-string">&quot;Centro de Convenciones&quot;</div>
            <br />  <div className="text-syntax-attr">date</div>=<div className="text-syntax-string">&quot;2024-12-15&quot;</div>
            <br />  <div className="text-syntax-attr">qrCode</div>=<div className="text-syntax-string">&quot;https://hunt.tickets/qr/abc123&quot;</div>
            <br /><div className="text-syntax-tag">/&gt;</div>
          </div>
          <div className="text-sm text-text-secondary">
            ✨ Features: QR animado, efectos parallax, glassmorphism, código de barras dinámico
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Loading Spinner</h3>
          <p className="text-text-secondary mb-4">
            Spinner optimizado con colores del design system.
          </p>
          <div className="space-y-4 max-w-md">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 border-2 border-border-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Small (16px)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 border-2 border-border-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Medium (32px)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-2 border-border-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Large (48px)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const OverlaysContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Overlays</h1>
        <p className="text-text-secondary">
          Fondos animados y efectos de glassmorphism del ecosistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Fondos Animados</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">AnimatedBlueBackground</h4>
              <div className="relative h-32 rounded-lg overflow-hidden border border-border-secondary">
                <AnimatedBlueBackground />
                <div className="relative z-10 flex items-center justify-center h-full">
                  <span className="text-white font-medium bg-black/20 px-3 py-1 rounded">
                    Fondo Azul Animado
                  </span>
                </div>
              </div>
              <p className="text-sm text-text-secondary mt-2">
                Gradientes azules con partículas flotantes y efectos de pulso.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-3">RaycastRedBlueBackground</h4>
              <div className="relative h-32 rounded-lg overflow-hidden border border-border-secondary">
                <RaycastRedBlueBackground />
                <div className="relative z-10 flex items-center justify-center h-full">
                  <span className="text-white font-medium bg-black/20 px-3 py-1 rounded">
                    Estilo Raycast
                  </span>
                </div>
              </div>
              <p className="text-sm text-text-secondary mt-2">
                Gradientes rojo-azul con elementos flotantes y rotación cónica.
              </p>
            </div>

            <div>
              <h4 className="font-medium mb-3">GlassMorphismOverlay</h4>
              <div className="relative h-32 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-lg">
                <GlassMorphismOverlay className="absolute inset-4">
                  <div className="flex items-center justify-center h-full">
                    <span className="text-white font-medium">
                      Contenido Glassmorphism
                    </span>
                  </div>
                </GlassMorphismOverlay>
              </div>
              <p className="text-sm text-text-secondary mt-2">
                Overlay con backdrop-blur y bordes translúcidos.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Código de Ejemplo</h3>
          <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
            <div className="text-text-secondary mb-2">{`// Importar fondos animados`}</div>
            <div className="text-syntax-import">import</div> {`{ AnimatedBlueBackground, GlassMorphismOverlay } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/components/creative/animated-backgrounds&apos;</div>;
            <br /><br />
            <div className="text-text-secondary mb-2">{`// Fondo con overlay`}</div>
            <div className="text-syntax-tag">&lt;div</div> <div className="text-syntax-attr">className</div>=<div className="text-syntax-string">&quot;relative&quot;</div><div className="text-syntax-tag">&gt;</div>
            <br />  <div className="text-syntax-tag">&lt;AnimatedBlueBackground</div> <div className="text-syntax-tag">/&gt;</div>
            <br />  <div className="text-syntax-tag">&lt;GlassMorphismOverlay&gt;</div>
            <br />    Tu contenido aquí
            <br />  <div className="text-syntax-tag">&lt;/GlassMorphismOverlay&gt;</div>
            <br /><div className="text-syntax-tag">&lt;/div&gt;</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const InteractiveContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Interactive Elements</h1>
        <p className="text-text-secondary">
          47+ componentes interactivos migrados desde hunt-admin-panel y hunt-tickets-nextjs con animaciones avanzadas y patrones de interacción.
        </p>
      </div>

      {/* Core Interactive Components */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <MousePointer className="w-5 h-5" />
          Componentes Base Interactivos
        </h3>
        
        <div className="space-y-8">
          {/* Button Variants */}
          <div>
            <h4 className="font-medium mb-4">Button System</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="default" size="sm" className="mb-3 w-full">Default</Button>
                  <div className="text-xs font-mono text-text-tertiary">6 variants</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="glass" size="sm" className="mb-3 w-full">Glass</Button>
                  <div className="text-xs font-mono text-text-tertiary">glassmorphism</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="outline" size="sm" className="mb-3 w-full">Outline</Button>
                  <div className="text-xs font-mono text-text-tertiary">border focus</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="glow" size="sm" className="mb-3 w-full">Glow</Button>
                  <div className="text-xs font-mono text-text-tertiary">shadow effects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Input System */}
          <div>
            <h4 className="font-medium mb-4">Input System</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input placeholder="Basic input with focus states" />
                <Input 
                  label="Email Input"
                  placeholder="email@hunt.com"
                  leftIcon={<MousePointer className="w-4 h-4" />}
                  helperText="Real-time validation"
                />
                <Input 
                  label="Error State"
                  placeholder="Invalid input example"
                  error="Field validation failed"
                  variant="error"
                />
              </div>
              <div className="space-y-4">
                <Input variant="glass" placeholder="Glass morphism variant" />
                <Textarea 
                  label="Textarea"
                  placeholder="Multi-line input with character counter..."
                  className="min-h-[100px]"
                />
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Calendar</Button>
                  <Button size="sm" variant="outline">Phone</Button>
                  <Button size="sm" variant="outline">Markdown</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Creative Interactive Components */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Eye className="w-5 h-5" />
          Componentes Creativos Hunt
        </h3>
        
        <div className="space-y-8">
          {/* SpotlightCard */}
          <div>
            <h4 className="font-medium mb-4">SpotlightCard - Cursor Following Effect</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SpotlightCard glowColor="blue" size="md">
                <div className="text-center text-white p-4">
                  <h5 className="font-semibold mb-1">Blue Spotlight</h5>
                  <p className="text-xs opacity-80">Hover effect</p>
                </div>
              </SpotlightCard>
              <SpotlightCard glowColor="purple" size="md">
                <div className="text-center text-white p-4">
                  <h5 className="font-semibold mb-1">Purple Spotlight</h5>
                  <p className="text-xs opacity-80">Interactive</p>
                </div>
              </SpotlightCard>
              <SpotlightCard glowColor="green" size="md">
                <div className="text-center text-white p-4">
                  <h5 className="font-semibold mb-1">Green Spotlight</h5>
                  <p className="text-xs opacity-80">Dynamic glow</p>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* GridMotion */}
          <div>
            <h4 className="font-medium mb-4">GridMotion - Parallax Interactive Grid</h4>
            <div className="h-48 bg-black rounded-lg overflow-hidden relative">
              <GridMotion 
                rows={2} 
                cols={3} 
                motionIntensity={80}
                centerContent={
                  <div className="text-center">
                    <div className="text-xl font-bold text-white mb-1">INTERACTIVE</div>
                    <div className="text-xs text-white/70">Move your mouse</div>
                  </div>
                }
              />
            </div>
          </div>

          {/* Loading States */}
          <div>
            <h4 className="font-medium mb-4">Loading & Animation States</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <div className="w-8 h-8 mx-auto mb-3 border-2 border-interactive-primary/30 border-t-interactive-primary rounded-full animate-spin"></div>
                  <div className="text-xs font-mono text-text-tertiary">Loading Spinner</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-3 mx-auto mb-3 bg-interactive-primary/20 rounded overflow-hidden">
                    <div className="h-full bg-interactive-primary/60 rounded animate-pulse"></div>
                  </div>
                  <div className="text-xs font-mono text-text-tertiary">Progress Bar</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <div className="w-8 h-8 mx-auto mb-3 bg-interactive-primary/30 rounded animate-ping"></div>
                  <div className="text-xs font-mono text-text-tertiary">Ping Effect</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <div className="w-8 h-8 mx-auto mb-3 bg-interactive-primary/30 rounded animate-bounce"></div>
                  <div className="text-xs font-mono text-text-tertiary">Bounce</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Advanced Features */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Características Avanzadas Hunt
        </h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="font-medium mb-4">Framer Motion Integration</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-surface-secondary rounded-lg">
                <h5 className="font-medium mb-2">Page Transitions</h5>
                <code className="text-xs text-text-secondary">duration: 0.5s, easing: [0.25, 0.1, 0.25, 1]</code>
              </div>
              <div className="p-4 bg-surface-secondary rounded-lg">
                <h5 className="font-medium mb-2">Layout Animations</h5>
                <code className="text-xs text-text-secondary">layoutId, shared layout transitions</code>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">UnicornStudio Backgrounds</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-surface-secondary rounded-lg">
                <h5 className="font-medium mb-2">Animated Blue Background</h5>
                <code className="text-xs text-text-secondary">Project ID: vc0O618sl1EeT97IYzKr</code>
              </div>
              <div className="p-4 bg-surface-secondary rounded-lg">
                <h5 className="font-medium mb-2">Raycast Red-Blue Animation</h5>
                <code className="text-xs text-text-secondary">Project ID: MiiqZiDaKUOWbdlhlARE</code>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Hunt-Specific Components</h4>
            <div className="space-y-6">
              {/* Apple Wallet Preview */}
              <div>
                <h5 className="font-medium mb-3">Apple Wallet Preview</h5>
                <div className="max-w-md mx-auto">
                  <AppleWalletPreview 
                    eventName="Hunt Conference 2024"
                    venue="Centro de Convenciones"
                    date="Sáb 15 Dic"
                    time="8:00 PM"
                    seatInfo="VIP Section - Mesa 5"
                  />
                </div>
              </div>

              {/* Loading Spinner with Framer Motion */}
              <div>
                <h5 className="font-medium mb-3">Loading Spinner (Framer Motion)</h5>
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <LoadingSpinner size="sm" className="mx-auto mb-2" />
                    <div className="text-xs text-text-tertiary">Small</div>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <LoadingSpinner size="md" className="mx-auto mb-2" />
                    <div className="text-xs text-text-tertiary">Medium</div>
                  </div>
                  <div className="p-4 bg-surface-secondary rounded-lg">
                    <LoadingSpinner size="lg" className="mx-auto mb-2" />
                    <div className="text-xs text-text-tertiary">Large</div>
                  </div>
                </div>
              </div>

              {/* Border Beam Effects */}
              <div>
                <h5 className="font-medium mb-3">Border Beam Effects</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative p-6 bg-surface-secondary rounded-xl">
                    <BorderBeam 
                      size={300}
                      duration={12}
                      colorFrom="#3b82f6"
                      colorTo="#8b5cf6"
                    />
                    <div className="text-center">
                      <div className="text-sm font-medium mb-1">Blue to Purple</div>
                      <div className="text-xs text-text-tertiary">Animated border beam</div>
                    </div>
                  </div>
                  
                  <div className="relative p-6 bg-surface-secondary rounded-xl">
                    <BorderBeam 
                      size={250}
                      duration={8}
                      colorFrom="#10b981"
                      colorTo="#fbbf24"
                    />
                    <div className="text-center">
                      <div className="text-sm font-medium mb-1">Green to Yellow</div>
                      <div className="text-xs text-text-tertiary">Fast animation</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Creative Button Variations */}
              <div>
                <h5 className="font-medium mb-3">Creative Button Collection</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <MetalButton className="mb-2">
                      Metal Button
                    </MetalButton>
                    <div className="text-xs text-text-tertiary">Skeuomorphic metal effect</div>
                  </div>
                  
                  <div className="text-center">
                    <LiquidGlassButton className="mb-2">
                      Liquid Glass
                    </LiquidGlassButton>
                    <div className="text-xs text-text-tertiary">SVG filter effects</div>
                  </div>
                  
                  <div className="text-center">
                    <RainbowButton variant="default" className="mb-2">
                      Rainbow Effect
                    </RainbowButton>
                    <div className="text-xs text-text-tertiary">Animated gradient</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Code Examples */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Código de Implementación</h3>
        <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
          <div className="text-text-secondary mb-2">{`// Hunt Interactive Components`}</div>
          <div className="text-syntax-import">import</div> {` { Button, Input, SpotlightCard, GridMotion } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/design-system&apos;</div>;
          <br /><br />
          <div className="text-text-secondary mb-2">{`// Button with variants and animations`}</div>
          <div className="text-syntax-tag">&lt;Button</div> <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div> <div className="text-syntax-attr">effect</div>=<div className="text-syntax-string">&quot;glow&quot;</div><div className="text-syntax-tag">&gt;</div>
          <br />  Interactive Button
          <br /><div className="text-syntax-tag">&lt;/Button&gt;</div>
          <br /><br />
          <div className="text-text-secondary mb-2">{`// Input with validation and icons`}</div>
          <div className="text-syntax-tag">&lt;Input</div> 
          <br />  <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div>
          <br />  <div className="text-syntax-attr">label</div>=<div className="text-syntax-string">&quot;Email&quot;</div>
          <br />  <div className="text-syntax-attr">leftIcon</div>={`{<Mail />}`}
          <br />  <div className="text-syntax-attr">error</div>=<div className="text-syntax-string">&quot;validation message&quot;</div>
          <br /><div className="text-syntax-tag">&lt;/Input&gt;</div>
        </div>
      </Card>
    </div>
  );

  const SecurityContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Security</h1>
        <p className="text-text-secondary">
          Componentes de seguridad, autenticación y validación del ecosistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Componentes de Seguridad
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-status-success" />
                Input con Validación Segura
              </h4>
              <Input 
                label="Password" 
                type="password"
                placeholder="Contraseña segura..."
                helperText="Mínimo 8 caracteres con mayúsculas, minúsculas y números"
                leftIcon={<Shield className="w-4 h-4" />}
              />
            </div>
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">Buttons con Estados de Seguridad</h4>
              <div className="flex gap-3">
                <Button variant="default" leftIcon={<Shield className="w-4 h-4" />}>
                  Verificar
                </Button>
                <Button variant="destructive" leftIcon={<AlertTriangle className="w-4 h-4" />}>
                  Bloquear
                </Button>
                <Button variant="outline" leftIcon={<CheckCircle className="w-4 h-4" />}>
                  Autorizar
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>🔐 Authentication Forms</div>
            <div>🛡️ Permission Guards</div>
            <div>🔑 2FA Components</div>
            <div>⚠️ Security Alerts</div>
            <div>📊 Security Dashboard</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const EventsContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Events</h1>
        <p className="text-text-secondary">
          Componentes especializados para eventos, tickets y gestión de Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Componentes de Eventos
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">Event Card Layout</h4>
              <Card variant="glass" className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-status-info/20 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-status-info" />
                  </div>
                  <div>
                    <h5 className="font-semibold">Hunt Conference 2024</h5>
                    <p className="text-sm text-text-secondary">15 Dec 2024 • Centro de Convenciones</p>
                  </div>
                </div>
              </Card>
            </div>
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">Ticket Status Indicators</h4>
              <div className="flex gap-3">
                <Button size="sm" variant="outline" className="border-status-success text-status-success">
                  Confirmado
                </Button>
                <Button size="sm" variant="outline" className="border-status-warning text-status-warning">
                  Pendiente
                </Button>
                <Button size="sm" variant="outline" className="border-status-error text-status-error">
                  Cancelado
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>🎫 Ticket Templates</div>
            <div>📅 Event Calendar</div>
            <div>🎪 Venue Selector</div>
            <div>💳 Payment Integration</div>
            <div>📊 Event Analytics</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const NotificationsContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Notifications</h1>
        <p className="text-text-secondary">
          Sistema de notificaciones, alertas y feedback del ecosistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Toast Notifications
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-status-success/10 border border-status-success/20 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-status-success" />
              <span className="text-status-success font-medium">Ticket creado exitosamente</span>
            </div>
            <div className="p-4 bg-status-error/10 border border-status-error/20 rounded-lg flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-status-error" />
              <span className="text-status-error font-medium">Error al procesar el pago</span>
            </div>
            <div className="p-4 bg-status-warning/10 border border-status-warning/20 rounded-lg flex items-center gap-3">
              <Bell className="w-5 h-5 text-status-warning" />
              <span className="text-status-warning font-medium">Evento próximo a iniciar</span>
            </div>
            <div className="p-4 bg-status-info/10 border border-status-info/20 rounded-lg flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-status-info" />
              <span className="text-status-info font-medium">Información actualizada</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>🔔 Toast System</div>
            <div>🚨 Alert Banners</div>
            <div>📢 Announcement Cards</div>
            <div>⏰ Real-time Notifications</div>
            <div>🎯 Push Notification Templates</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const FeedbackContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Feedback</h1>
        <p className="text-text-secondary">
          Componentes de retroalimentación, estados y validación del sistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Estados de Feedback
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3">Alert Cards</h4>
              <div className="space-y-0.5">
                <Card variant="default" className="p-4 border-l-4 border-l-status-success bg-status-success/5">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span className="font-medium">Operación exitosa</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">El ticket ha sido creado correctamente.</p>
                </Card>
                <Card variant="default" className="p-4 border-l-4 border-l-status-error bg-status-error/5">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-status-error" />
                    <span className="font-medium">Error de validación</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-1">Revisa los campos marcados en rojo.</p>
                </Card>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Loading States</h4>
              <div className="flex gap-3">
                <Button loading>Procesando...</Button>
                <Button loading variant="secondary">Guardando</Button>
                <Button disabled>Completed</Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>💬 Confirmation Dialogs</div>
            <div>ℹ️ Info Banners</div>
            <div>⏳ Progress Indicators</div>
            <div>🎆 Success Animations</div>
            <div>🚨 Error Handling</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const DataContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Data Display</h1>
        <p className="text-text-secondary">
          Componentes para visualización y manejo de datos del ecosistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Table className="w-5 h-5" />
            Data Components
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3">Data Cards</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card variant="glass" className="p-4 text-center">
                  <div className="text-2xl font-bold text-status-success mb-2">1,234</div>
                  <div className="text-sm text-text-secondary">Tickets Vendidos</div>
                </Card>
                <Card variant="glass" className="p-4 text-center">
                  <div className="text-2xl font-bold text-status-info mb-2">89%</div>
                  <div className="text-sm text-text-secondary">Ocupación</div>
                </Card>
                <Card variant="glass" className="p-4 text-center">
                  <div className="text-2xl font-bold text-status-warning mb-2">$45,2K</div>
                  <div className="text-sm text-text-secondary">Ingresos</div>
                </Card>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Status Indicators</h4>
              <div className="space-y-0.5">
                <div className="flex items-center gap-3 p-3 bg-surface-secondary rounded">
                  <div className="w-3 h-3 bg-status-success rounded-full"></div>
                  <span className="text-sm">Evento activo</span>
                  <span className="text-xs text-text-secondary ml-auto">Online</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-surface-secondary rounded">
                  <div className="w-3 h-3 bg-status-warning rounded-full animate-pulse"></div>
                  <span className="text-sm">Verificando pagos</span>
                  <span className="text-xs text-text-secondary ml-auto">Processing</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-surface-secondary rounded">
                  <div className="w-3 h-3 bg-status-error rounded-full"></div>
                  <span className="text-sm">Evento cancelado</span>
                  <span className="text-xs text-text-secondary ml-auto">Offline</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>📈 Charts & Graphs</div>
            <div>📋 Data Tables</div>
            <div>📊 Analytics Dashboard</div>
            <div>📉 Trend Indicators</div>
            <div>📝 Report Builder</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const NavigationContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - Navigation</h1>
        <p className="text-text-secondary">
          Componentes de navegación y menús del ecosistema Hunt.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ToggleLeft className="w-5 h-5" />
            Navigation Components
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium mb-3">Navigation Buttons</h4>
              <div className="flex gap-3">
                <Button variant="ghost" size="sm" leftIcon={<Layout className="w-4 h-4" />}>
                  Dashboard
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Calendar className="w-4 h-4" />}>
                  Eventos
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Table className="w-4 h-4" />}>
                  Reportes
                </Button>
                <Button variant="ghost" size="sm" leftIcon={<Bell className="w-4 h-4" />}>
                  Notificaciones
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Breadcrumb Style</h4>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-text-primary">Dashboard</span>
                <span className="text-text-tertiary">/</span>
                <span className="text-text-primary">Eventos</span>
                <span className="text-text-tertiary">/</span>
                <span className="text-text-secondary">Hunt Conference 2024</span>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Tab Navigation</h4>
              <div className="flex border-b border-border-secondary">
                <Button variant="ghost" size="sm" className="rounded-none border-b-2 border-b-status-info">
                  Activo
                </Button>
                <Button variant="ghost" size="sm" className="rounded-none">
                  Inactivo
                </Button>
                <Button variant="ghost" size="sm" className="rounded-none">
                  Disabled
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Próximos Componentes</h3>
          <div className="text-sm text-text-secondary space-y-0.5">
            <div>🧭Navigation Breadcrumbs</div>
            <div>📊Sidebar Navigation</div>
            <div>🔗Tab Components</div>
            <div>🌍 Multi-level Menus</div>
            <div>🔍 Search Navigation</div>
          </div>
        </Card>
      </div>
    </div>
  );

  const UIComponentsContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Hunt Design System - UI Components</h1>
        <p className="text-text-secondary">
          Biblioteca completa de componentes UI del ecosistema Hunt con tokens unificados de diseño.
        </p>
      </div>

      {/* Button System */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <MousePointer className="w-5 h-5" />
          Button System
        </h3>
        
        <div className="space-y-8">
          {/* Button Variants */}
          <div>
            <h4 className="font-medium mb-4">Variants</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="default" size="sm" className="mb-3 w-full">Default</Button>
                  <div className="text-xs font-mono text-text-tertiary">Primary action</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="secondary" size="sm" className="mb-3 w-full">Secondary</Button>
                  <div className="text-xs font-mono text-text-tertiary">Glass morphism</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="outline" size="sm" className="mb-3 w-full">Outline</Button>
                  <div className="text-xs font-mono text-text-tertiary">Border focus</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="ghost" size="sm" className="mb-3 w-full">Ghost</Button>
                  <div className="text-xs font-mono text-text-tertiary">Subtle hover</div>
                </div>
              </div>
            </div>
          </div>

          {/* Creative Variants */}
          <div>
            <h4 className="font-medium mb-4">Creative Variants</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="glass" size="sm" className="mb-3 w-full">Glass</Button>
                  <div className="text-xs font-mono text-text-tertiary">Glassmorphism</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="gradient" size="sm" className="mb-3 w-full">Gradient</Button>
                  <div className="text-xs font-mono text-text-tertiary">Hunt gradient</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="glow" size="sm" className="mb-3 w-full">Glow</Button>
                  <div className="text-xs font-mono text-text-tertiary">Shadow effects</div>
                </div>
              </div>
              
              <div className="p-4 bg-interactive-primary/5 rounded-lg border border-interactive-primary/20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" 
                  style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: '20px 20px'
                  }}>
                </div>
                <div className="relative z-10">
                  <Button variant="destructive" size="sm" className="mb-3 w-full">Destructive</Button>
                  <div className="text-xs font-mono text-text-tertiary">Error actions</div>
                </div>
              </div>
            </div>
          </div>

          {/* Button Sizes */}
          <div>
            <h4 className="font-medium mb-4">Sizes</h4>
            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="default" size="sm">Small</Button>
              <Button variant="default" size="md">Medium</Button>
              <Button variant="default" size="lg">Large</Button>
              <Button variant="default" size="xl">Extra Large</Button>
              <Button variant="default" size="icon" className="w-10 h-10">
                <Star className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Button with Icons */}
          <div>
            <h4 className="font-medium mb-4">With Icons</h4>
            <div className="flex flex-wrap gap-4">
              <Button variant="default" leftIcon={<Download className="w-4 h-4" />}>
                Download
              </Button>
              <Button variant="outline" rightIcon={<Upload className="w-4 h-4" />}>
                Upload
              </Button>
              <Button variant="glass" leftIcon={<Star className="w-4 h-4" />} rightIcon={<Heart className="w-4 h-4" />}>
                Both Icons
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Badge System */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Paintbrush className="w-5 h-5" />
          Badge System
        </h3>
        
        <div className="space-y-8">
          {/* Default Badges */}
          <div>
            <h4 className="font-medium mb-4">Default Variants</h4>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="glass">Glass</Badge>
              <Badge variant="gradient">Gradient</Badge>
              <Badge variant="glow">Glow</Badge>
            </div>
          </div>

          {/* Status Badges */}
          <div>
            <h4 className="font-medium mb-4">Status Variants</h4>
            <div className="flex flex-wrap gap-3">
              <Badge variant="success">Success</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="info">Info</Badge>
            </div>
          </div>

          {/* Outline Badges */}
          <div>
            <h4 className="font-medium mb-4">Outline Variants</h4>
            <div className="flex flex-wrap gap-3">
              <Badge variant="outline">Outline</Badge>
              <Badge variant="outline-success">Success</Badge>
              <Badge variant="outline-error">Error</Badge>
              <Badge variant="outline-warning">Warning</Badge>
              <Badge variant="outline-info">Info</Badge>
            </div>
          </div>

          {/* Badge Sizes */}
          <div>
            <h4 className="font-medium mb-4">Sizes</h4>
            <div className="flex flex-wrap gap-3 items-center">
              <Badge variant="primary" size="sm">Small</Badge>
              <Badge variant="primary" size="md">Medium</Badge>
              <Badge variant="primary" size="lg">Large</Badge>
              <Badge variant="primary" size="xl">Extra Large</Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Input System */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Type className="w-5 h-5" />
          Input System
        </h3>
        
        <div className="space-y-8">
          {/* Basic Inputs */}
          <div>
            <h4 className="font-medium mb-4">Basic Inputs</h4>
            <div className="space-y-4 max-w-md">
              <Input placeholder="Basic input" />
              <Input 
                label="With Label"
                placeholder="Input with label..."
                helperText="Helper text for guidance"
              />
              <Input 
                label="Required Field"
                placeholder="Required input..."
                required
              />
            </div>
          </div>

          {/* Input Variants */}
          <div>
            <h4 className="font-medium mb-4">Variants</h4>
            <div className="space-y-4 max-w-md">
              <Input variant="default" placeholder="Default variant" />
              <Input variant="glass" placeholder="Glass morphism variant" />
              <Input variant="error" placeholder="Error variant" error="Something went wrong" />
            </div>
          </div>

          {/* Input with Icons */}
          <div>
            <h4 className="font-medium mb-4">With Icons</h4>
            <div className="space-y-4 max-w-md">
              <Input 
                leftIcon={<Type className="w-4 h-4" />}
                placeholder="Left icon input..."
              />
              <Input 
                rightIcon={<Eye className="w-4 h-4" />}
                placeholder="Right icon input..."
                type="password"
              />
              <Input 
                leftIcon={<Calendar className="w-4 h-4" />}
                rightIcon={<CheckCircle className="w-4 h-4" />}
                placeholder="Both icons input..."
              />
            </div>
          </div>

          {/* Input Sizes */}
          <div>
            <h4 className="font-medium mb-4">Sizes</h4>
            <div className="space-y-4 max-w-md">
              <Input size="sm" placeholder="Small input" />
              <Input size="md" placeholder="Medium input (default)" />
              <Input size="lg" placeholder="Large input" />
            </div>
          </div>

          {/* Textarea */}
          <div>
            <h4 className="font-medium mb-4">Textarea</h4>
            <div className="space-y-4 max-w-md">
              <Textarea 
                placeholder="Basic textarea..."
                className="min-h-[100px]"
              />
              <Textarea 
                label="Message"
                placeholder="Your message here..."
                helperText="Maximum 500 characters"
                className="min-h-[120px]"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Card System */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <Layout className="w-5 h-5" />
          Card System
        </h3>
        
        <div className="space-y-8">
          {/* Card Variants */}
          <div>
            <h4 className="font-medium mb-4">Variants</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card variant="default" className="p-4">
                <h5 className="font-semibold mb-2">Default Card</h5>
                <p className="text-text-secondary text-sm">Basic card with Hunt design tokens</p>
              </Card>
              <Card variant="glass" className="p-4">
                <h5 className="font-semibold mb-2">Glass Card</h5>
                <p className="text-text-secondary text-sm">Glassmorphism with blur effect</p>
              </Card>
              <Card variant="elevated" className="p-4">
                <h5 className="font-semibold mb-2">Elevated Card</h5>
                <p className="text-text-secondary text-sm">Card with shadow elevation</p>
              </Card>
              <Card variant="interactive" className="p-4 cursor-pointer">
                <h5 className="font-semibold mb-2">Interactive Card</h5>
                <p className="text-text-secondary text-sm">Hover for interaction effects</p>
              </Card>
            </div>
          </div>

          {/* Card Structure */}
          <div>
            <h4 className="font-medium mb-4">Card Structure</h4>
            <Card variant="elevated" className="max-w-md">
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>
                  Optional card description with additional context
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-secondary">
                  Card content area with structured information and components.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Card>

      {/* Code Examples */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Código de Implementación</h3>
        <div className="bg-surface-secondary rounded-lg p-4 font-mono text-sm overflow-x-auto">
          <div className="text-text-secondary mb-2">{`// Import UI Components`}</div>
          <div className="text-syntax-import">import</div> {` { Button, Badge, Input, Card } `}<div className="text-syntax-import">from</div> <div className="text-syntax-string">&apos;@/design-system&apos;</div>;
          <br /><br />
          <div className="text-text-secondary mb-2">{`// Button with variants`}</div>
          <div className="text-syntax-tag">&lt;Button</div> <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div> <div className="text-syntax-attr">size</div>=<div className="text-syntax-string">&quot;lg&quot;</div><div className="text-syntax-tag">&gt;</div>
          <br />  Hunt Button
          <br /><div className="text-syntax-tag">&lt;/Button&gt;</div>
          <br /><br />
          <div className="text-text-secondary mb-2">{`// Badge with status`}</div>
          <div className="text-syntax-tag">&lt;Badge</div> <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;success&quot;</div><div className="text-syntax-tag">&gt;</div>Active<div className="text-syntax-tag">&lt;/Badge&gt;</div>
          <br /><br />
          <div className="text-text-secondary mb-2">{`// Input with validation`}</div>
          <div className="text-syntax-tag">&lt;Input</div>
          <br />  <div className="text-syntax-attr">label</div>=<div className="text-syntax-string">&quot;Email&quot;</div>
          <br />  <div className="text-syntax-attr">variant</div>=<div className="text-syntax-string">&quot;glass&quot;</div>
          <br />  <div className="text-syntax-attr">leftIcon</div>={`{<Mail />}`}
          <br />  <div className="text-syntax-attr">required</div>
          <br /><div className="text-syntax-tag">/&gt;</div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {renderSection()}
    </div>
  );
}