'use client'

import { useState, type DragEvent } from 'react'
import { ArrowLeft, GripVertical, Plus } from 'lucide-react'
import { Container, MonoLabel, SectionHeading } from './primitives'
import { WorkspaceGlyph } from './workspace-glyphs'
import { Reveal } from '@/components/motion/reveal'
import { workspaceSections, type WorkspaceSection } from '@/lib/site-content'
import { cn } from '@/lib/utils'

export function Workspace() {
  const [sections, setSections] = useState<WorkspaceSection[]>(workspaceSections)
  const [dragId, setDragId] = useState<string | null>(null)
  const [overId, setOverId] = useState<string | null>(null)

  const move = (fromId: string, toId: string) => {
    if (fromId === toId) return
    setSections((current) => {
      const next = [...current]
      const from = next.findIndex((section) => section.id === fromId)
      const to = next.findIndex((section) => section.id === toId)
      const [item] = next.splice(from, 1)
      next.splice(to, 0, item)
      return next
    })
  }

  const moveEarlier = (index: number) => {
    if (index === 0) return
    move(sections[index].id, sections[index - 1].id)
  }

  const rename = (id: string, name: string) =>
    setSections((current) => current.map((section) => (section.id === id ? { ...section, name } : section)))

  const addSection = () =>
    setSections((current) => [
      ...current,
      { id: `custom-${current.length}`, name: 'Untitled section', files: 0, formats: 'Any format', glyph: 'custom' },
    ])

  const onDrop = (event: DragEvent, targetId: string) => {
    event.preventDefault()
    if (dragId) move(dragId, targetId)
    setDragId(null)
    setOverId(null)
  }

  return (
    <section id="workspace" aria-labelledby="workspace-title" className="border-t border-border py-24 lg:py-36">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="workspace-title"
            eyebrow="Project workspace"
            title="Every deliverable, in its place."
            description="Each project gets a dedicated workspace. Upload in bulk, then rename, reorder and add sections until it mirrors how you think about the brand."
          />
          <Reveal delay={150} className="flex flex-wrap gap-x-6 gap-y-2">
            <MonoLabel>Drag to reorder</MonoLabel>
            <MonoLabel>Click a name to rename</MonoLabel>
            <MonoLabel>Add custom sections</MonoLabel>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {sections.map((section, index) => (
            <li
              key={section.id}
              draggable
              onDragStart={() => setDragId(section.id)}
              onDragEnd={() => {
                setDragId(null)
                setOverId(null)
              }}
              onDragOver={(event) => {
                event.preventDefault()
                setOverId(section.id)
              }}
              onDrop={(event) => onDrop(event, section.id)}
              className={cn(
                'transition-opacity duration-300',
                dragId === section.id && 'opacity-40',
              )}
            >
              <Reveal
                delay={(index % 3) * 90}
                className={cn(
                  'group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-signal/50',
                  overId === section.id && dragId !== section.id ? 'border-signal' : 'border-border',
                )}
              >
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <GripVertical aria-hidden className="size-4 cursor-grab text-muted-foreground" />
                  <label className="sr-only" htmlFor={`section-${section.id}`}>
                    Section name
                  </label>
                  <input
                    id={`section-${section.id}`}
                    value={section.name}
                    onChange={(event) => rename(section.id, event.target.value)}
                    maxLength={40}
                    className="min-w-0 flex-1 rounded-md bg-transparent px-1 py-1 text-sm font-medium outline-none transition-colors hover:bg-secondary focus:bg-secondary"
                  />
                  <MonoLabel>{section.files} files</MonoLabel>
                  <button
                    type="button"
                    onClick={() => moveEarlier(index)}
                    disabled={index === 0}
                    className="grid size-7 place-items-center rounded-md text-muted-foreground opacity-0 transition hover:bg-secondary hover:text-foreground focus-visible:opacity-100 disabled:hidden group-hover:opacity-100"
                  >
                    <ArrowLeft aria-hidden className="size-3.5" />
                    <span className="sr-only">Move {section.name} earlier</span>
                  </button>
                </div>
                <div className="blueprint flex flex-1 items-center px-5 py-6">
                  <WorkspaceGlyph kind={section.glyph} />
                </div>
                <div className="flex items-center justify-between border-t border-border px-4 py-3">
                  <MonoLabel>{section.formats}</MonoLabel>
                  <span aria-hidden className="size-1.5 rounded-full bg-signal" />
                </div>
              </Reveal>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={addSection}
              className="flex h-full min-h-56 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-input text-muted-foreground transition-colors hover:border-signal hover:text-foreground"
            >
              <span className="grid size-10 place-items-center rounded-full border border-input">
                <Plus aria-hidden className="size-4" />
              </span>
              <span className="text-sm font-medium">Add a section</span>
            </button>
          </li>
        </ul>
      </Container>
    </section>
  )
}
