import { ECOSYSTEM } from '../../data/ecosystem'

interface Props {
  activeId: string | null
  onSelect: (id: string) => void
}

/* The platform sits above; each relationship population hangs off it as a column.
   Columns carry the forms the counterparty actually takes, because that is the
   point of the screen — the brand is not the contracting entity. */
export function EcosystemMap({ activeId, onSelect }: Props) {
  const { groups, centre } = ECOSYSTEM

  return (
    <div className="eco2">
      <div className="eco2-platform">
        <span className="eco2-plabel">The platform</span>
        <strong>{centre.label}</strong>
        <em>{centre.sub}</em>
      </div>

      <svg className="eco2-links" viewBox="0 0 1000 34" preserveAspectRatio="none" aria-hidden="true">
        <path d="M500 0 V12" />
        <path d="M100 34 V22 H500 V12" />
        <path d="M300 34 V22 H500" />
        <path d="M500 34 V12" />
        <path d="M700 34 V22 H500" />
        <path d="M900 34 V22 H500 V12" />
      </svg>

      <ul className="eco2-cols">
        {groups.map((g) => {
          const on = activeId === g.id
          return (
            <li key={g.id}>
              <button
                className={`eco2-col${on ? ' on' : ''}`}
                aria-pressed={on}
                onClick={() => onSelect(g.id)}
              >
                <span className="eco2-h">{g.label}</span>
                <span className="eco2-s">{g.short}</span>
                <span className="eco2-forms">
                  {g.forms.map((f) => (
                    <em key={f}>{f}</em>
                  ))}
                </span>
                <span className="eco2-ask">{g.ask}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
