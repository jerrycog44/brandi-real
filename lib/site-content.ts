/**
 * Single source of truth for marketing copy and demo data.
 * New sections, steps, templates and links can be added here without touching layout code.
 */

export const navigation = [
  { label: 'Workflow', href: '#workflow' },
  { label: 'Workspace', href: '#workspace' },
  { label: 'Presentations', href: '#present' },
  { label: 'Delivery', href: '#deliver' },
  { label: 'Studio', href: '#studio' },
] as const

export const workflowSteps = [
  {
    id: 'organise',
    title: 'Organise',
    summary:
      'Drop in every file. Brandi-real sorts it into a project workspace with sections for logos, mockups, favicons, type, colour and guidelines.',
    points: ['Unlimited projects', 'Custom, reorderable sections', 'Bulk multi-file upload'],
  },
  {
    id: 'present',
    title: 'Present',
    summary:
      'Start from a free template or a blank canvas, then shape covers, layouts, colours and section order into a client-ready story.',
    points: ['Free template library', 'Cover and layout control', 'Live preview while you build'],
  },
  {
    id: 'share',
    title: 'Share',
    summary:
      'Publish to a unique link. Add a password, set an expiry date, and let clients open it without ever creating an account.',
    points: ['One protected link', 'Optional password', 'Link expiration'],
  },
  {
    id: 'approve',
    title: 'Get approved',
    summary:
      'Clients comment on specific assets, download single files or the full package, and sign off — every decision kept on record.',
    points: ['Pinned comments', 'Single or full download', 'Recorded approval'],
  },
] as const

export type GlyphKind = 'logos' | 'mockups' | 'favicons' | 'typography' | 'palette' | 'guidelines' | 'custom'

export type WorkspaceSection = {
  id: string
  name: string
  files: number
  formats: string
  glyph: GlyphKind
}

export const workspaceSections: WorkspaceSection[] = [
  { id: 'logos', name: 'Logos', files: 14, formats: 'SVG · PNG · PDF', glyph: 'logos' },
  { id: 'mockups', name: 'Mockups', files: 24, formats: 'PNG · JPG', glyph: 'mockups' },
  { id: 'favicons', name: 'Favicons', files: 6, formats: 'ICO · PNG', glyph: 'favicons' },
  { id: 'typography', name: 'Typography', files: 8, formats: 'OTF · WOFF2', glyph: 'typography' },
  { id: 'palette', name: 'Colour palette', files: 3, formats: 'ASE · PDF', glyph: 'palette' },
  { id: 'guidelines', name: 'Brand guidelines', files: 1, formats: 'PDF · 48 pp', glyph: 'guidelines' },
]

export const templates = [
  { id: 'monolith', name: 'Monolith', note: 'One asset per frame' },
  { id: 'index', name: 'Index', note: 'Structured grid' },
  { id: 'gallery', name: 'Gallery', note: 'Mixed rhythm' },
] as const

export type TemplateId = (typeof templates)[number]['id']

export const coverStyles = [
  { id: 'full', name: 'Full bleed' },
  { id: 'split', name: 'Split' },
] as const

export type CoverStyle = (typeof coverStyles)[number]['id']

export const accents = [
  { id: 'signal', name: 'Signal', value: 'var(--signal)' },
  { id: 'flare', name: 'Flare', value: 'var(--flare)' },
  { id: 'bone', name: 'Bone', value: 'var(--foreground)' },
] as const

export type AccentId = (typeof accents)[number]['id']

export const clientActions = ['Preview', 'Download file', 'Download all · ZIP', 'Comment', 'Approve'] as const

export const analyticsSeries = [12, 18, 15, 26, 22, 31, 28, 40, 36, 44, 39, 52, 47, 58]

export const sectionAttention = [
  { name: 'Logos', value: 34 },
  { name: 'Mockups', value: 26 },
  { name: 'Colour palette', value: 18 },
  { name: 'Typography', value: 12 },
  { name: 'Guidelines', value: 10 },
]

export const footerColumns = [
  { title: 'Product', links: ['Workspace', 'Presentations', 'Delivery', 'Analytics'] },
  { title: 'Studio', links: ['Client profiles', 'Payments', 'Templates', 'Changelog'] },
  { title: 'Company', links: ['About', 'Pricing', 'Privacy', 'Contact'] },
]
