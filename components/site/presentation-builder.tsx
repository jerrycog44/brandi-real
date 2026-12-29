'use client'

import { useState, type ReactNode } from 'react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { Reveal } from '@/components/motion/reveal'
import {
  accents,
  coverStyles,
  templates,
  type AccentId,
  type CoverStyle,
  type TemplateId,
} from '@/lib/site-content'
import { cn } from '@/lib/utils'

export function PresentationBuilder() {
  const [template, setTemplate] = useState<TemplateId>('index')
  const [cover, setCover] = useState<CoverStyle>('full')
  const [accent, setAccent] = useState<AccentId>('signal')
  const accentValue = accents.find((item) => item.id === accent)?.value ?? 'var(--signal)'

  return (
    <section id="present" aria-labelledby="present-title" className="border-t border-border py-24 lg:py-36">
      <Container>
        <SectionHeading
          id="present-title"
          eyebrow="Presentation builder"
          title={
            <>
              Templates to start. <span className="text-muted-foreground">Total control to finish.</span>
            </>
          }
          description="Browse free presentation templates, then customise layouts, covers, colours and section order. Try it below."
        />

        <Reveal className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-[320px_1fr]">
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6">
            <ControlGroup label="Template">
              <div className="grid gap-2">
                {templates.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={template === item.id}
                    onClick={() => setTemplate(item.id)}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors',
                      template === item.id
                        ? 'border-signal bg-secondary'
                        : 'border-border hover:border-input hover:bg-secondary/60',
                    )}
                  >
                    <span className="text-sm font-medium">{item.name}</span>
                    <MonoLabel>{item.note}</MonoLabel>
                  </button>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup label="Cover">
              <div className="grid grid-cols-2 gap-1 rounded-full border border-border p-1">
                {coverStyles.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={cover === item.id}
                    onClick={() => setCover(item.id)}
                    className={cn(
                      'rounded-full py-2 text-sm transition-colors',
                      cover === item.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </ControlGroup>

            <ControlGroup label="Accent">
              <div className="flex gap-3">
                {accents.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={accent === item.id}
                    onClick={() => setAccent(item.id)}
                    className={cn(
                      'size-9 rounded-full border-2 ring-offset-2 ring-offset-card transition',
                      accent === item.id ? 'border-card ring-2 ring-foreground' : 'border-card hover:scale-110',
                    )}
                    style={{ background: item.value }}
                  >
                    <span className="sr-only">{item.name} accent</span>
                  </button>
                ))}
              </div>
            </ControlGroup>
          </div>

          <div className="blueprint relative overflow-hidden rounded-2xl border border-border bg-card/40 p-4 md:p-10">
            <div className="mb-4 flex items-center justify-between">
              <MonoLabel>Live preview</MonoLabel>
              <MonoLabel className="text-signal">
                {templates.find((item) => item.id === template)?.name} · {cover === 'full' ? 'Full bleed' : 'Split'}
              </MonoLabel>
            </div>
            <SlidePreview template={template} cover={cover} accent={accentValue} />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function ControlGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <MonoLabel>{label}</MonoLabel>
      {children}
    </div>
  )
}

const thumbLayouts: Record<TemplateId, string[]> = {
  monolith: ['col-span-6 row-span-2'],
  index: ['col-span-2', 'col-span-2', 'col-span-2', 'col-span-2', 'col-span-2', 'col-span-2'],
  gallery: ['col-span-4 row-span-2', 'col-span-2', 'col-span-2', 'col-span-3', 'col-span-3'],
}

function SlidePreview({ template, cover, accent }: { template: TemplateId; cover: CoverStyle; accent: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          'relative grid aspect-[16/8] overflow-hidden rounded-xl border border-border bg-background transition-all duration-700',
          cover === 'split' ? 'grid-cols-2' : 'grid-cols-1',
        )}
      >
        <div
          className="relative flex flex-col justify-end gap-2 p-5 transition-colors duration-700 md:p-8"
          style={{ background: `color-mix(in oklch, ${accent} 88%, var(--background))` }}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/70">Acme · Rebrand 2027</span>
          <span className="text-balance text-2xl font-semibold leading-none tracking-tight text-background md:text-4xl">
            A brand built to last.
          </span>
        </div>
        {cover === 'split' ? (
          <div className="flex flex-col justify-center gap-3 p-5 md:p-8">
            <span className="h-2 w-3/4 rounded-full bg-line" />
            <span className="h-2 w-1/2 rounded-full bg-line" />
            <span className="h-2 w-2/3 rounded-full bg-line" />
            <span className="mt-2 size-10 rounded-full" style={{ background: accent }} />
          </div>
        ) : null}
        <Callout className="right-4 top-4">Cover</Callout>
      </div>

      <div className="relative grid auto-rows-[56px] grid-cols-6 gap-3 md:auto-rows-[72px]">
        {thumbLayouts[template].map((span, index) => (
          <div
            key={`${template}-${index}`}
            className={cn(
              'intro relative flex items-end overflow-hidden rounded-lg border border-border bg-card p-2',
              span,
            )}
            style={{ '--i': index } as React.CSSProperties}
          >
            <span
              className="absolute left-2 top-2 size-3 rounded-sm"
              style={{ background: index === 0 ? accent : 'var(--line)' }}
            />
            <span className="h-1.5 w-1/2 rounded-full bg-line" />
          </div>
        ))}
        <Callout className="-top-3 left-3">Layout</Callout>
      </div>
    </div>
  )
}

function Callout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'absolute z-10 flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground backdrop-blur',
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-signal" />
      {children}
    </span>
  )
}
