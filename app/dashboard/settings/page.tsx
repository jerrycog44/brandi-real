'use client'

import { useState, type FormEvent } from 'react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { MonoLabel } from '@/components/site/primitives'

const field =
  'w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base outline-none focus:border-signal/60'
const card = 'flex flex-col gap-4 rounded-2xl border border-border bg-card/70 p-6 backdrop-blur'

export default function SettingsPage() {
  const [message, setMessage] = useState('')

  function save(event: FormEvent) {
    event.preventDefault()
    // TODO: send to the backend when it is ready
    setMessage('Saving is not connected yet. The backend will plug in here.')
  }

  return (
    <DashboardShell>
      <form onSubmit={save} className="mx-auto flex max-w-2xl flex-col gap-6">
        <h1 className="intro text-4xl font-medium tracking-tight md:text-5xl">
          Your <span className="text-gradient">settings.</span>
        </h1>

        <section className={card}>
          <MonoLabel>Profile</MonoLabel>
          <input className={field} aria-label="Full name" defaultValue="Bright Osimen" />
          <input className={field} aria-label="Studio name" placeholder="Studio name (optional)" />
          <input className={field} aria-label="Email" type="email" placeholder="you@studio.com" />
        </section>

        <section className={card}>
          <MonoLabel>Share link defaults</MonoLabel>
          <label className="flex items-center justify-between gap-4 text-sm">
            Ask clients for a password
            <input type="checkbox" className="size-5 accent-[var(--signal)]" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Links expire after
            <select className={field} defaultValue="never">
              <option value="never">Never</option>
              <option value="7">7 days</option>
              <option value="30">30 days</option>
            </select>
          </label>
        </section>

        <button className="rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground">Save changes</button>

        {message ? (
          <p role="status" className="text-center text-sm text-muted-foreground">
            {message}
          </p>
        ) : null}
      </form>
    </DashboardShell>
  )
}