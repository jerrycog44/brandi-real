import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { ArrowUpRight, Check, Download, Eye, Folder, MessageSquare, Plus } from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { MonoLabel } from '@/components/site/primitives'
import { activity, projects, stats, type ActivityKind, type Project, type ProjectStatus } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Dashboard — Brandi-real' }

const stagger = (i: number) => ({ '--i': i }) as CSSProperties

const statusStyle: Record<ProjectStatus, string> = {
  Draft: 'border-border text-muted-foreground',
  'In review': 'border-flare/40 bg-flare/10 text-flare',
  Approved: 'border-signal/40 bg-signal/10 text-signal',
  Delivered: 'border-foreground/30 bg-foreground/10 text-foreground',
}

const accentBar: Record<Project['accent'], string> = {
  signal: 'bg-signal',
  flare: 'bg-flare',
  bone: 'bg-foreground',
}

const activityIcon: Record<ActivityKind, typeof Eye> = {
  view: Eye,
  comment: MessageSquare,
  approve: Check,
  download: Download,
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link
      href={`/dashboard/projects/${project.id}`}
      className="intro group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:border-line"
      style={stagger(index + 4)}
    >
      <span aria-hidden className={cn('absolute inset-x-0 top-0 h-px', accentBar[project.accent])} />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-medium tracking-tight">{project.name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">{project.client ?? 'No client attached'}</p>
        </div>
        <span
          className={cn(
            'shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]',
            statusStyle[project.status],
          )}
        >
          {project.status}
        </span>
      </div>

      <div className="h-1 overflow-hidden rounded-full bg-line">
        <div className={cn('h-full rounded-full', accentBar[project.accent])} style={{ width: `${project.progress}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <MonoLabel>{project.files} files</MonoLabel>
        <MonoLabel>{project.updated}</MonoLabel>
      </div>

      <ArrowUpRight
        aria-hidden
        className="absolute right-5 bottom-5 size-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
    </Link>
  )
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <section className="flex flex-col gap-4">
          <p className="intro flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground" style={stagger(0)}>
            <span aria-hidden className="h-px w-6 bg-signal" />
            Overview
          </p>
          <h1 className="intro text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-5xl" style={stagger(1)}>
            Your studio, <span className="text-gradient">at a glance.</span>
          </h1>
        </section>

        <section aria-label="Key numbers" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="intro rounded-2xl border border-border bg-card/70 p-5 backdrop-blur"
              style={stagger(i + 2)}
            >
              <MonoLabel>{stat.label}</MonoLabel>
              <p className="mt-4 text-4xl font-medium tracking-tight">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
            </div>
          ))}
        </section>

        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <section aria-labelledby="projects-title" className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 id="projects-title" className="text-xl font-medium tracking-tight">
                Projects
              </h2>
              <MonoLabel>{projects.length} total</MonoLabel>
            </div>

            {projects.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line px-6 py-16 text-center">
                <Folder aria-hidden className="size-8 text-signal" />
                <p className="text-lg font-medium">No projects yet</p>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Create your first brand identity project and start organising its deliverables.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}

                <button
                  type="button"
                  className="intro flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line text-muted-foreground transition-colors hover:border-signal/60 hover:text-foreground"
                  style={stagger(projects.length + 4)}
                >
                  <Plus aria-hidden className="size-5" />
                  <span className="text-sm">New project</span>
                </button>
              </div>
            )}
          </section>

          <section aria-labelledby="activity-title" className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <h2 id="activity-title" className="text-xl font-medium tracking-tight">
                Client activity
              </h2>
              <span className="flex items-center gap-2">
                <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
                <MonoLabel>Live</MonoLabel>
              </span>
            </div>

            <ul className="flex flex-col rounded-2xl border border-border bg-card/70 backdrop-blur">
              {activity.map((item) => {
                const Icon = activityIcon[item.kind]
                return (
                  <li key={item.id} className="flex gap-4 border-b border-border p-5 last:border-b-0">
                    <span
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-full border',
                        item.kind === 'approve' ? 'border-signal/40 bg-signal/10 text-signal' : 'border-border text-muted-foreground',
                      )}
                    >
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm leading-relaxed">
                        <span className="font-medium">{item.who}</span>{' '}
                        <span className="text-muted-foreground">{item.action}</span>{' '}
                        <span className="font-medium">{item.project}</span>
                      </p>
                      <MonoLabel className="mt-1 block">{item.time}</MonoLabel>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </div>
    </DashboardShell>
  )
}