'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowUp, Eye, EyeOff, Monitor, Smartphone } from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { MonoLabel } from '@/components/site/primitives'
import { workspaceSections } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'

const templates = ['Monolith', 'Split', 'Gallery'] as const
const accents = ['var(--signal)', 'var(--flare)', 'var(--foreground)']

export default function PresentationPage() {
  const [template, setTemplate] = useState<(typeof templates)[number]>('Monolith')
  const [accent, setAccent] = useState(accents[0])
  const [title, setTitle] = useState('Acme Rebrand')
  const [tagline, setTagline] = useState('A brand built to last.')
  const [phone, setPhone] = useState(false)
  const [sections, setSections] = useState(workspaceSections.map((s) => ({ ...s, visible: true })))

  function toggle(id: string) {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)))
  }

  function moveUp(index: number) {
    setSections((prev) => {
      const next = [...prev]
      ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
      return next
    })
  }

  const field =
    'w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none focus:border-signal/60'

  return (
    <DashboardShell>
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4">
          <Link
            href="/dashboard/projects/acme-rebrand"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Back to workspace
          </Link>
          <h1 className="intro text-4xl font-medium tracking-tight md:text-5xl">
            Presentation <span className="text-gradient">builder.</span>
          </h1>
        </header>

        <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
          <aside className="flex flex-col gap-6 rounded-2xl border border-border bg-card/70 p-5 backdrop-blur">
            <div className="flex flex-col gap-2">
              <MonoLabel>Template</MonoLabel>
              <div className="grid grid-cols-3 gap-2">
                {templates.map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={template === name}
                    onClick={() => setTemplate(name)}
                    className={cn(
                      'rounded-xl border px-2 py-2.5 text-xs',
                      template === name ? 'border-signal/60 bg-secondary' : 'border-border text-muted-foreground',
                    )}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <MonoLabel>Accent colour</MonoLabel>
              <div className="flex gap-3">
                {accents.map((color, i) => (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Accent colour ${i + 1}`}
                    aria-pressed={accent === color}
                    onClick={() => setAccent(color)}
                    style={{ background: color }}
                    className={cn('size-8 rounded-full', accent === color && 'ring-2 ring-ring ring-offset-4 ring-offset-card')}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <MonoLabel>Cover</MonoLabel>
              <input aria-label="Cover title" value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
              <input aria-label="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} className={field} />
            </div>

            <div className="flex flex-col gap-2">
              <MonoLabel>Sections</MonoLabel>
              {sections.map((section, i) => (
                <div key={section.id} className="flex items-center gap-1 rounded-xl border border-border px-3 py-2">
                  <span className={cn('flex-1 truncate text-sm', !section.visible && 'text-muted-foreground line-through')}>
                    {section.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Move ${section.name} up`}
                    disabled={i === 0}
                    onClick={() => moveUp(i)}
                    className="p-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
                  >
                    <ArrowUp className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${section.visible ? 'Hide' : 'Show'} ${section.name}`}
                    onClick={() => toggle(section.id)}
                    className="p-1.5 text-muted-foreground hover:text-foreground"
                  >
                    {section.visible ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                  </button>
                </div>
              ))}
            </div>
          </aside>

          <section aria-label="Live preview" className="flex min-w-0 flex-col gap-4">
            <div className="flex items-center justify-between">
              <MonoLabel>Live preview</MonoLabel>
              <button
                type="button"
                onClick={() => setPhone(!phone)}
                className="inline-flex items-center gap-2 rounded-full border border-input px-4 py-2 text-xs"
              >
                {phone ? <Monitor className="size-4" /> : <Smartphone className="size-4" />}
                {phone ? 'Desktop view' : 'Phone view'}
              </button>
            </div>

            <div
              className={cn(
                'mx-auto w-full overflow-hidden rounded-3xl border border-border bg-background transition-all duration-500',
                phone && 'max-w-xs',
              )}
            >
              <div className={cn('grid', template === 'Split' && !phone && 'grid-cols-2')}>
                <div
                  style={{ background: accent }}
                  className={cn(
                    'flex flex-col justify-end p-8 text-primary-foreground transition-colors duration-500',
                    template === 'Monolith' ? 'min-h-80' : 'min-h-56',
                  )}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em]">{title}</p>
                  <p className="mt-3 break-words text-3xl font-medium leading-tight tracking-tight">{tagline}</p>
                </div>

                <div className={cn('grid content-start gap-3 p-5', template === 'Gallery' && !phone && 'grid-cols-3')}>
                  {sections
                    .filter((s) => s.visible)
                    .map((s) => (
                      <div key={s.id} className="rounded-xl border border-border bg-card/70 p-4">
                        <p className="text-sm font-medium">{s.name}</p>
                        <MonoLabel className="mt-1 block">{s.files.length} files</MonoLabel>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </DashboardShell>
  )
}