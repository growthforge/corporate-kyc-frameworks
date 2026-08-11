import type { Signal } from '../../data/redFlags'

export function SignalCard({ s }: { s: Signal }) {
  return (
    <article className="sig">
      <div className="sig-signal">
        <p className="eyebrow">Signal</p>
        <p className="sig-t">{s.signal}</p>
      </div>
      <div className="sig-why">
        <p className="eyebrow">Why it matters</p>
        <p>{s.why}</p>
      </div>
      <div className="sig-split">
        <div className="sig-more">
          <p className="eyebrow">More concerning if</p>
          <p>{s.more}</p>
        </div>
        <div className="sig-less">
          <p className="eyebrow">Less concerning if</p>
          <p>{s.less}</p>
        </div>
      </div>
    </article>
  )
}
