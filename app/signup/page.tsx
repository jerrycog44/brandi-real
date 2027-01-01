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
  value,
  onChange,
  trailing,
  required = true,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
  autoComplete?: string
  value?: string
  onChange?: (value: string) => void
  trailing?: React.ReactNode
  required?: boolean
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
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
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

function strength(password: string) {
  let score = 0
  if (password.length >= 8) score++
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return score
}

const labels = ['Too short', 'Weak', 'Okay', 'Strong', 'Excellent']

export default function SignupPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  const score = password ? strength(password) : 0

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (password !== confirm) {
      setMessage('The two passwords do not match.')
      return
    }

    if (password.length < 8) {
      setMessage('Please use a password with at least 8 characters.')
      return
    }

    setBusy(true)
    const form = new FormData(event.currentTarget)
    const fullName = String(form.get('name') ?? '').trim()
    const studioName = String(form.get('studio') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const supabase = createClient()

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName,
          studio_name: studioName,
        },
      },
    })

    if (error) {
      setMessage(error.message)
      setBusy(false)
      return
    }

    if (data.session) {
      router.replace('/dashboard')
      router.refresh()
      return
    }

    setMessage('Account created. Check your email to confirm your address, then sign in.')
    setBusy(false)
  }

  return (
    <AuthShell
      eyebrow="Create your account"
      title={
        <>
          Open your first <span className="text-gradient">workspace.</span>
        </>
      }
      subtitle="Free to start. Organise projects, build presentations and share them with clients in minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="text-foreground underline decoration-signal underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field label="Full name" id="name" placeholder="Your name" autoComplete="name" />
        <Field label="Studio name (optional)" id="studio" placeholder="Your studio" required={false} />
        <Field label="Email" id="email" type="email" placeholder="you@studio.com" autoComplete="email" />

        <div className="flex flex-col gap-3">
          <Field
            label="Password"
            id="password"
            type={show ? 'text' : 'password'}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={password}
            onChange={setPassword}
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

          <div className="flex items-center gap-3" aria-live="polite">
            <div className="flex flex-1 gap-1.5">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                    score >= step ? (score >= 3 ? 'bg-signal' : 'bg-flare') : 'bg-line'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {password ? labels[score] : 'Strength'}
            </span>
          </div>
        </div>

        <Field
          label="Confirm password"
          id="confirm"
          type={show ? 'text' : 'password'}
          placeholder="Repeat your password"
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
        />

        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" required className="mt-1 size-4 accent-[var(--signal)]" />
          <span>I agree to the terms of service and privacy policy.</span>
        </label>

        <button
          type="submit"
          disabled={busy}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Create account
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