'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Delay in ms, used to stagger siblings. */
  delay?: number
  /** `none` keeps the element static but still flags `data-in` so nested diagrams can animate. */
  variant?: 'rise' | 'fade' | 'none'
}

export function Reveal({ children, className, delay = 0, variant = 'rise' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-in={inView}
      data-reveal={variant === 'none' ? undefined : variant}
      style={{ '--d': `${delay}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </div>
  )
}
