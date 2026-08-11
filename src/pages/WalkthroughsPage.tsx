import { useEffect, useState } from 'react'
import { WALKTHROUGHS } from '../data/walkthroughs'
import { Walkthrough } from '../components/walkthrough/Walkthrough'
import { SectionHeader } from '../components/common/SectionHeader'

export function WalkthroughsPage({ focus, presenting }: { focus?: string; presenting?: boolean }) {
  const [id, setId] = useState(WALKTHROUGHS[0].id)

  useEffect(() => {
    if (!focus) return
    const hit = WALKTHROUGHS.find((w) => w.id.includes(focus))
    if (hit) setId(hit.id)
  }, [focus])

  const wt = WALKTHROUGHS.find((w) => w.id === id) ?? WALKTHROUGHS[0]

  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="05 · Walk-throughs"
        title="How the judgement develops"
        lede="Each walk-through moves from what is known to a decision, one step at a time. The sequence is the point, not the volume of detail."
      />

      <div className="pm-tabs" role="tablist" aria-label="Walk-throughs">
        {WALKTHROUGHS.map((w) => (
          <button
            key={w.id}
            role="tab"
            aria-selected={w.id === id}
            className={`pm-tab${w.id === id ? ' on' : ''}`}
            onClick={() => setId(w.id)}
          >
            {w.tab}
          </button>
        ))}
      </div>

      <Walkthrough wt={wt} presenting={presenting} />
    </div>
  )
}
