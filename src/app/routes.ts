export type RouteId =
  | 'overview'
  | 'counterparties'
  | 'operating-model'
  | 'process-maps'
  | 'walkthroughs'
  | 'scenarios'
  | 'red-flags'
  | 'jargon'
  | 'role-alignment'

export interface RouteDef {
  id: RouteId
  label: string
  short: string
  n: string
  group: string
}

/** The information architecture, in the order it should be read. */
export const NAV_GROUPS = ['Orientation', 'The business', 'The work', 'Reference'] as const

export const ROUTES: RouteDef[] = [
  { id: 'overview',        label: 'Overview',                  short: 'Overview',       n: '01', group: 'Orientation' },
  { id: 'counterparties',  label: 'Business & Counterparties', short: 'Counterparties', n: '02', group: 'The business' },
  { id: 'operating-model', label: 'KYC Operating Model',       short: 'Operating model',n: '03', group: 'The business' },
  { id: 'process-maps',    label: 'Process Maps',              short: 'Process maps',   n: '04', group: 'The work' },
  { id: 'walkthroughs',    label: 'Walk-throughs',             short: 'Walk-throughs',  n: '05', group: 'The work' },
  { id: 'scenarios',       label: 'Scenario Lab',              short: 'Scenario lab',   n: '06', group: 'The work' },
  { id: 'red-flags',       label: 'Red Flags & Triggers',      short: 'Red flags',      n: '07', group: 'Reference' },
  { id: 'jargon',          label: 'Jargon Decoder',            short: 'Jargon',         n: '08', group: 'Reference' },
  { id: 'role-alignment',  label: 'Role Alignment',            short: 'Role alignment', n: '09', group: 'Reference' },
]

export const ROUTE_IDS = ROUTES.map((r) => r.id)

export function isRouteId(v: string): v is RouteId {
  return (ROUTE_IDS as string[]).includes(v)
}

/** Hash routing: #/overview — works on GitHub Pages with no server rewrite. */
export function parseHash(hash: string): { route: RouteId; presenter: boolean; scene: number } {
  const raw = hash.replace(/^#\/?/, '')
  const [path, query] = raw.split('?')
  const params = new URLSearchParams(query || '')
  const presenter = params.get('mode') === 'presenter'
  const scene = Math.max(0, Number(params.get('scene') || '0') || 0)
  const seg = (path || '').split('/')[0]
  return { route: isRouteId(seg) ? seg : 'overview', presenter, scene }
}

export function buildHash(route: RouteId, presenter = false, scene = 0): string {
  const q = presenter ? `?mode=presenter&scene=${scene}` : ''
  return `#/${route}${q}`
}
