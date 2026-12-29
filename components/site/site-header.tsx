'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from './primitives'
import { navigation } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      progressRef.current?.style.setProperty('transform', `scaleX(${progress})`)
      setScrolled(window.scrollY > 12)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500',
        solid ? 'border-border bg-background/80 backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
        <Link href="/" aria-label="Brandi-real home" className="rounded-md focus-visible:outline-2">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#start"
            className="hidden rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground lg:inline-flex"
          >
            Sign in
          </a>
          <a
            href="#start"
            className="group hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Create workspace
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-11 place-items-center rounded-full border border-input text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-gradient-to-r from-signal to-flare"
        style={{ transform: 'scaleX(0)' }}
      />

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="h-[calc(100dvh-4rem)] border-t border-border lg:hidden">
          <ul className="menu-in flex flex-col gap-1 px-6 py-8">
            {navigation.map((item, index) => (
              <li key={item.href} style={{ '--i': index } as CSSProperties}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-border py-5 text-3xl font-medium tracking-tight"
                >
                  {item.label}
                  <ArrowUpRight aria-hidden className="size-5 text-muted-foreground" />
                </a>
              </li>
            ))}
            <li style={{ '--i': navigation.length } as CSSProperties} className="pt-8">
              <a
                href="#start"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-primary py-4 font-medium text-primary-foreground"
              >
                Create your workspace
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
