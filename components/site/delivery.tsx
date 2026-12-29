'use client'

import { useState, type ReactNode } from 'react'
import { Check, Clock, Copy, Globe, Link2, Lock, UserRound } from 'lucide-react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { Reveal } from '@/components/motion/reveal'
import { clientActions } from '@/lib/site-content'
import { cn } from '@/lib/utils'

const shareUrl = 'brandi-real.vercel.app/p/acme-rebrand'

export function Delivery() {
  const [password, setPassword] = useState(true)
  const [expiry, setExpiry] = useState(true)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${shareUrl}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="deliver" aria-labelledby="deliver-title" className="border-t border-border py-24 lg:py-36">
      <Container>
        <SectionHeading
          id="deliver-title"
          eyebrow="Delivery"
          title={
            <>
              One link. <span className="text-muted-foreground">Everything they paid for.</span>
            </>
          }
          description="Publish a presentation to a unique link. Protect it with a password, let it expire, and give clients a polished place to preview, download and approve — no account required."
        />

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-0">
          <Reveal className="lg:pr-6">
            <Node icon={<Link2 className="size-4" />} label="Share link" index="A">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <span className="truncate font-mono text-sm">{shareUrl}</span>
                <button
                  type="button"
                  onClick={copy}
                  className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {copied ? <Check aria-hidden className="size-4 text-signal" /> : <Copy aria-hidden className="size-4" />}
                  <span className="sr-only">{copied ? 'Copied' : 'Copy link'}</span>
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
                Published · Unlimited viewers
              </div>
            </Node>
          </Reveal>

          <Reveal delay={120} className="relative lg:border-l lg:border-dashed lg:border-line lg:px-6">
            <Node icon={<Lock className="size-4" />} label="Access rules" index="B">
              <Toggle checked={password} onChange={setPassword} label="Password protection" detail="Shared separately" />
              <Toggle checked={expiry} onChange={setExpiry} label="Link expiration" detail="Expires in 30 days" />
            </Node>
          </Reveal>

          <Reveal delay={240} className="relative lg:border-l lg:border-dashed lg:border-line lg:pl-6">
            <Node icon={<UserRound className="size-4" />} label="Client view" index="C">
              <div className="overflow-hidden rounded-xl border border-border bg-background">
                <div className="flex items-center gap-2 border-b border-border px-3 py-2">
                  {password ? (
                    <Lock aria-hidden className="size-3 text-signal" />
                  ) : (
                    <Globe aria-hidden className="size-3 text-muted-foreground" />
                  )}
                  <span className="truncate font-mono text-[11px] text-muted-foreground">{shareUrl}</span>
                </div>
                <div className="flex flex-col gap-2 p-4">
                  <span className="h-12 rounded-md bg-signal/25" />
                  <div className="grid grid-cols-3 gap-2">
                    <span className="h-8 rounded-md bg-secondary" />
                    <span className="h-8 rounded-md bg-secondary" />
                    <span className="h-8 rounded-md bg-secondary" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock aria-hidden className="size-3.5" />
                {expiry ? 'Available until 28 Jan' : 'No expiry'} · {password ? 'Protected' : 'Open'}
              </div>
            </Node>
          </Reveal>
        </div>

        <Reveal delay={300} variant="none" className="mt-10">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="hidden h-10 w-full lg:block" aria-hidden>
            <path className="draw" pathLength={1} d="M833 0 V20 H100 V40 M833 20 H900 V40 M300 20 V40 M500 20 V40 M700 20 V40" fill="none" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {clientActions.map((action, index) => (
              <li
                key={action}
                className={cn(
                  'flex items-center justify-center rounded-full border px-4 py-3 text-center text-sm transition-colors',
                  index === clientActions.length - 1
                    ? 'border-signal bg-signal text-accent-foreground'
                    : 'border-border bg-card text-foreground',
                )}
              >
                {action}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  )
}

function Node({ icon, label, index, children }: { icon: ReactNode; label: string; index: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-secondary text-signal">
            {icon}
          </span>
          {label}
        </span>
        <MonoLabel>{index}</MonoLabel>
      </div>
      {children}
    </div>
  )
}

function Toggle({
  checked,
  onChange,
  label,
  detail,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  detail: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3 text-left transition-colors hover:border-input"
    >
      <span className="flex flex-col">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{detail}</span>
      </span>
      <span
        aria-hidden
        className={cn(
          'relative h-6 w-10 shrink-0 rounded-full transition-colors duration-300',
          checked ? 'bg-signal' : 'bg-secondary',
        )}
      >
        <span
          className={cn(
            'absolute top-1 size-4 rounded-full bg-foreground transition-transform duration-300',
            checked ? 'translate-x-5' : 'translate-x-1',
          )}
        />
      </span>
    </button>
  )
}
