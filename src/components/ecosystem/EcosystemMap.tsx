import { ECOSYSTEM } from '../../data/ecosystem'

interface Props {
  activeId: string | null
  onSelect: (id: string) => void
}

/* Fixed geometry: platform in the centre, five relationship groups around it.
   Hand-placed so connectors never cross and labels never collide. */
const W = 920
const H = 470
const CX = W / 2
const CY = H / 2

const SLOTS: Record<string, { x: number; y: number; anchor: 'start' | 'end' | 'middle' }> = {
  'business-units':  { x: 150, y: 92,  anchor: 'middle' },
  'brand-partners':  { x: 150, y: 378, anchor: 'middle' },
  'owners-guarantors': { x: CX, y: 424, anchor: 'middle' },
  suppliers:         { x: 770, y: 378, anchor: 'middle' },
  capital:           { x: 770, y: 92,  anchor: 'middle' },
}

const RX = 96
const RY = 33

export function EcosystemMap({ activeId, onSelect }: Props) {
  const { groups, centre } = ECOSYSTEM

  return (
    <div className="eco-wrap">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="eco"
        role="group"
        aria-label="Counterparty relationship map"
      >
        <defs>
          <marker id="eco-dot" markerWidth="6" markerHeight="6" refX="3" refY="3">
            <circle cx="3" cy="3" r="2.2" fill="var(--line)" />
          </marker>
        </defs>

        {groups.map((g) => {
          const s = SLOTS[g.id]
          if (!s) return null
          const on = activeId === g.id
          const dx = s.x - CX
          const dy = s.y - CY
          const len = Math.hypot(dx, dy) || 1
          const ux = dx / len
          const uy = dy / len
          return (
            <line
              key={`e-${g.id}`}
              x1={CX + ux * 124}
              y1={CY + uy * 50}
              x2={s.x - ux * (RX - 6)}
              y2={s.y - uy * (RY - 4)}
              className={`eco-edge${on ? ' on' : ''}`}
            />
          )
        })}

        {/* centre */}
        <g className="eco-centre" aria-hidden="true">
          <rect x={CX - 134} y={CY - 50} width={268} height={100} rx={14} />
          <text x={CX} y={CY - 16} className="eco-centre-t">{centre.label}</text>
          <foreignObject x={CX - 122} y={CY - 4} width={244} height={50}>
            <p className="eco-centre-s">{centre.sub}</p>
          </foreignObject>
        </g>

        {groups.map((g) => {
          const s = SLOTS[g.id]
          if (!s) return null
          const on = activeId === g.id
          return (
            <g
              key={g.id}
              className={`eco-node${on ? ' on' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={on}
              aria-label={`${g.label}. ${g.short}`}
              onClick={() => onSelect(g.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(g.id)
                }
              }}
            >
              <rect x={s.x - RX} y={s.y - RY} width={RX * 2} height={RY * 2} rx={11} />
              <text x={s.x} y={s.y - 6} className="eco-node-t">{g.label}</text>
              <foreignObject x={s.x - RX + 10} y={s.y + 1} width={RX * 2 - 20} height={30}>
                <p className="eco-node-s">{g.short}</p>
              </foreignObject>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
