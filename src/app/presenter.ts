import type { RouteId } from './routes'

export interface Scene {
  route: RouteId
  title: string
  note: string
  /** optional focus hint consumed by the page (e.g. which map to open) */
  focus?: string
}

/** A curated 3–5 minute route. Overview mode remains the full portfolio. */
export const PRESENTER_SCENES: Scene[] = [
  { route: 'overview',        title: 'The framework',        note: 'What this is and how it is built.' },
  { route: 'counterparties',  title: 'Who the counterparties are', note: 'The brand on the shopfront is not necessarily the legal counterparty.' },
  { route: 'operating-model', title: 'The operating model',  note: 'Published responsibilities translated into four layers of work.' },
  { route: 'process-maps',    title: 'Corporate onboarding', note: 'Entity, ownership, control, screening, evidence, decision.', focus: 'onboarding' },
  { route: 'walkthroughs',    title: 'Judgement in sequence', note: 'Known, question, evidence, judgement, decision.', focus: 'brand' },
  { route: 'scenarios',       title: 'Proportionate decisions', note: 'Not every complex structure is high risk.' },
  { route: 'role-alignment',  title: 'What this was built from', note: 'Public material and the published role — and what is deliberately left out.' },
]
