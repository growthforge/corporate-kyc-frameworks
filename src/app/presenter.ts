import type { RouteId } from './routes'

export interface Scene {
  route: RouteId
  title: string
  note: string
  /** the standing "what this screen is built from" line — shown on every scene */
  basis: string
  /** optional focus hint consumed by the page (e.g. which map to open) */
  focus?: string
}

/** A curated 3–5 minute route. Overview mode remains the full portfolio. */
export const PRESENTER_SCENES: Scene[] = [
  {
    route: 'overview',
    title: 'The framework',
    note: 'What this is and how it is built.',
    basis: 'Public McArthurGlen material and the published role description.',
  },
  {
    route: 'counterparties',
    title: 'Who the counterparties are',
    note: 'The brand on the shopfront is not necessarily the legal counterparty.',
    basis: 'Counterparty types named in public material and the published role. General to the sector, not a list of McArthurGlen’s relationships.',
  },
  {
    route: 'operating-model',
    title: 'The operating model',
    note: 'Published responsibilities translated into four layers of work.',
    basis: 'The published role description only. McArthurGlen’s own operating model, systems and approval routes are not public and are not represented here.',
  },
  {
    route: 'process-maps',
    title: 'Corporate onboarding',
    note: 'Entity, ownership, control, screening, evidence, decision.',
    basis: 'How I would structure the work. Not a description of any organisation’s internal process.',
    focus: 'onboarding',
  },
  {
    route: 'walkthroughs',
    title: 'Judgement in sequence',
    note: 'Known, question, evidence, judgement, decision.',
    basis: 'An illustrative case. No real counterparty is used anywhere in this framework.',
    focus: 'brand',
  },
  {
    route: 'scenarios',
    title: 'Proportionate decisions',
    note: 'Not every complex structure is high risk.',
    basis: 'Illustrative scenarios written to show a range of outcomes, not a sample of real files.',
  },
  {
    route: 'role-alignment',
    title: 'What this was built from',
    note: 'Public material and the published role — and what is deliberately left out.',
    basis: 'Public material, the published role, and current UK regulation and regulator guidance.',
  },
]
