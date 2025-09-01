"use client"

import { useEffect, useRef, ReactNode } from 'react'
import { gsap } from 'gsap'
import { cn } from "@/lib/utils"

interface GridMotionProps {
  className?: string;
  centerContent?: ReactNode;
  images?: string[];
  texts?: ReactNode[];
  rows?: number;
  cols?: number;
  motionIntensity?: number;
  backgroundColor?: string;
}

const defaultEventImages = [
  "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3",
];

const defaultTexts = [
  <div key="brand-1" className="text-center">
    <div className="text-2xl font-black">NOXGLASS</div>
    <div className="text-sm opacity-80">UI Library</div>
  </div>,
  <div key="creative" className="text-center">
    <div className="text-lg font-bold">🎨</div>
    <div className="text-xs">Creative</div>
  </div>,
  <div key="interactive" className="text-center">
    <div className="text-lg font-bold">⚡</div>
    <div className="text-xs">Interactive</div>
  </div>,
  <div key="motion" className="text-center">
    <div className="text-lg font-bold">🌊</div>
    <div className="text-xs">Motion</div>
  </div>,
  <div key="components" className="text-center">
    <div className="text-lg font-bold">🔧</div>
    <div className="text-xs">Components</div>
  </div>,
  <div key="brand-2" className="text-center">
    <div className="text-xl font-black">DESIGN</div>
    <div className="text-xs opacity-80">System</div>
  </div>,
];

export function GridMotion({ 
  className, 
  centerContent,
  images = defaultEventImages,
  texts = defaultTexts,
  rows = 4,
  cols = 7,
  motionIntensity = 300,
  backgroundColor = "bg-black"
}: GridMotionProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<(HTMLDivElement | null)[]>([])
  const mouseXRef = useRef(typeof window !== 'undefined' ? window.innerWidth / 2 : 0)

  // Combine images and texts alternately
  const combinedItems: (string | ReactNode)[] = [];
  const totalItems = rows * cols;
  
  for (let i = 0; i < totalItems; i++) {
    if (i % 3 === 0) {
      // Every 3rd item, use text
      combinedItems.push(texts[i % texts.length]);
    } else {
      // Use image
      combinedItems.push(images[i % images.length]);
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    gsap.ticker.lagSmoothing(0)

    const handleMouseMove = (e: MouseEvent) => {
      mouseXRef.current = e.clientX
    }

    const updateMotion = () => {
      const maxMoveAmount = motionIntensity
      const baseDuration = 0.8
      const inertiaFactors = [0.6, 0.4, 0.3, 0.2]

      rowRefs.current.forEach((row, index) => {
        if (row) {
          const direction = index % 2 === 0 ? 1 : -1
          const moveAmount = ((mouseXRef.current / window.innerWidth) * maxMoveAmount - maxMoveAmount / 2) * direction

          gsap.to(row, {
            x: moveAmount,
            duration: baseDuration + inertiaFactors[index % inertiaFactors.length],
            ease: 'power3.out',
            overwrite: 'auto',
          })
        }
      })
    }

    const removeAnimationLoop = gsap.ticker.add(updateMotion)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      removeAnimationLoop()
    }
  }, [motionIntensity])

  return (
    <div className={cn("h-full w-full overflow-hidden", className)} ref={gridRef}>
      <section className={cn("relative flex h-screen w-full items-center justify-center overflow-hidden", backgroundColor)}>
        
        {/* Center content */}
        {centerContent && (
          <div className="absolute z-50 text-center">
            {centerContent}
          </div>
        )}

        {/* Default center content */}
        {!centerContent && (
          <div className="absolute z-50 text-center">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tight">
              noxglass.
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light">
              UI Component Library
            </p>
          </div>
        )}

        {/* Motion grid */}
        <div 
          className="relative z-10 flex-none grid h-[150vh] w-[150vw] gap-4 -rotate-15 origin-center"
          style={{
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            gridTemplateColumns: '100%'
          }}
        >
          {[...Array(rows)].map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid gap-4 will-change-transform will-change-filter"
              style={{
                gridTemplateColumns: `repeat(${cols}, 1fr)`
              }}
              ref={(el) => { rowRefs.current[rowIndex] = el; }}
            >
              {[...Array(cols)].map((_, itemIndex) => {
                const content = combinedItems[rowIndex * cols + itemIndex]
                return (
                  <div key={itemIndex} className="relative">
                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-gray-900/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white shadow-2xl hover:bg-gray-800/60 transition-all duration-300 aspect-square">
                      {typeof content === 'string' ? (
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-80 hover:opacity-100 transition-opacity duration-300"
                          style={{
                            backgroundImage: `url(${content})`,
                          }}
                        />
                      ) : (
                        <div className="p-2 text-center z-10 relative">
                          {content}
                        </div>
                      )}
                      {/* Overlay for better readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// Preset configurations
export const HuntGridMotion = (props: Omit<GridMotionProps, 'texts' | 'centerContent'>) => (
  <GridMotion
    {...props}
    texts={[
      <div key="hunt-1" className="text-center">
        <div className="text-2xl font-black">HUNT</div>
        <div className="text-sm opacity-80">Events</div>
      </div>,
      <div key="concerts" className="text-center">
        <div className="text-lg font-bold">🎵</div>
        <div className="text-xs">Concerts</div>
      </div>,
      <div key="tickets" className="text-center">
        <div className="text-lg font-bold">🎟️</div>
        <div className="text-xs">Tickets</div>
      </div>,
      <div key="live" className="text-center">
        <div className="text-lg font-bold">🔴</div>
        <div className="text-xs">Live</div>
      </div>,
    ]}
    centerContent={
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-black text-white mb-4 tracking-tight">
          hunt.
        </h1>
        <p className="text-xl md:text-2xl text-white/80 font-light">
          Discover unique events
        </p>
      </div>
    }
  />
)