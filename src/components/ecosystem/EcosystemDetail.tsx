import type { EcosystemGroup } from '../../data/ecosystem'

export function EcosystemDetail({ group }: { group: EcosystemGroup }) {
  return (
    <div className="detail">
      <p className="detail-lede">{group.what}</p>

      <h4 className="detail-h">What the KYC view establishes</h4>
      <ul className="detail-list">
        {group.points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>

      <h4 className="detail-h">Questions this raises</h4>
      <ul className="detail-list q">
        {group.questions.map((q, i) => (
          <li key={i}>{q}</li>
        ))}
      </ul>

      <div className="detail-note">
        <p className="eyebrow">Why it is analytically interesting</p>
        <p>{group.risk}</p>
      </div>
    </div>
  )
}
