'use client'

import { useRef, type CSSProperties } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { SlabStack } from './slab-stack'
import { useScrollProgress } from '@/hooks/use-scroll-progress'

const stagger = (index: number) => ({ '--i': index }) as CSSProperties

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useScrollProgress(ref, { mode: 'exit' })

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden">
      <OrbitLines />

      <div className="relative mx-auto grid max-w-7xl items-center gap-4 px-6 pt-20 pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-10 lg:pt-32 lg:pb-32">
        <div className="order-1 -mb-16 lg:order-2 lg:mb-0">
          <SlabStack />
        </div>

        <div className="hero-copy relative z-10 order-2 flex flex-col gap-8 lg:order-1">
          <p
            className="intro inline-flex w-fit items-center gap-3 rounded-full border border-border bg-card/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/80 backdrop-blur"
            style={stagger(0)}
          >
            <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
            Brand identity delivery platform
          </p>

          <h1
            id="hero-title"
            className="text-balance text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            <span className="intro block" style={stagger(1)}>
              The handover
            </span>
            <span className="intro block" style={stagger(2)}>
              your brand <span className="text-gradient">deserves.</span>
            </span>
          </h1>

          <p
            className="intro max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
            style={stagger(3)}
          >
            Brandi-real turns scattered files into one polished delivery. Organise every deliverable, build a client-ready
            presentation, and share the whole brand behind a single protected link.
          </p>

          <div className="intro flex flex-col gap-3 sm:flex-row" style={stagger(4)}>
            <a
              href="#start"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Create your workspace
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#present"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-input bg-card/60 px-7 py-4 font-medium backdrop-blur transition-colors hover:bg-secondary"
            >
              <Play aria-hidden className="size-4 fill-current" />
              See a live presentation
            </a>
          </div>

          <p
            className="intro font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground"
            style={stagger(5)}
          >
            Free to start <span aria-hidden className="px-2 text-line">/</span> No card required{' '}
            <span aria-hidden className="px-2 text-line">/</span> Unlimited client viewers
          </p>
        </div>
      </div>

      <div
        aria-hidden
        className="intro absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        style={stagger(7)}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_ease-in-out_infinite] bg-signal" />
        </span>
      </div>
    </section>
  )
}

function OrbitLines() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g className="orbit">
        <ellipse cx="760" cy="380" rx="620" ry="210" stroke="var(--line)" vectorEffect="non-scaling-stroke" transform="rotate(-14 760 380)" />
      </g>
      <ellipse cx="760" cy="420" rx="520" ry="320" stroke="var(--border)" vectorEffect="non-scaling-stroke" transform="rotate(18 760 420)" />
      <line x1="0" y1="640" x2="1200" y2="520" stroke="var(--border)" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
