import { ArrowUpRight } from 'lucide-react'
import { Container, Logo, MonoLabel } from './primitives'
import { Reveal } from '@/components/motion/reveal'
import { footerColumns } from '@/lib/site-content'

export function ClosingCta() {
  return (
    <section id="start" aria-labelledby="start-title" className="border-t border-border py-24 lg:py-36">
      <Container>
        <Reveal className="blueprint relative flex flex-col items-start gap-10 overflow-hidden rounded-3xl border border-border bg-card/40 p-8 md:p-16">
          <MonoLabel className="text-signal">Free to start</MonoLabel>
          <h2
            id="start-title"
            className="max-w-4xl text-balance text-5xl font-medium leading-[0.98] tracking-tight md:text-7xl"
          >
            Deliver the brand, <span className="text-gradient">not a folder.</span>
          </h2>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Set up your first workspace in minutes. Bring the files you already have — Brandi-real does the rest.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#start"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Create your workspace
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#present"
              className="inline-flex items-center justify-center rounded-full border border-input px-7 py-4 font-medium transition-colors hover:bg-secondary"
            >
              Browse templates
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-16">
      <Container className="flex flex-col gap-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              The presentation, management and delivery platform for brand identity designers.
            </p>
          </div>
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <MonoLabel>{column.title}</MonoLabel>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <MonoLabel>© 2026 Brandi-real</MonoLabel>
          <MonoLabel>Made for people who make brands</MonoLabel>
        </div>
      </Container>
    </footer>
  )
}
