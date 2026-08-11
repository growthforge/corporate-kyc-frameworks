import type { Scenario } from '../../data/scenarios'
import { DEC_CLASS } from './DecisionSpectrum'

export function ScenarioCard({ s, onOpen, presenting }: { s: Scenario; onOpen: () => void; presenting?: boolean }) {
  return (
    <button className={`sc2 ${DEC_CLASS[s.decision]}`} onClick={onOpen}>
      <span className="sc2-rail" aria-hidden="true" />
      <span className="sc2-top">
        <span className="sc2-tag">{s.tag}</span>
        <span className="sc2-dec">{s.decision}</span>
      </span>
      <strong className="sc2-title">{s.title}</strong>
      <span className="sc2-matters">{s.matters}</span>
      {presenting ? null : (
        <span className="sc2-foot">
          <span className="mono">{s.missing.length} evidence gaps</span>
          <span className="sc2-open">Open analysis →</span>
        </span>
      )}
    </button>
  )
}
