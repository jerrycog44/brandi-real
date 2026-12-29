import type { CSSProperties } from 'react'

const LAYERS = 7

const slabs = [
  { label: 'Logos', meta: '14 files', color: 'var(--card)', ink: 'var(--foreground)' },
  { label: 'Colour', meta: '6 swatches', color: 'var(--signal)', ink: 'var(--background)' },
  { label: 'Typography', meta: '2 families', color: 'var(--flare)', ink: 'var(--background)' },
  { label: 'Mockups', meta: '24 files', color: 'var(--foreground)', ink: 'var(--background)' },
  { label: 'Guidelines', meta: '48 pages', color: 'var(--muted-foreground)', ink: 'var(--background)' },
]

/** An exploded, layered view of one brand package. Spreads apart as the hero scrolls (via inherited --p). */
export function SlabStack() {
  return (
    <div className="slab-scene" role="img" aria-label="Exploded diagram of a brand package: logos, colour, typography, mockups and guidelines stacked as layers">
      <div className="slab-stack">
        {slabs.map((slab, index) => (
          <div key={slab.label} className="slab" style={{ '--i': index } as CSSProperties}>
            <div className="slab-enter">
              <div className="slab-body">
                {Array.from({ length: LAYERS }, (_, layer) => {
                  const isTop = layer === LAYERS - 1
                  const depth = 42 + layer * 6
                  return (
                    <div
                      key={layer}
                      className={isTop ? 'slab-layer slab-face' : 'slab-layer'}
                      style={
                        {
                          '--k': layer,
                          background: isTop
                            ? `linear-gradient(135deg, color-mix(in oklch, ${slab.color} 82%, white), ${slab.color} 45%, color-mix(in oklch, ${slab.color} 72%, black))`
                            : `color-mix(in oklch, ${slab.color} ${depth}%, black)`,
                        } as CSSProperties
                      }
                    >
                      {isTop ? (
                        <div
                          className="relative z-10 flex h-full flex-col justify-between p-[7%] font-mono uppercase"
                          style={{ color: slab.ink }}
                        >
                          <div className="flex items-center justify-between text-[clamp(7px,0.8vw,10px)] tracking-[0.2em]">
                            <span>{slab.label}</span>
                            <span className="opacity-70">{slab.meta}</span>
                          </div>
                          <div className="flex items-end justify-between">
                            <span className="h-px w-1/3 opacity-50" style={{ background: slab.ink }} />
                            <span className="size-[clamp(6px,0.7vw,9px)] rounded-full border opacity-70" style={{ borderColor: slab.ink }} />
                          </div>
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
