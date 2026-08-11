import type { Decision } from '../../data/scenarios'

export const DECISIONS: Decision[] = ['PROCEED', 'PROCEED SUBJECT TO', 'DO NOT APPROVE YET', 'ESCALATE']

export const DEC_CLASS: Record<Decision, string> = {
  PROCEED: 'd-proceed',
  'PROCEED SUBJECT TO': 'd-conditional',
  'DO NOT APPROVE YET': 'd-hold',
  ESCALATE: 'd-escalate',
}

const BLURB: Record<Decision, string> = {
  PROCEED: 'The evidence supports the relationship as it stands.',
  'PROCEED SUBJECT TO': 'Acceptable once one named condition is met.',
  'DO NOT APPROVE YET': 'A specific point is unresolved, not a refusal.',
  ESCALATE: 'The judgement sits above the analyst.',
}

interface Props {
  counts: Record<string, number>
  active: Decision | null
  onPick: (d: Decision | null) => void
}

export function DecisionSpectrum({ counts, active, onPick }: Props) {
  return (
    <div className="spectrum" role="group" aria-label="Filter scenarios by decision">
      {DECISIONS.map((d) => {
        const on = active === d
        return (
          <button
            key={d}
            className={`sp-cell ${DEC_CLASS[d]}${on ? ' on' : ''}`}
            aria-pressed={on}
            onClick={() => onPick(on ? null : d)}
          >
            <span className="sp-n mono">{counts[d] ?? 0}</span>
            <strong>{d}</strong>
            <em>{BLURB[d]}</em>
          </button>
        )
      })}
    </div>
  )
}
