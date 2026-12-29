'use client'

import { useRef, useState, type DragEvent } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowUp, Check, FileText, Pencil, Plus, Trash2, Upload } from 'lucide-react'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { MonoLabel } from '@/components/site/primitives'
import { workspaceSections, type ProjectSection, type WorkspaceFile } from '@/lib/dashboard-data'
import { cn } from '@/lib/utils'

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export default function WorkspacePage() {
  // TODO: load the real project from the [id] in the address once the backend is ready
  const [sections, setSections] = useState<ProjectSection[]>(workspaceSections)
  const [activeId, setActiveId] = useState(workspaceSections[0].id)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const active = sections.find((s) => s.id === activeId) ?? sections[0]

  function updateSection(id: string, patch: Partial<ProjectSection>) {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  function move(id: string, direction: -1 | 1) {
    setSections((prev) => {
      const i = prev.findIndex((s) => s.id === id)
      const j = i + direction
      if (j < 0 || j >= prev.length) return prev
      const next = [...prev]
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })
  }

  function addSection() {
    const id = `section-${Date.now()}`
    setSections((prev) => [...prev, { id, name: 'New section', kind: 'guidelines', files: [] }])
    setActiveId(id)
    setEditingId(id)
  }

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return
    const added: WorkspaceFile[] = Array.from(list).map((file) => {
      const dot = file.name.lastIndexOf('.')
      return {
        id: crypto.randomUUID(),
        name: dot > 0 ? file.name.slice(0, dot) : file.name,
        format: dot > 0 ? file.name.slice(dot + 1).toUpperCase() : 'FILE',
        size: formatSize(file.size),
      }
    })
    updateSection(active.id, { files: [...active.files, ...added] })
  }

  function removeFile(fileId: string) {
    updateSection(active.id, { files: active.files.filter((f) => f.id !== fileId) })
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setDragging(false)
    addFiles(event.dataTransfer.files)
  }

  return (
    <DashboardShell>
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-5">
          <Link
            href="/dashboard"
            className="intro inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All projects
          </Link>
          <div className="intro flex flex-wrap items-center gap-4" style={{ '--i': 1 } as React.CSSProperties}>
            <h1 className="text-balance text-4xl font-medium leading-[1.02] tracking-tight md:text-5xl">
              Acme <span className="text-gradient">Rebrand</span>
            </h1>
            <span className="rounded-full border border-flare/40 bg-flare/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-flare">
              In review
            </span>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
          <aside aria-label="Sections" className="flex flex-col gap-3">
            <MonoLabel>Sections</MonoLabel>
            <ul className="flex flex-col gap-1.5">
              {sections.map((section, i) => {
                const isActive = section.id === active.id
                const isEditing = editingId === section.id
                return (
                  <li
                    key={section.id}
                    className={cn(
                      'rounded-xl border transition-colors',
                      isActive ? 'border-signal/40 bg-card' : 'border-transparent hover:bg-secondary/60',
                    )}
                  >
                    <div className="flex items-center gap-2 px-3 py-2.5">
                      {isEditing ? (
                        <input
                          autoFocus
                          defaultValue={section.name}
                          aria-label="Section name"
                          onBlur={(e) => {
                            updateSection(section.id, { name: e.target.value.trim() || section.name })
                            setEditingId(null)
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                          className="min-w-0 flex-1 rounded-md border border-signal/60 bg-background/60 px-2 py-1 text-sm outline-none"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveId(section.id)}
                          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left text-sm"
                        >
                          <span className={cn('truncate', isActive ? 'text-foreground' : 'text-muted-foreground')}>
                            {section.name}
                          </span>
                          <MonoLabel>{section.files.length}</MonoLabel>
                        </button>
                      )}
                    </div>

                    {isActive && !isEditing ? (
                      <div className="flex items-center gap-1 border-t border-border px-2 py-1.5">
                        <button
                          type="button"
                          aria-label="Move section up"
                          disabled={i === 0}
                          onClick={() => move(section.id, -1)}
                          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                        >
                          <ArrowUp className="size-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Move section down"
                          disabled={i === sections.length - 1}
                          onClick={() => move(section.id, 1)}
                          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                        >
                          <ArrowDown className="size-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Rename section"
                          onClick={() => setEditingId(section.id)}
                          className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <Pencil className="size-3.5" />
                          Rename
                        </button>
                      </div>
                    ) : null}
                  </li>
                )
              })}
            </ul>

            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-line px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-signal/60 hover:text-foreground"
            >
              <Plus aria-hidden className="size-4" />
              Add section
            </button>
          </aside>

          <section aria-label={active.name} className="flex min-w-0 flex-col gap-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-medium tracking-tight">{active.name}</h2>
                <MonoLabel className="mt-1 block">{active.files.length} files</MonoLabel>
              </div>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Upload aria-hidden className="size-4" />
                Upload
              </button>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={cn(
                'flex cursor-pointer flex-col items-center gap-3 rounded-2xl border border-dashed px-6 py-12 text-center transition-colors',
                dragging ? 'border-signal bg-signal/10' : 'border-line bg-card/40 hover:border-signal/60',
              )}
            >
              <Upload aria-hidden className="size-6 text-signal" />
              <p className="font-medium">Drop files here, or click to browse</p>
              <MonoLabel>Multiple files at once</MonoLabel>
              <input
                ref={inputRef}
                type="file"
                multiple
                className="sr-only"
                onChange={(e) => {
                  addFiles(e.target.files)
                  e.target.value = ''
                }}
              />
            </label>

            {active.files.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">Nothing here yet. Add your first files above.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {active.files.map((file) => (
                  <li
                    key={file.id}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card/70 p-4 backdrop-blur transition-colors hover:border-line"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background/60 text-signal">
                      <FileText aria-hidden className="size-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <MonoLabel className="mt-1 block">
                        {file.format} · {file.size}
                      </MonoLabel>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${file.name}`}
                      onClick={() => removeFile(file.id)}
                      className="rounded-md p-2 text-muted-foreground transition-colors hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </DashboardShell>
  )
}