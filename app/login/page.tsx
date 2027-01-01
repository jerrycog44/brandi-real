'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { ArrowUpRight, Eye, EyeOff } from 'lucide-react'
import { AuthShell } from '@/components/auth/auth-shell'

function Field({
  label,
  id,
  type = 'text',
  placeholder,
  autoComplete,
  trailing,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
  autoComplete?: string
  trailing?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </label>
      <div className="group relative">
        <input
          id={id}
          name={id}
          type={type}
          required
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="w-full rounded-xl border border-input bg-background/60 px-4 py-3.5 pr-12 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-signal/60"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-signal to-flare transition-transform duration-500 group-focus-within:scale-x-100"
        />
        {trailing}
      </div>
    </div>
  )
}

export default function LoginPage() {
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setBusy(true)

    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const supabase = createClient()

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setMessage(error.message)
      setBusy(false)
      return
    }

    router.replace('/dashboard')
    router.refresh()
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title={
        <>
          Sign in to your <span className="text-gradient">workspace.</span>
        </>
      }
      subtitle="Pick up your projects, presentations and client feedback right where you left them."
      footer={
        <>
          New to Brandi-real?{' '}
          <Link href="/signup" className="text-foreground underline decoration-signal underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="Email" id="email" type="email" placeholder="you@studio.com" autoComplete="email" />

        <Field
          label="Password"
          id="password"
          type={show ? 'text' : 'password'}
          placeholder="Your password"
          autoComplete="current-password"
          trailing={
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          }
        />

        <div className="flex justify-end">
          <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Sign in
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>

        {message ? (
          <p role="status" className="rounded-xl border border-border bg-secondary/60 px-4 py-3 text-sm text-muted-foreground">
            {message}
          </p>
        ) : null}
      </form>
    </AuthShell>
  )
}