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