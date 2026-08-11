import { useMemo, useState } from 'react'
import { JARGON } from '../data/jargon'
import { JargonGrid } from '../components/jargon/JargonGrid'
import { SearchInput } from '../components/common/SearchInput'
import { SectionHeader } from '../components/common/SectionHeader'

export function JargonPage() {
  const [q, setQ] = useState('')

  const terms = useMemo(() => {
    const s = q.trim().toLowerCase()
    if (!s) return JARGON
    return JARGON.filter((t) =>
      [t.term, t.abbr, t.plain, t.why, t.group].join(' ').toLowerCase().includes(s),
    )
  }, [q])

  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="08 · Jargon decoder"
        title="The vocabulary, in plain terms"
        lede="Definitions written so that a non-specialist reader follows the reasoning elsewhere on this site."
        aside={
          <SearchInput
            value={q}
            onChange={setQ}
            label="Filter glossary terms"
            placeholder="Filter terms…"
          />
        }
      />
      <p className="hint" aria-live="polite">
        {terms.length} of {JARGON.length} terms
      </p>
      <JargonGrid terms={terms} />
    </div>
  )
}
