import type { MapNode } from '../../data/processMaps'
import { Tag } from '../common/Tag'

const TONE: Record<string, 'grey' | 'burgundy' | 'brass' | 'good' | 'warn' | 'bad' | 'info'> = {
  stage: 'grey',
  decision: 'burgundy',
  evidence: 'info',
  escalation: 'warn',
  outcome: 'good',
}

export function ProcessDetail({ node }: { node: MapNode }) {
  return (
    <div className="detail">
      <Tag tone={TONE[node.kind] ?? 'grey'}>{node.kind}</Tag>
      <p className="detail-lede" style={{ marginTop: 10 }}>{node.detail}</p>

      <h4 className="detail-h">Questions resolved here</h4>
      <ul className="detail-list q">
        {node.asks.map((a, i) => (
          <li key={i}>{a}</li>
        ))}
      </ul>

      <div className="detail-note gap">
        <p className="eyebrow">Typical evidence gap</p>
        <p>{node.gap}</p>
      </div>
    </div>
  )
}
