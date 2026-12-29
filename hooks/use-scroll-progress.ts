'use client'

import { useEffect, type RefObject } from 'react'

type Options = {
  /** `through`: 0 when the element enters the viewport, 1 when it leaves. `exit`: 0 at rest, 1 once scrolled past. */
  mode?: 'through' | 'exit'
  property?: string
}

/**
 * Writes a 0–1 scroll progress value to a CSS custom property on the element.
 * Bypasses React state so scroll-linked motion never re-renders the tree.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, { mode = 'through', property = '--p' }: Options = {}) {
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.style.setProperty(property, '0')
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = element.getBoundingClientRect()
      const viewport = window.innerHeight
      const raw =
        mode === 'exit' ? -rect.top / Math.max(rect.height, 1) : (viewport - rect.top) / (rect.height + viewport)
      element.style.setProperty(property, Math.min(1, Math.max(0, raw)).toFixed(4))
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
  }, [ref, mode, property])
}
