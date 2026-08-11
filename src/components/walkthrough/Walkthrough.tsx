import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import type { Walkthrough as WT } from '../../data/walkthroughs'

const STAGE_TONE: Record<string, string> = {
  KNOWN: 'k-known',
  QUESTION: 'k-question',
  EVIDENCE: 'k-evidence',
  JUDGEMENT: 'k-judgement',
  DECISION: 'k-decision',
}

export function Walkthrough({ wt }: { wt: WT }) {
  const [shown, setShown] = useState(1)
  useEffect(() => setShown(1), [wt.id])

  const done = shown >= wt.steps.length

  return (
    <div className="wt">
      <div className="wt-head">
        <div>
          <h3 className="wt-title">{wt.title}</h3>
          <p className="wt-core">{wt.corePoint}</p>
        </div>
        <div className="wt-ctrl">
          <span className="wt-count mono">{shown} / {wt.steps.length}</span>
          <button
            className="tb-btn"
            onClick={() => setShown((s) => Math.min(s + 1, wt.steps.length))}
            disabled={done}
          >
            Reveal next
          </button>
          <button className="icon-btn" onClick={() => setShown(1)} aria-label="Reset walk-through">
            <RotateCcw size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ol className="wt-steps">
        {wt.steps.slice(0, shown).map((s, i) => (
          <li key={s.stage} className={`wt-step ${STAGE_TONE[s.stage]}`} style={{ animationDelay: `${i * 20}ms` }}>
            <span className="wt-stage">{s.stage}</span>
            <div>
              <strong>{s.heading}</strong>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {!done ? (
        <p className="wt-hint">{wt.steps.length - shown} step{wt.steps.length - shown === 1 ? '' : 's'} remaining</p>
      ) : null}
    </div>
  )
}
