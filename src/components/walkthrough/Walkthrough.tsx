import { useEffect, useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import type { Walkthrough as WT } from '../../data/walkthroughs'

const ORDER = ['KNOWN', 'QUESTION', 'EVIDENCE', 'JUDGEMENT', 'DECISION'] as const

const CAPTION: Record<string, string> = {
  KNOWN: 'What is on the file',
  QUESTION: 'What it does not answer',
  EVIDENCE: 'What is obtained',
  JUDGEMENT: 'What it supports',
  DECISION: 'What is recorded',
}

export function Walkthrough({ wt, presenting = false }: { wt: WT; presenting?: boolean }) {
  const [shown, setShown] = useState(presenting ? wt.steps.length : 1)
  useEffect(() => setShown(presenting ? wt.steps.length : 1), [wt.id, presenting, wt.steps.length])

  const total = wt.steps.length
  const done = shown >= total

  return (
    <div className="wt2">
      {/* stage spine — the structure of the reasoning, always visible */}
      <ol className="wt-spine" aria-label="Reasoning stages">
        {ORDER.map((st, i) => {
          const state = i < shown - 1 ? 'past' : i === shown - 1 ? 'now' : 'future'
          return (
            <li key={st} className={`wt-sp ${state}`}>
              <span className="wt-sp-dot" aria-hidden="true">
                {state === 'past' ? <Check size={11} strokeWidth={3} /> : i + 1}
              </span>
              <span className="wt-sp-t">
                <strong>{st}</strong>
                <em>{CAPTION[st]}</em>
              </span>
            </li>
          )
        })}
      </ol>

      <div className="wt-body">
        <div className="wt-lead">
          <div>
            <p className="eyebrow">The point this proves</p>
            <p className="wt-core">{wt.corePoint}</p>
          </div>
          {presenting ? null : (
            <div className="wt-ctrl">
              <span className="wt-count mono">{shown} / {total}</span>
              <button className="btn sm" onClick={() => setShown((s) => Math.min(s + 1, total))} disabled={done}>
                {done ? 'Complete' : 'Reveal next'}
              </button>
              <button className="icon-btn" onClick={() => setShown(1)} aria-label="Reset walk-through">
                <RotateCcw size={14} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <ol className="wt-track">
          {wt.steps.slice(0, shown).map((s, i) => (
            <li key={s.stage} className={`wt-node k-${s.stage.toLowerCase()}${i === shown - 1 ? ' current' : ''}`}>
              <span className="wt-rail" aria-hidden="true" />
              <span className="wt-badge">{s.stage}</span>
              <div className="wt-card">
                <strong>{s.heading}</strong>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
