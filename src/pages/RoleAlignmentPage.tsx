import { AlignmentMatrix } from '../components/alignment/AlignmentMatrix'
import { SectionHeader } from '../components/common/SectionHeader'
import { CLOSING } from '../data/closing'

export function RoleAlignmentPage({ presenting }: { presenting?: boolean }) {
  return (
    <div className="wrap">
      <SectionHeader eyebrow={CLOSING.eyebrow} title={CLOSING.title} />

      {presenting ? null : <p className="basis">{CLOSING.basis}</p>}

      <section className="close-chain">
        <p className="eyebrow">{CLOSING.chain.t}</p>
        <ol className="cc">
          {CLOSING.chain.steps.map((s, i) => (
            <li key={s.k}>
              <span className="cc-n mono">{String(i + 1).padStart(2, '0')}</span>
              <span className="cc-t">
                <strong>{s.k}</strong>
                <em>{s.d}</em>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {presenting ? null : (
        <>
          <h3 className="close-h">Published role areas against the framework</h3>
          <AlignmentMatrix />
        </>
      )}

      <section className="close-limits">
        <p className="eyebrow">{CLOSING.limits.t}</p>
        <ul>
          {CLOSING.limits.items.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </section>

      <p className="close-final">{CLOSING.close}</p>
    </div>
  )
}
