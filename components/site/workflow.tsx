'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { WorkflowDiagram } from './workflow-diagram'
import { workflowSteps } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export function Workflow() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    for (const element of stepRefs.current) if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const progress = ((active + 1) / workflowSteps.length) * 100

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="relative border-t border-border py-24 lg:py-36">
      <Container>
        <SectionHeading
          id="workflow-title"
          eyebrow="The workflow"
          title={
            <>
              From loose files to <span className="text-muted-foreground">signed-off brand.</span>
            </>
          }
          description="One continuous pipeline replaces the shared drive, the PDF deck and the email thread."
        />

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="sticky top-16 z-10 -mx-6 self-start bg-background/90 px-6 py-4 backdrop-blur-md lg:top-28 lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
            <div className="blueprint overflow-hidden rounded-2xl border border-border bg-card/40 p-4 lg:p-8">
              <div className="mb-4 flex items-center justify-between">
                <MonoLabel>
                  Step {String(active + 1).padStart(2, '0')} / {String(workflowSteps.length).padStart(2, '0')}
                </MonoLabel>
                <MonoLabel className="text-signal">{workflowSteps[active].title}</MonoLabel>
              </div>
              <WorkflowDiagram active={active} />
              <div className="mt-4 h-px w-full bg-line">
                <div
                  className="h-px bg-signal transition-[width] duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <ol className="flex flex-col">
            {workflowSteps.map((step, index) => (
              <li
                key={step.id}
                ref={(element) => {
                  stepRefs.current[index] = element
                }}
                data-index={index}
                className={cn(
                  'flex min-h-[55vh] flex-col justify-center gap-5 border-l py-10 pl-6 transition-[opacity,border-color] duration-700 lg:min-h-[70vh] lg:pl-10',
                  index === active ? 'border-signal opacity-100' : 'border-border opacity-35',
                )}
              >
                <MonoLabel>{String(index + 1).padStart(2, '0')}</MonoLabel>
                <h3 className="text-3xl font-medium tracking-tight md:text-4xl">{step.title}</h3>
                <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">{step.summary}</p>
                <ul className="flex flex-col gap-2">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm">
                      <Check aria-hidden className="size-4 text-signal" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
