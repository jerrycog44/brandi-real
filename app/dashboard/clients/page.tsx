'use client'

import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { MonoLabel } from '@/components/site/primitives'

// Sample data until the backend is ready
const sample = [
  { id: '1', name: 'Acme Foods', projects: 2, fee: 350000, paid: 200000, revisions: 25000 },
  { id: '2', name: 'Nova Studio', projects: 1, fee: 180000, paid: 180000, revisions: 0 },
  { id: '3', name: 'Lumen', projects: 1, fee: 500000, paid: 300000, revisions: 40000 },
]

const naira = (n: number) => `₦${n.toLocaleString('en-NG')}`

export default function ClientsPage() {
  const [clients, setClients] = useState(sample)
  const [name, setName] = useState('')

  function addClient(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return
    setClients([...clients, { id: crypto.randomUUID(), name: name.trim(), projects: 0, fee: 0, paid: 0, revisions: 0 }])
    setName('')
  }

  return (
    <DashboardShell>
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <h1 className="intro text-4xl font-medium tracking-tight md:text-5xl">
          Your <span className="text-gradient">clients.</span>
        </h1>

        <form onSubmit={addClient} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="New client name"
            aria-label="New client name"
            className="flex-1 rounded-full border border-input bg-card/60 px-5 py-3 text-sm outline-none focus:border-signal/60"
          />
          <button className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
            <Plus className="size-4" />
            Add client
          </button>
        </form>

        <ul className="grid gap-4 md:grid-cols-2">
          {clients.map((c) => {
            const balance = c.fee + c.revisions - c.paid
            return (
              <li key={c.id} className="rounded-2xl border border-border bg-card/70 p-5 backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="truncate text-lg font-medium">{c.name}</h2>
                  <MonoLabel>{c.projects} projects</MonoLabel>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                  {[
                    ['Project fee', naira(c.fee)],
                    ['Paid', naira(c.paid)],
                    ['Revision charges', naira(c.revisions)],
                    ['Balance', naira(balance)],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className={label === 'Balance' && balance > 0 ? 'mt-1 text-flare' : 'mt-1'}>{value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            )
          })}
        </ul>
      </div>
    </DashboardShell>
  )
}