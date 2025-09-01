# Hunt Design System

Sistema de diseño unificado para el ecosistema Hunt Tickets que centraliza todos los componentes, tokens de diseño y patrones de UI.

## 🎯 Propósito

Este design system consolida la estética y componentes de:
- `hunt-admin-panel` - Sistema de diseño avanzado
- `hunt-tickets-nextjs` - Componentes creativos y animaciones
- `hunt-producer` - Herramientas de producción
- `hunt-invoice` - Sistema de facturación

## 📁 Estructura

```
src/design-system/
├── tokens/                 # Design tokens
│   ├── colors.ts          # Sistema de colores unificado
│   ├── typography.ts      # Escalas tipográficas
│   ├── spacing.ts         # Espaciado y border radius
│   ├── animations.ts      # Keyframes y transiciones
│   └── index.ts          # Exportación consolidada
├── components/
│   ├── foundations/       # Componentes base
│   │   ├── Button.tsx    # Sistema completo de botones
│   │   ├── Card.tsx      # Tarjetas y contenedores
│   │   ├── Input.tsx     # Campos de entrada
│   │   └── index.ts
│   └── creative/         # Componentes creativos (existing)
└── index.ts              # Exportación principal
```

## 🎨 Design Tokens

### Colores

#### Superficie (Surface)
```typescript
--surface-primary: #0a0a0a    // Fondo principal
--surface-secondary: #151515  // Fondo secundario  
--surface-tertiary: #202020   // Fondo terciario
--surface-elevated: #151515   // Elementos elevados
```

#### Texto
```typescript
--text-primary: #ffffff       // Texto principal
--text-secondary: #b8b8b8     // Texto secundario
--text-tertiary: #6c757d      // Texto terciario
--text-inverse: #0a0a0a       // Texto inverso
```

#### Interactividad
```typescript
--interactive-primary: #ffffff     // Elemento primario
--interactive-secondary: #202020   // Elemento secundario
--interactive-hover: #2a2a2a       // Estado hover
--interactive-active: #404040      // Estado activo
```

#### Estados
```typescript
--status-error: #ef4444       // Error
--status-success: #22c55e     // Éxito
--status-warning: #f59e0b     // Advertencia
--status-info: #3b82f6        // Información
```

### Tipografía

Basado en **Source Sans 3** como fuente principal:

```typescript
// Escalas de tamaño
caption: 14px / 16px (light)
body: 18px / 20px (light) 
heading-3: 18px / 20px (semibold)
heading-2: 22px / 24px (semibold)
heading-1: 32px / 36px (semibold)
```

### Espaciado

Sistema basado en múltiplos de 4px:

```typescript
xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px
```

### Animaciones

#### Duraciones
```typescript
fast: 100ms, normal: 200ms, slow: 300ms
```

#### Easings
```typescript
smooth: cubic-bezier(0.4, 0, 0.2, 1)
bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55)
spring: cubic-bezier(0.34, 1.56, 0.64, 1)
```

## 🧩 Componentes Base

### Button

Botón altamente configurable con 8 variantes, múltiples tamaños y efectos:

```tsx
import { Button } from '@/design-system';

// Variantes principales
<Button variant="default">Primario</Button>
<Button variant="secondary">Secundario</Button>
<Button variant="outline">Contorno</Button>
<Button variant="ghost">Fantasma</Button>

// Variantes creativas
<Button variant="glass">Cristal</Button>
<Button variant="gradient">Degradado</Button>
<Button variant="glow">Brillo</Button>

// Tamaños
<Button size="sm">Pequeño</Button>
<Button size="md">Mediano</Button>
<Button size="lg">Grande</Button>
<Button size="xl">Extra Grande</Button>

// Efectos interactivos
<Button effect="float">Flotante</Button>
<Button effect="glow">Brillo</Button>
<Button effect="pulse">Pulso</Button>

// Con iconos y estados
<Button leftIcon={<Star />} loading>
  Cargando...
</Button>
```

### Card

Sistema de tarjetas flexible con múltiples variantes:

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/design-system';

// Variantes
<Card variant="default">Básica</Card>
<Card variant="glass">Cristal</Card>
<Card variant="elevated">Elevada</Card>
<Card variant="interactive">Interactiva</Card>

// Estructura completa
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descripción</CardDescription>
  </CardHeader>
  <CardContent>
    Contenido de la tarjeta
  </CardContent>
</Card>
```

### Input

Sistema de campos de entrada con validación y estados:

```tsx
import { Input, Textarea } from '@/design-system';

// Input básico
<Input placeholder="Ingresa texto..." />

// Con etiqueta y validación
<Input 
  label="Email"
  required
  error="Email inválido"
  leftIcon={<Mail />}
/>

// Variantes
<Input variant="glass" />
<Input variant="outline" />
<Input variant="ghost" />

// Textarea
<Textarea 
  label="Mensaje"
  helperText="Máximo 500 caracteres"
/>
```

## 🎨 Componentes Creativos

### SpotlightCard
Tarjeta interactiva con efecto spotlight que sigue el cursor.

### MetalButton  
Botón con estilo metálico skeuomórfico.

### LiquidGlassButton
Botón con efectos de vidrio líquido usando filtros SVG.

### RainbowButton
Botones con gradientes arcoíris animados (3 variantes).

### BorderBeam
Efectos de borde animados (4 variantes).

### GridMotion
Grid interactivo con efectos parallax usando GSAP.

## 💻 Instalación y Uso

### Importación Individual
```tsx
import { Button, Card, Input } from '@/design-system/components/foundations';
import { SpotlightCard, MetalButton } from '@/design-system/components/creative';
```

### Importación Completa
```tsx
import { Button, Card, Input, SpotlightCard } from '@/design-system';
```

### Tokens de Diseño
```tsx
import { colors, typography, spacing } from '@/design-system/tokens';
```

## 🔧 Configuración

### Tailwind CSS

El sistema está integrado con Tailwind CSS 4:

```typescript
// tailwind.config.ts
import { colors, spacing, animations } from './src/design-system/tokens';

export default {
  theme: {
    extend: {
      colors: colors.semantic,
      spacing: spacing.semantic,
      keyframes: animations.keyframes,
    }
  }
}
```

### CSS Variables

Todas las variables CSS están disponibles globalmente:

```css
/* Automáticamente disponibles */
.my-component {
  background: var(--surface-primary);
  color: var(--text-primary);
  padding: var(--spacing-md);
}
```

## 📱 Responsive Design

Todos los componentes incluyen breakpoints responsive:

```tsx
<Button className="w-full md:w-auto">
  Responsive Button
</Button>
```

## 🌙 Dark Mode

El sistema está diseñado dark-first con soporte completo para dark mode:

```tsx
// Automáticamente adapta al tema
<Card>El contenido adapta automáticamente</Card>
```

## 🚀 Próximos Pasos

- [ ] Migración completa desde hunt-admin-panel
- [ ] Componentes de navegación avanzada  
- [ ] Sistema de modales y overlays
- [ ] Componentes de formulario avanzados
- [ ] Visualización de datos
- [ ] Sistema de notificaciones

## 📄 Documentación Completa

Visita `/documentation` en la aplicación para ver todos los componentes en acción con ejemplos interactivos.

---

**Hunt Design System** - Centralizando la experiencia visual del ecosistema Hunt Tickets.