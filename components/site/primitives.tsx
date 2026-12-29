import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span aria-hidden className="relative block size-8 overflow-hidden rounded-[9px] bg-foreground">
        <span className="absolute inset-x-0 top-0 h-2.5 bg-muted-foreground/70" />
      </span>
      <span className="text-xl font-semibold tracking-tight">brandi-real</span>
    </span>
  )
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-6 lg:px-10', className)}>{children}</div>
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground',
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-signal" />
      {children}
    </p>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, id, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('flex max-w-3xl flex-col gap-5', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
      ) : null}
    </Reveal>
  )
}

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground', className)}>
      {children}
    </span>
  )
}
