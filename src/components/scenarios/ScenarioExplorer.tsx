import type { Scenario } from '../../data/scenarios'
import { DEC_CLASS } from './DecisionSpectrum'

export function ScenarioExplorer({ s }: { s: Scenario }) {
  return (
    <div className="scx">
      {/* the analytical grid: facts against gaps, then the pivot and the actions */}
      <div className="scx-grid">
        <section className="scx-q known">
          <p className="eyebrow">What is established</p>
          <ul>{s.known.map((k, i) => <li key={i}>{k}</li>)}</ul>
        </section>
        <section className="scx-q missing">
          <p className="eyebrow">What is missing</p>
          <ul>{s.missing.map((m, i) => <li key={i}>{m}</li>)}</ul>
        </section>
      </div>

      <section className="scx-pivot">
        <p className="eyebrow">What actually changes the decision</p>
        <p>{s.matters}</p>
      </section>

      <section className="scx-actions">
        <p className="eyebrow">What the file needs next</p>
        <ol>{s.investigate.map((v, i) => <li key={i}>{v}</li>)}</ol>
      </section>

      <section className={`scx-dec ${DEC_CLASS[s.decision]}`}>
        <span className="scx-dec-tag">{s.decision}</span>
        <p>{s.decisionWhy}</p>
      </section>

      <section className="scx-prop">
        <p className="eyebrow">Proportionality</p>
        <p>{s.proportionality}</p>
      </section>
    </div>
  )
}
