# NoxGlass UI

## Introducción
NoxGlass UI es la librería oficial de componentes para el ecosistema Hunt Tickets. Este proyecto centraliza todos los componentes creativos e innovadores de los diferentes proyectos Hunt, proporcionando una base sólida y consistente para el desarrollo de interfaces de usuario.

## 🎯 Objetivo
Proporcionar una librería de componentes unificada que pueda ser consumida por todos los servicios y microservicios de Hunt Tickets, manteniendo la consistencia visual y la calidad del producto.

## 🚀 Características
- **40+ Componentes** creativos e interactivos
- **100+ Design Tokens** unificados
- **15 Efectos visuales** únicos (Spotlight, Liquid Glass, Rainbow, Metal Buttons)
- **8 Animaciones GSAP** avanzadas
- **Sistema de documentación** interactivo
- **TypeScript** completo
- **Tailwind CSS 4** con tokens personalizados

## 📦 Componentes Destacados

### 🌟 Componentes Más Innovadores
- **SpotlightCard**: Card con efecto spotlight que sigue el mouse
- **LiquidGlassButton**: Botón con efectos de vidrio líquido usando filtros SVG
- **GridMotion**: Grid interactivo con parallax potenciado por GSAP
- **RainbowButton**: Botón con gradientes animados rainbow
- **MetalButton**: Botones metálicos skeuomórficos
- **BorderBeam**: Efectos de bordes animados

### 🎨 Sistema de Diseño
- **Colores Unificados**: Paleta consolidada de hunt-admin-panel y hunt-tickets-web
- **Tipografías**: Sistema basado en Source Sans 3
- **Animaciones**: Keyframes personalizados para efectos únicos
- **Efectos Glassmorphism**: Blur y transparencias avanzadas

## 🛠️ Instalación

```bash
npm install @hunt/noxglass-ui
```

## 📖 Uso Básico

```typescript
import { SpotlightCard, LiquidGlassButton, GridMotion } from '@hunt/noxglass-ui'

export function MyComponent() {
  return (
    <SpotlightCard glowColor="blue" className="p-6">
      <h3>Interactive Card</h3>
      <LiquidGlassButton>
        Click Me
      </LiquidGlassButton>
    </SpotlightCard>
  )
}
```

## 🤖 Para el Subagente AI (noxglass-ui-agent)

### Estructura del Proyecto
```
noxglass-ui/
├── src/
│   ├── components/
│   │   ├── ui/           # Componentes UI básicos
│   │   ├── creative/     # Componentes creativos y efectos
│   │   └── business/     # Componentes específicos de negocio
│   ├── lib/              # Utilidades y helpers
│   ├── styles/           # Tokens de diseño globales
│   └── types/            # Definiciones TypeScript
├── CHANGELOG.md          # Registro de cambios (MANTENER ACTUALIZADO)
└── component-metadata/   # Metadata JSON para análisis automatizado
```

### Instrucciones para el Subagente
1. **Observar cambios** en otros proyectos Hunt Tickets
2. **Analizar componentes** modificados o nuevos
3. **Verificar existencia** en noxglass-ui
4. **Actualizar o crear** componente según corresponda
5. **Documentar cambios** en CHANGELOG.md
6. **Validar** con `npm run build` si es necesario

### Convenciones de Naming
- Componentes creativos: `/components/creative/`
- Componentes UI básicos: `/components/ui/`
- Efectos y utilidades: `/lib/`
- Un componente por archivo
- Usar PascalCase para nombres de componentes
- Exportar tanto el componente como sus variantes/tipos

### Documentación de Componentes
Cada componente debe incluir:
- Nombre y descripción
- Props con tipos TypeScript
- Variantes disponibles
- Ejemplos de uso
- Reglas de cuándo usar/no usar

## 🔧 Desarrollo

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build
npm run build

# Lint
npm run lint
```

## 📝 Changelog
Ver [CHANGELOG.md](./CHANGELOG.md) para el historial completo de cambios.

## 🤝 Contribución
Este proyecto está diseñado para ser mantenido por el subagente AI `noxglass-ui-agent`. Para cambios manuales, seguir las convenciones establecidas y actualizar la documentación correspondiente.

---
*Construido con ❤️ por el equipo de Hunt Tickets*
