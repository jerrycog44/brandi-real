import type { CSSProperties } from 'react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { Reveal } from '@/components/motion/reveal'
import { analyticsSeries, sectionAttention } from '@/lib/site-content'

const ledger = [
  { label: 'Invoiced', value: '$4,800' },
  { label: 'Paid', value: '$3,600' },
  { label: 'Revisions', value: '2 × $150' },
]

const history = [
  { project: 'Acme rebrand', status: 'Approved', date: 'Dec 2026' },
  { project: 'Acme packaging', status: 'In review', date: 'Nov 2026' },
  { project: 'Acme launch kit', status: 'Delivered', date: 'Aug 2026' },
]

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="border-t border-border py-24 lg:py-36">
      <Container>
        <SectionHeading
          id="studio-title"
          eyebrow="The studio layer"
          title={
            <>
              Run the business <span className="text-muted-foreground">behind the work.</span>
            </>
          }
          description="Client profiles are optional — create projects without them. When you want the full picture, track payments, balances, revision charges and every presentation's engagement."
        />

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-flare font-semibold text-background">AC</span>
                <div className="flex flex-col">
                  <span className="font-medium">Acme Studio</span>
                  <MonoLabel className="whitespace-nowrap">Client since 2025</MonoLabel>
                </div>
              </div>
              <span className="hidden shrink-0 whitespace-nowrap rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline-flex">
                Optional profile
              </span>
            </div>

            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
              {ledger.map((item) => (
                <div key={item.label} className="flex min-w-0 flex-col gap-1 bg-card p-3 sm:p-4">
                  <dt>
                    <MonoLabel>{item.label}</MonoLabel>
                  </dt>
                  <dd className="whitespace-nowrap text-base font-medium tracking-tight sm:text-lg">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Outstanding balance</span>
                <span className="font-medium text-flare">$1,200</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <div className="grow-x h-full rounded-full bg-signal" style={{ '--v': 0.75 } as CSSProperties} />
              </div>
              <MonoLabel>75% paid</MonoLabel>
            </div>

            <ul className="flex flex-col">
              {history.map((item) => (
                <li key={item.project} className="flex items-center justify-between border-t border-border py-3 text-sm">
                  <span>{item.project}</span>
                  <span className="flex items-center gap-4">
                    <span className={item.status === 'In review' ? 'text-flare' : 'text-signal'}>{item.status}</span>
                    <MonoLabel className="hidden sm:inline">{item.date}</MonoLabel>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:p-8">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <MonoLabel>Presentation views · 14 days</MonoLabel>
                <span className="text-4xl font-medium tracking-tight">248</span>
              </div>
              <span className="rounded-full bg-signal/15 px-3 py-1 font-mono text-[11px] text-signal">+38%</span>
            </div>

            <ViewsChart />

            <dl className="grid grid-cols-2 gap-4 border-t border-border pt-5">
              <div className="flex flex-col gap-1">
                <dt>
                  <MonoLabel>Avg. time in deck</MonoLabel>
                </dt>
                <dd className="text-lg font-medium">6m 12s</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt>
                  <MonoLabel>Downloads</MonoLabel>
                </dt>
                <dd className="text-lg font-medium">37</dd>
              </div>
            </dl>

            <div className="flex flex-col gap-3">
              <MonoLabel>Attention by section</MonoLabel>
              <ul className="flex flex-col gap-2.5">
                {sectionAttention.map((item, index) => (
                  <li key={item.name} className="grid grid-cols-[110px_1fr_36px] items-center gap-3 text-sm">
                    <span className="truncate text-muted-foreground">{item.name}</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-secondary">
                      <span
                        className="grow-x block h-full rounded-full bg-foreground"
                        style={{ '--v': item.value / 34, '--stagger': `${index * 90}ms` } as CSSProperties}
                      />
                    </span>
                    <span className="text-right font-mono text-xs">{item.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function ViewsChart() {
  const width = 400
  const height = 120
  const max = Math.max(...analyticsSeries)
  const step = width / (analyticsSeries.length - 1)
  const points = analyticsSeries.map((value, index) => [index * step, height - (value / max) * (height - 12)] as const)
  const line = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${line} L${width} ${height} L0 ${height} Z`
  const [lastX, lastY] = points[points.length - 1]

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-32 w-full overflow-visible" role="img" aria-label="Views trending upward over the last 14 days">
      <defs>
        <linearGradient id="views-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((ratio) => (
        <line key={ratio} x1="0" x2={width} y1={height * ratio} y2={height * ratio} stroke="var(--border)" />
      ))}
      <path d={area} fill="url(#views-fill)" />
      <path className="draw" pathLength={1} d={line} fill="none" stroke="var(--signal)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <circle cx={lastX} cy={lastY} r="4" fill="var(--signal)" stroke="var(--card)" strokeWidth="2" />
    </svg>
  )
}
