import type { CSSProperties, ReactNode } from 'react'
import Link from 'next/link'
import { Logo, MonoLabel } from '@/components/site/primitives'

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

type AuthShellProps = {
  eyebrow: string
  title: ReactNode
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

export function AuthShell({ eyebrow, title, subtitle, children, footer }: AuthShellProps) {
  return (
    <main className="relative grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <aside className="blueprint relative hidden overflow-hidden border-r border-border lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-signal/15 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-40 size-[30rem] rounded-full bg-flare/15 blur-[120px]" />

        <Link href="/" aria-label="Brandi-real home" className="relative z-10 w-fit">
          <Logo />
        </Link>

        <div className="relative z-10 flex flex-col gap-7">
          <p
            className="intro inline-flex w-fit items-center gap-3 rounded-full border border-border bg-card/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/80 backdrop-blur"
            style={stagger(0)}
          >
            <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
            Secure workspace access
          </p>
          <h2 className="intro text-balance text-5xl font-medium leading-[0.98] tracking-tight xl:text-6xl" style={stagger(1)}>
            Every brand,
            <br />
            <span className="text-gradient">delivered.</span>
          </h2>
          <p className="intro max-w-sm text-pretty leading-relaxed text-muted-foreground" style={stagger(2)}>
            Organise deliverables, build the presentation and share one protected link with your client.
          </p>
        </div>

        <div className="intro relative z-10 flex items-center gap-6" style={stagger(3)}>
          <MonoLabel>Free to start</MonoLabel>
          <span aria-hidden className="h-px w-8 bg-line" />
          <MonoLabel>No card required</MonoLabel>
        </div>
      </aside>

      <section className="relative flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <Link href="/" aria-label="Brandi-real home" className="mb-10 block w-fit lg:hidden">
            <Logo />
          </Link>

          <div className="intro rounded-3xl border border-border bg-card/70 p-8 backdrop-blur-xl sm:p-10" style={stagger(1)}>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              <span aria-hidden className="h-px w-6 bg-signal" />
              {eyebrow}
            </p>
            <h1 className="mt-5 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>

          <p className="intro mt-6 text-center text-sm text-muted-foreground" style={stagger(2)}>
            {footer}
          </p>
        </div>
      </section>
    </main>
  )
}