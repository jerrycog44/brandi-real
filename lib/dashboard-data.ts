/**
 * Sample data for the dashboard. The backend will return the same shapes later,
 * so only the source changes, not the screens.
 */

export type ProjectStatus = 'Draft' | 'In review' | 'Approved' | 'Delivered'

export type Project = {
  id: string
  name: string
  client: string | null // clients are optional
  status: ProjectStatus
  files: number
  updated: string
  accent: 'signal' | 'flare' | 'bone'
  progress: number // 0 to 100
}

export const projects: Project[] = [
  { id: 'acme-rebrand', name: 'Acme Rebrand', client: 'Acme Foods', status: 'In review', files: 54, updated: '2 hours ago', accent: 'signal', progress: 80 },
  { id: 'nova-studio', name: 'Nova Studio Identity', client: 'Nova Studio', status: 'Approved', files: 38, updated: 'Yesterday', accent: 'flare', progress: 100 },
  { id: 'kora-coffee', name: 'Kora Coffee', client: null, status: 'Draft', files: 12, updated: '3 days ago', accent: 'bone', progress: 35 },
  { id: 'lumen-health', name: 'Lumen Health', client: 'Lumen', status: 'Delivered', files: 61, updated: 'Last week', accent: 'signal', progress: 100 },
]

export type ActivityKind = 'view' | 'comment' | 'approve' | 'download'

export type Activity = {
  id: string
  who: string
  action: string
  project: string
  time: string
  kind: ActivityKind
}

export const activity: Activity[] = [
  { id: 'a1', who: 'Acme Foods', action: 'left a comment on the logo suite in', project: 'Acme Rebrand', time: '12 min ago', kind: 'comment' },
  { id: 'a2', who: 'Nova Studio', action: 'approved', project: 'Nova Studio Identity', time: '3 hours ago', kind: 'approve' },
  { id: 'a3', who: 'A client', action: 'downloaded all files from', project: 'Lumen Health', time: 'Yesterday', kind: 'download' },
  { id: 'a4', who: 'A client', action: 'viewed the presentation for', project: 'Acme Rebrand', time: 'Yesterday', kind: 'view' },
]

export const stats = [
  { label: 'Active projects', value: '4', note: '+1 this month' },
  { label: 'Awaiting approval', value: '1', note: 'Acme Rebrand' },
  { label: 'Presentation views', value: '128', note: 'Last 7 days' },
  { label: 'Files delivered', value: '165', note: 'All time' },
]
export type SectionKind = 'logos' | 'mockups' | 'favicons' | 'typography' | 'palette' | 'guidelines'

export type WorkspaceFile = {
  id: string
  name: string
  format: string
  size: string
}

export type ProjectSection = {
  id: string
  name: string
  kind: SectionKind
  files: WorkspaceFile[]
}

export const workspaceSections: ProjectSection[] = [
  {
    id: 'logos',
    name: 'Logos',
    kind: 'logos',
    files: [
      { id: 'l1', name: 'primary-logo', format: 'SVG', size: '24 KB' },
      { id: 'l2', name: 'logo-stacked', format: 'SVG', size: '31 KB' },
      { id: 'l3', name: 'logo-mono', format: 'PNG', size: '180 KB' },
    ],
  },
  {
    id: 'mockups',
    name: 'Mockups',
    kind: 'mockups',
    files: [
      { id: 'm1', name: 'packaging-front', format: 'JPG', size: '2.4 MB' },
      { id: 'm2', name: 'storefront-sign', format: 'PNG', size: '3.1 MB' },
    ],
  },
  {
    id: 'favicons',
    name: 'Favicons',
    kind: 'favicons',
    files: [
      { id: 'f1', name: 'favicon', format: 'ICO', size: '12 KB' },
      { id: 'f2', name: 'app-icon-512', format: 'PNG', size: '46 KB' },
    ],
  },
  {
    id: 'typography',
    name: 'Typography',
    kind: 'typography',
    files: [{ id: 't1', name: 'headline-font', format: 'OTF', size: '210 KB' }],
  },
  { id: 'palette', name: 'Colour palette', kind: 'palette', files: [{ id: 'c1', name: 'brand-colours', format: 'ASE', size: '4 KB' }] },
  { id: 'guidelines', name: 'Brand guidelines', kind: 'guidelines', files: [] },
]