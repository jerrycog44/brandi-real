'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, Bell, Folder, LayoutDashboard, Menu, Plus, Presentation, Search, Settings, Users, X } from 'lucide-react'
import { Logo, MonoLabel } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

// Pages other than Overview are not built yet, so they use "#" for now.
const nav = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Projects', href: '#', icon: Folder },
  { label: 'Presentations', href: '#', icon: Presentation },
  { label: 'Clients', href: '/dashboard/clients', icon: Users },
  { label: 'Analytics', href: '#', icon: Activity },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
]

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col gap-8 p-5">
      <Link href="/" aria-label="Brandi-real home" className="w-fit px-1 pt-1">
        <Logo />
      </Link>

      <nav aria-label="Dashboard" className="flex flex-col gap-1">
        {nav.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                active ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:bg-secondary/60 hover:text-foreground',
              )}
            >
              {active ? <span aria-hidden className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-signal" /> : null}
              <item.icon aria-hidden className={cn('size-4', active && 'text-signal')} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        <div className="rounded-2xl border border-border bg-background/50 p-4">
          <div className="flex items-center justify-between">
            <MonoLabel>Storage</MonoLabel>
            <MonoLabel>0.4 / 1 GB</MonoLabel>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
            <div className="h-full w-[40%] rounded-full bg-gradient-to-r from-signal to-flare" />
          </div>
        </div>

        <div className="flex items-center gap-3 px-1">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-signal to-flare text-sm font-semibold text-primary-foreground">
            B
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">Bright Osimen</p>
            <p className="truncate text-xs text-muted-foreground">Free plan</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative min-h-dvh lg:grid lg:grid-cols-[17rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh border-r border-border bg-card/40 backdrop-blur-xl lg:block">
        <Sidebar />
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
          />
          <div className="intro relative h-full w-72 max-w-[85%] border-r border-border bg-card">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 rounded-md p-2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" />
            </button>
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="relative min-w-0">
        <div aria-hidden className="blueprint pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -top-32 right-0 size-[28rem] rounded-full bg-signal/10 blur-[120px]" />

        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background/70 px-5 py-4 backdrop-blur-xl lg:px-10">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="rounded-md p-2 text-muted-foreground hover:text-foreground lg:hidden"
          >
            <Menu className="size-5" />
          </button>

          <div className="relative max-w-md flex-1">
            <Search aria-hidden className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search projects, clients, files"
              aria-label="Search"
              className="w-full rounded-full border border-input bg-card/60 py-2.5 pr-4 pl-11 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-signal/60"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-full border border-input bg-card/60 p-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Bell className="size-4" />
              <span aria-hidden className="pulse-dot absolute top-2 right-2.5 size-1.5 rounded-full bg-flare" />
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Plus aria-hidden className="size-4" />
              <span className="hidden sm:inline">New project</span>
            </button>
          </div>
        </header>

        <main className="relative px-5 py-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  )
}