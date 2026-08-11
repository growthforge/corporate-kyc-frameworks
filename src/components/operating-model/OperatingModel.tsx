import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { OPERATING_MODEL } from '../../data/operatingModel'

export function OperatingModel() {
  const [open, setOpen] = useState<string | null>(OPERATING_MODEL.layers[0]?.id ?? null)

  return (
    <div className="om">
      {OPERATING_MODEL.layers.map((l) => {
        const isOpen = open === l.id
        return (
          <section key={l.id} className={`om-layer${isOpen ? ' on' : ''}`}>
            <h3>
              <button
                className="om-head"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : l.id)}
              >
                <span className="om-letter" aria-hidden="true">{l.letter}</span>
                <span className="om-head-t">
                  <strong>{l.label}</strong>
                  <em>{l.summary}</em>
                </span>
                <ChevronDown size={17} className="om-chev" aria-hidden="true" />
              </button>
            </h3>

            <ul className="om-chips">
              {l.items.map((it, i) => (
                <li key={i}>{it}</li>
              ))}
            </ul>

            {isOpen ? (
              <div className="om-body">
                <div>
                  <p className="eyebrow">What this layer is</p>
                  <p>{l.what}</p>
                </div>
                <div>
                  <p className="eyebrow">What good looks like</p>
                  <p>{l.good}</p>
                </div>
                <div>
                  <p className="eyebrow">Where judgement enters</p>
                  <p>{l.judgement}</p>
                </div>
              </div>
            ) : null}
          </section>
        )
      })}
    </div>
  )
}
