"use client"

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Palette, 
  Type, 
  Move, 
  Download, 
  Upload,
  Eye,
  Code,
  Paintbrush,
  FormInput,
  MousePointer,
  Layout,
  ToggleLeft,
  Calendar,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  Bell,
  Table,
  List,
  BarChart,
  Image,
  Video,
  FileImage,
  Loader,
  Switch,
  Slider,
  Shield,
  Lock,
  User,
  Zap,
  Clock,
  MapPin,
  Star,
  Heart,
  Share,
  MessageSquare
} from "lucide-react";

interface DocsTabProps {
  activeSection?: string;
}

// Basic design tokens for now - will expand with real system
const basicDesignTokens = {
  colors: {
    surface: {
      primary: '#ffffff',
      secondary: '#f8f9fa',
      tertiary: '#f1f3f4',
      elevated: '#ffffff'
    },
    text: {
      primary: '#0a0a0a',
      secondary: '#6c757d',
      tertiary: '#adb5bd',
      inverse: '#ffffff'
    },
    interactive: {
      primary: '#0a0a0a',
      secondary: '#f5f5f5',
      hover: '#e9ecef',
      active: '#dee2e6'
    },
    status: {
      error: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
      info: '#3b82f6'
    }
  }
};

export function DocsTab({ activeSection = 'claude-md' }: DocsTabProps) {
  const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark');
  
  // Check current theme from document
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setCurrentTheme(isDark ? 'dark' : 'light');
  }, []);

  const ColorInput = ({ colorKey, label, value }: { colorKey: string; label: string; value: string }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-text-primary">{label}</label>
      <div className="relative group">
        <input 
          type="color" 
          value={value}
          className="absolute opacity-0 w-full h-10 cursor-pointer z-10"
          readOnly
        />
        <div className="bg-surface-secondary rounded-lg h-10 flex items-center gap-3 px-3 cursor-pointer border border-border-primary">
          <div 
            className="w-5 h-5 rounded border border-border-secondary" 
            style={{ backgroundColor: value }}
          />
          <span className="text-text-primary text-sm font-mono">{value}</span>
          <span className="text-text-tertiary text-xs ml-auto">{colorKey}</span>
        </div>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'claude-md':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Claude MD - Documentación del Agente</h1>
              <p className="text-text-secondary">
                Guías y documentación específica para el agente Claude que mantendrá este proyecto.
              </p>
            </div>

            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Instrucciones para noxglass-ui-agent</h2>
              <div className="prose prose-slate max-w-none dark:prose-invert">
                <p>Este es el sistema de componentes centralizados para Hunt Tickets. Aquí están las directrices clave:</p>
                
                <h3>Estructura del Proyecto</h3>
                <ul>
                  <li>Next.js 15 con App Router y Turbopack</li>
                  <li>TypeScript estricto</li>
                  <li>Tailwind CSS 4 con tokens de diseño personalizados</li>
                  <li>Componentes accesibles con Radix UI</li>
                </ul>

                <h3>Fuentes de Componentes</h3>
                <ul>
                  <li><strong>hunt-admin-panel</strong>: Sistema de diseño avanzado, componentes de administración</li>
                  <li><strong>hunt-tickets-nextjs</strong>: Componentes creativos y animaciones</li>
                  <li><strong>hunt-producer</strong>: Herramientas de producción</li>
                  <li><strong>hunt-invoice</strong>: Sistema de facturación</li>
                </ul>

                <h3>Principios de Desarrollo</h3>
                <ol>
                  <li>Siempre mantener consistencia visual entre proyectos</li>
                  <li>Priorizar accesibilidad y performance</li>
                  <li>Usar design tokens para mantener coherencia</li>
                  <li>Documentar cada componente con ejemplos</li>
                </ol>
              </div>
            </Card>
          </div>
        );

      case 'tokens':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Design Tokens</h1>
              <p className="text-text-secondary">
                Sistema de tokens de diseño unificado para mantener consistencia visual.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {/* Surface Colors */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <div className="w-4 h-4 bg-surface-primary border border-border-secondary rounded"></div>
                  Superficies
                </h3>
                <div className="space-y-4">
                  <ColorInput 
                    colorKey="surface-primary" 
                    label="Primaria" 
                    value={currentTheme === 'dark' ? '#0a0a0a' : '#ffffff'} 
                  />
                  <ColorInput 
                    colorKey="surface-secondary" 
                    label="Secundaria" 
                    value={currentTheme === 'dark' ? '#151515' : '#f8f9fa'} 
                  />
                  <ColorInput 
                    colorKey="surface-tertiary" 
                    label="Terciaria" 
                    value={currentTheme === 'dark' ? '#202020' : '#f1f3f4'} 
                  />
                </div>
              </Card>

              {/* Text Colors */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Type className="w-4 h-4" />
                  Texto
                </h3>
                <div className="space-y-4">
                  <ColorInput 
                    colorKey="text-primary" 
                    label="Primario" 
                    value={currentTheme === 'dark' ? '#ffffff' : '#0a0a0a'} 
                  />
                  <ColorInput 
                    colorKey="text-secondary" 
                    label="Secundario" 
                    value={currentTheme === 'dark' ? '#b8b8b8' : '#6c757d'} 
                  />
                  <ColorInput 
                    colorKey="text-tertiary" 
                    label="Terciario" 
                    value={currentTheme === 'dark' ? '#6c757d' : '#adb5bd'} 
                  />
                </div>
              </Card>

              {/* Status Colors */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Estados</h3>
                <div className="space-y-4">
                  <ColorInput colorKey="status-error" label="Error" value="#ef4444" />
                  <ColorInput colorKey="status-success" label="Éxito" value="#22c55e" />
                  <ColorInput colorKey="status-warning" label="Advertencia" value="#f59e0b" />
                  <ColorInput colorKey="status-info" label="Info" value="#3b82f6" />
                </div>
              </Card>
            </div>
          </div>
        );

      case 'inputs':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Inputs</h1>
              <p className="text-text-secondary">
                Campos de entrada, selectores y controles de formulario.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Campos de Texto</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm font-medium mb-2">Campo básico</label>
                    <Input placeholder="Ingresa tu texto aquí..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Campo con glassmorphism</label>
                    <Input className="glassmorphism-input" placeholder="Campo con efecto glassmorphism" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'buttons':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Buttons</h1>
              <p className="text-text-secondary">
                Botones y elementos interactivos del sistema.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Variantes de Botones</h3>
                <div className="flex flex-wrap gap-4">
                  <Button variant="default">Primario</Button>
                  <Button variant="secondary">Secundario</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Destructivo</Button>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'cards':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Cards</h1>
              <p className="text-text-secondary">
                Contenedores y tarjetas para organizar contenido.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Card Básica</h3>
                <p className="text-text-secondary">
                  Esta es una tarjeta básica con el estilo del sistema de diseño.
                </p>
              </Card>

              <Card className="p-6 glassmorphism">
                <h3 className="text-lg font-semibold mb-4">Card con Glassmorphism</h3>
                <p className="text-text-secondary">
                  Tarjeta con efecto glassmorphism para elementos destacados.
                </p>
              </Card>
            </div>
          </div>
        );

      case 'preview':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-text-primary">Vista Global del Sistema</h1>
              <p className="text-text-secondary">
                Panorama completo de todos los componentes y elementos del design system.
              </p>
            </div>

            <div className="grid gap-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Estado Actual</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-status-success" />
                    <span>Dark mode implementado correctamente</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Loader className="w-5 h-5 text-status-warning animate-spin" />
                    <span>Migrando sistema DocsTab avanzado...</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-status-info" />
                    <span>Pendiente: Componentes creativos de hunt-tickets-nextjs</span>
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
        <h1 className="text-3xl font-bold text-text-primary">Media</h1>
        <p className="text-text-secondary">
          Componentes multimedia y visualización avanzada.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Image className="w-5 h-5" />
            Apple Wallet Preview
          </h3>
          <p className="text-text-secondary mb-4">
            Vista previa realista de un ticket estilo Apple Wallet con QR code animado, código de barras y glassmorphism.
          </p>
          <div className="flex justify-center">
            <div className="max-w-xs">
              <div className="p-4 bg-surface-elevated rounded-lg">
                <p className="text-center text-sm text-text-secondary mb-4">
                  Componente AppleWalletPreview migrado de hunt-tickets-nextjs
                </p>
                <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-black rounded-xl flex items-center justify-center border border-white/20">
                  <div className="text-center text-white/60">
                    <div className="text-2xl mb-2">🎫</div>
                    <div className="text-sm">Apple Wallet</div>
                    <div className="text-xs">Preview Component</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const OverlaysContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Overlays</h1>
        <p className="text-text-secondary">
          Fondos animados y efectos de glassmorphism.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Fondos Animados</h3>
          <div className="space-y-4">
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">AnimatedBlueBackground</h4>
              <p className="text-sm text-text-secondary">
                Fondo animado azul con efectos de partículas y gradientes dinámicos.
              </p>
            </div>
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">RaycastRedBlueBackground</h4>
              <p className="text-sm text-text-secondary">
                Fondo estilo Raycast con efectos rojo-azul y animaciones complejas.
              </p>
            </div>
            <div className="p-4 bg-surface-secondary rounded-lg">
              <h4 className="font-medium mb-2">GlassMorphismOverlay</h4>
              <p className="text-sm text-text-secondary">
                Overlay con efecto glassmorphism para contenido elevado.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const InteractiveContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Interactive</h1>
        <p className="text-text-secondary">
          Elementos interactivos y animaciones avanzadas.
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Loading Spinner
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-4 h-4 border-2 border-text-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Small (sm)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 border-2 border-text-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Medium (md)</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-2 border-text-secondary border-t-status-info rounded-full animate-spin"></div>
              <span className="text-sm">Large (lg)</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const SecurityContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Security</h1>
        <p className="text-text-secondary">
          Componentes de seguridad y autenticación.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5" />
          <span className="font-medium">Próximamente</span>
        </div>
        <p className="text-text-secondary">
          Componentes de autenticación y seguridad serán migrados desde hunt-admin-panel.
        </p>
      </Card>
    </div>
  );

  const EventsContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Events</h1>
        <p className="text-text-secondary">
          Componentes específicos para eventos y tickets.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5" />
          <span className="font-medium">Componentes Hunt Tickets</span>
        </div>
        <p className="text-text-secondary">
          Componentes específicos para la gestión de eventos y tickets de Hunt serán migrados.
        </p>
      </Card>
    </div>
  );

  const NotificationsContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Notifications</h1>
        <p className="text-text-secondary">
          Sistema de notificaciones y alertas.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5" />
          <span className="font-medium">Sistema de Notificaciones</span>
        </div>
        <p className="text-text-secondary">
          Componentes de notificaciones toast, banners y alertas serán migrados.
        </p>
      </Card>
    </div>
  );

  const FeedbackContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Feedback</h1>
        <p className="text-text-secondary">
          Componentes de retroalimentación y estados.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">Estados y Alertas</span>
        </div>
        <p className="text-text-secondary">
          Componentes de alertas, mensajes de error y confirmación serán migrados.
        </p>
      </Card>
    </div>
  );

  const DataContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Data Display</h1>
        <p className="text-text-secondary">
          Componentes para visualización de datos.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Table className="w-5 h-5" />
          <span className="font-medium">Tablas y Listas</span>
        </div>
        <p className="text-text-secondary">
          Componentes avanzados de tablas, listas y visualización de datos serán migrados.
        </p>
      </Card>
    </div>
  );

  const NavigationContent = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-text-primary">Navigation</h1>
        <p className="text-text-secondary">
          Componentes de navegación y menús.
        </p>
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <ToggleLeft className="w-5 h-5" />
          <span className="font-medium">Menús y Navegación</span>
        </div>
        <p className="text-text-secondary">
          Componentes de navegación, menús laterales y breadcrumbs serán migrados.
        </p>
      </Card>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {renderSection()}
    </div>
  );
}