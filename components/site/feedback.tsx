import { Check } from 'lucide-react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { Reveal } from '@/components/motion/reveal'

const pins = [
  { initials: 'JM', top: '22%', left: '18%' },
  { initials: 'RK', top: '58%', left: '66%' },
]

const timeline = ['Sent', 'Viewed', '2 comments', 'Approved']

export function Feedback() {
  return (
    <section aria-labelledby="feedback-title" className="border-t border-border py-24 lg:py-36">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <SectionHeading
          id="feedback-title"
          eyebrow="Feedback & approval"
          title="Comments where they belong. Sign-off on the record."
          description="Clients pin feedback to the exact asset, you resolve it in context, and their approval is time-stamped against the version they saw."
        />

        <Reveal delay={120} variant="none" className="flex flex-col gap-4">
          <div className="blueprint relative overflow-hidden rounded-2xl border border-border bg-card/40 p-5 md:p-8">
            <div className="relative aspect-[16/10] rounded-xl border border-border bg-background">
              <div className="absolute inset-[12%] grid grid-cols-[1fr_1.4fr] gap-4">
                <div className="grid place-items-center rounded-lg bg-foreground">
                  <span className="relative block size-14 overflow-hidden rounded-full bg-background">
                    <span className="absolute inset-y-0 right-0 w-1/2 bg-flare" />
                  </span>
                </div>
                <div className="flex flex-col justify-center gap-3">
                  <span className="h-2 w-3/4 rounded-full bg-line" />
                  <span className="h-2 w-1/2 rounded-full bg-line" />
                  <span className="h-2 w-2/3 rounded-full bg-line" />
                </div>
              </div>
              {pins.map((pin) => (
                <span
                  key={pin.initials}
                  className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full rounded-bl-none bg-flare font-mono text-[10px] font-medium text-background shadow-lg"
                  style={{ top: pin.top, left: pin.left }}
                >
                  {pin.initials}
                </span>
              ))}
              <div className="absolute bottom-4 right-4 max-w-[60%] rounded-xl border border-border bg-card/95 p-3 backdrop-blur md:max-w-[46%]">
                <MonoLabel>RK · Mockups / 04</MonoLabel>
                <p className="mt-1 text-sm leading-relaxed">Can we see the mark on the darker packaging too?</p>
              </div>
            </div>
          </div>

          <ol className="relative grid grid-cols-4 rounded-2xl border border-border bg-card px-4 py-5">
            <svg className="absolute inset-x-[12.5%] top-[30px] h-px w-3/4 overflow-visible" aria-hidden>
              <line className="draw" pathLength={1} x1="0" y1="0" x2="100%" y2="0" stroke="var(--signal)" />
            </svg>
            {timeline.map((step, index) => (
              <li key={step} className="relative flex flex-col items-center gap-3 text-center">
                <span
                  className={
                    index === timeline.length - 1
                      ? 'grid size-5 place-items-center rounded-full bg-signal text-accent-foreground'
                      : 'size-5 rounded-full border-2 border-signal bg-card'
                  }
                >
                  {index === timeline.length - 1 ? <Check aria-hidden className="size-3" /> : null}
                </span>
                <MonoLabel className={index === timeline.length - 1 ? 'text-signal' : undefined}>{step}</MonoLabel>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  )
}
