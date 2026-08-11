import type { Term } from '../../data/jargon'

export function JargonGrid({ terms }: { terms: Term[] }) {
  if (!terms.length) {
    return (
      <div className="empty">
        <p><strong>No terms match that search.</strong></p>
        <p>Try a shorter word, or clear the filter to see the full glossary.</p>
      </div>
    )
  }
  return (
    <div className="jg">
      {terms.map((t) => (
        <article key={t.term} className="jg-item">
          <header>
            <h3>{t.term}</h3>
            {t.abbr ? <span className="jg-abbr">{t.abbr}</span> : null}
            <span className="jg-grp">{t.group}</span>
          </header>
          <p className="jg-plain">{t.plain}</p>
          <p className="jg-why"><span className="eyebrow">Why it matters here</span>{t.why}</p>
        </article>
      ))}
    </div>
  )
}
