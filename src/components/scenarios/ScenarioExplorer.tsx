import type { Scenario } from '../../data/scenarios'
import { Tag } from '../common/Tag'

const DEC_TONE: Record<string, 'good' | 'brass' | 'warn' | 'bad'> = {
  PROCEED: 'good',
  'PROCEED SUBJECT TO': 'brass',
  'DO NOT APPROVE YET': 'warn',
  ESCALATE: 'bad',
}

export function ScenarioExplorer({ s }: { s: Scenario }) {
  return (
    <div className="detail">
      <p className="illus-note">Illustrative scenario. Not a real counterparty.</p>

      <h4 className="detail-h">What we know</h4>
      <ul className="detail-list">
        {s.known.map((k, i) => <li key={i}>{k}</li>)}
      </ul>

      <h4 className="detail-h">What matters</h4>
      <p className="detail-p">{s.matters}</p>

      <h4 className="detail-h">What is missing</h4>
      <ul className="detail-list gap-list">
        {s.missing.map((m, i) => <li key={i}>{m}</li>)}
      </ul>

      <h4 className="detail-h">What I would investigate</h4>
      <ul className="detail-list q">
        {s.investigate.map((v, i) => <li key={i}>{v}</li>)}
      </ul>

      <div className="sc-decision">
        <Tag tone={DEC_TONE[s.decision]}>{s.decision}</Tag>
        <p>{s.decisionWhy}</p>
      </div>

      <div className="detail-note">
        <p className="eyebrow">Proportionality</p>
        <p>{s.proportionality}</p>
      </div>
    </div>
  )
}
