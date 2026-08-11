import type { Scenario } from '../../data/scenarios'
import { Tag } from '../common/Tag'

const DEC_TONE: Record<string, 'good' | 'brass' | 'warn' | 'bad'> = {
  PROCEED: 'good',
  'PROCEED SUBJECT TO': 'brass',
  'DO NOT APPROVE YET': 'warn',
  ESCALATE: 'bad',
}

export function ScenarioCard({ s, onOpen }: { s: Scenario; onOpen: () => void }) {
  return (
    <article className="sc-card">
      <div className="sc-top">
        <Tag>{s.tag}</Tag>
        <Tag tone={DEC_TONE[s.decision]}>{s.decision}</Tag>
      </div>
      <h3 className="sc-title">{s.title}</h3>
      <p className="sc-matters">{s.matters}</p>
      <div className="sc-foot">
        <span className="sc-gapn mono">{s.missing.length} evidence gap{s.missing.length === 1 ? '' : 's'}</span>
        <button className="link-btn" onClick={onOpen}>
          Open analysis
        </button>
      </div>
      <span className="sc-illus">Illustrative scenario</span>
    </article>
  )
}
