import type { RouteId } from '../app/routes'

export interface SectionCard {
  id: RouteId
  n: string
  title: string
  line: string
  group: string
}

/** Shown on the Overview so the shape of the framework is legible in one screen. */
export const SECTION_INDEX: SectionCard[] = [
  { id: 'counterparties', n: '02', group: 'The business', title: 'Business & Counterparties',
    line: 'Who actually sits on the other side of the contract, and why the brand is not the answer.' },
  { id: 'operating-model', n: '03', group: 'The business', title: 'KYC Operating Model',
    line: 'The published responsibilities as four layers of work, from casework to change.' },
  { id: 'process-maps', n: '04', group: 'The work', title: 'Process Maps',
    line: 'Four swimlane diagrams showing who holds each step and where work hands over.' },
  { id: 'walkthroughs', n: '05', group: 'The work', title: 'Walk-throughs',
    line: 'Judgement developing in sequence: known, question, evidence, judgement, decision.' },
  { id: 'scenarios', n: '06', group: 'The work', title: 'Scenario Lab',
    line: 'Eight illustrative cases reaching four different decision forms.' },
  { id: 'red-flags', n: '07', group: 'Reference', title: 'Red Flags & Triggers',
    line: 'Each signal with what would make it more concerning, and what would make it less.' },
  { id: 'jargon', n: '08', group: 'Reference', title: 'Jargon Decoder',
    line: 'The vocabulary in plain terms, so the reasoning elsewhere reads clearly.' },
  { id: 'role-alignment', n: '09', group: 'Reference', title: 'Role Alignment',
    line: 'Published role areas mapped to the part of this framework that addresses them.' },
]
