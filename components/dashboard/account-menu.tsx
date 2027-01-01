'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export function AccountMenu() {
  const [name, setName] = useState('Your account')
  const [studio, setStudio] = useState('Brandi workspace')
  const [initial, setInitial] = useState('U')
  const [busy, setBusy] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      const user = data.user
      if (!user) return

      const fullName = user.user_metadata?.full_name || user.email || 'Your account'
      setName(fullName)
      setStudio(user.user_metadata?.studio_name || user.email || 'Brandi workspace')
      setInitial(String(fullName).trim().charAt(0).toUpperCase() || 'U')
    })
  }, [])

  async function signOut() {
    setBusy(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.replace('/login')
    router.refresh()
  }

  return (
    <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-signal to-flare text-sm font-semibold text-primary-foreground">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{studio}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={signOut}
        disabled={busy}
        className="shrink-0 rounded-lg px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        {busy ? '...' : 'Sign out'}
      </button>
    </div>
  )
}
