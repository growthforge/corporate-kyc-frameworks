import { ALIGNMENT } from '../../data/roleAlignment'

export function AlignmentMatrix() {
  return (
    <div className="am">
      <div className="am-head" aria-hidden="true">
        <span>Published role area</span>
        <span>Framework evidence</span>
        <span>Where</span>
      </div>
      {ALIGNMENT.map((r) => (
        <div className="am-row" key={r.area}>
          <div className="am-area"><strong>{r.area}</strong></div>
          <div className="am-ev">{r.evidence}</div>
          <div className="am-where">
            <a href={r.route}>{r.where}</a>
          </div>
        </div>
      ))}
    </div>
  )
}
