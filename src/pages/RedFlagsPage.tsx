import { useState } from 'react'
import { RED_FLAGS } from '../data/redFlags'
import { SignalCard } from '../components/redflags/SignalCard'
import { SectionHeader } from '../components/common/SectionHeader'

export function RedFlagsPage() {
  const [group, setGroup] = useState(RED_FLAGS[0].id)
  const g = RED_FLAGS.find((x) => x.id === group) ?? RED_FLAGS[0]

  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="07 · Red flags & triggers"
        title="A signal is a question, not a conclusion"
        lede="Every signal below is paired with what would make it more concerning and what would make it less. That second column is what separates judgement from pattern-matching."
      />

      <div className="pm-tabs" role="tablist" aria-label="Signal groups">
        {RED_FLAGS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={x.id === group}
            className={`pm-tab${x.id === group ? ' on' : ''}`}
            onClick={() => setGroup(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>

      <p className="pm-principle">{g.blurb}</p>

      <div className="sig-grid">
        {g.signals.map((s, i) => (
          <SignalCard key={i} s={s} />
        ))}
      </div>
    </div>
  )
}
