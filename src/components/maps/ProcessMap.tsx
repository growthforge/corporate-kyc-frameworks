import { useMemo } from 'react'
import type { MapNode, ProcessMap as MapT } from '../../data/processMaps'

interface Props {
  map: MapT
  activeId: string | null
  onSelect: (id: string) => void
}

const NW = 132
const NH = 62
const GAP_X = 34
const ROW_GAP = 62
const PER_ROW = 5
const PAD = 16

/** Serpentine layout: readable left-to-right, wraps without crossing connectors. */
function layout(nodes: MapNode[]) {
  return nodes.map((n, i) => {
    const row = Math.floor(i / PER_ROW)
    const col = i % PER_ROW
    const leftToRight = row % 2 === 0
    const c = leftToRight ? col : PER_ROW - 1 - col
    return {
      node: n,
      i,
      row,
      x: PAD + c * (NW + GAP_X),
      y: PAD + row * (NH + ROW_GAP),
      ltr: leftToRight,
    }
  })
}

export function ProcessMap({ map, activeId, onSelect }: Props) {
  const placed = useMemo(() => layout(map.nodes), [map])
  const rows = Math.ceil(map.nodes.length / PER_ROW)
  const W = PAD * 2 + PER_ROW * NW + (PER_ROW - 1) * GAP_X
  const H = PAD * 2 + rows * NH + (rows - 1) * ROW_GAP

  return (
    <div className="pm-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="pm" role="group" aria-label={map.title}>
        <defs>
          <marker id="pm-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
            <path d="M0,1 L7,4.5 L0,8" fill="none" stroke="var(--line)" strokeWidth="1.4" />
          </marker>
        </defs>

        {placed.slice(0, -1).map((p, i) => {
          const n = placed[i + 1]
          const sameRow = p.row === n.row
          if (sameRow) {
            const x1 = p.ltr ? p.x + NW : p.x
            const x2 = p.ltr ? n.x : n.x + NW
            return (
              <line
                key={`c${i}`}
                x1={x1} y1={p.y + NH / 2}
                x2={x2} y2={n.y + NH / 2}
                className="pm-edge" markerEnd="url(#pm-arrow)"
              />
            )
          }
          /* drop to the next row on the outer edge — no crossings */
          const cx = p.ltr ? p.x + NW / 2 : p.x + NW / 2
          const d = `M ${cx} ${p.y + NH} L ${cx} ${p.y + NH + ROW_GAP / 2} L ${n.x + NW / 2} ${p.y + NH + ROW_GAP / 2} L ${n.x + NW / 2} ${n.y}`
          return <path key={`c${i}`} d={d} className="pm-edge" fill="none" markerEnd="url(#pm-arrow)" />
        })}

        {placed.map((p) => {
          const on = activeId === p.node.id
          return (
            <g
              key={p.node.id}
              className={`pm-node k-${p.node.kind}${on ? ' on' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={on}
              aria-label={`Step ${p.i + 1}: ${p.node.label}`}
              onClick={() => onSelect(p.node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(p.node.id)
                }
              }}
            >
              <rect x={p.x} y={p.y} width={NW} height={NH} rx={9} />
              <text x={p.x + 11} y={p.y + 19} className="pm-n">{String(p.i + 1).padStart(2, '0')}</text>
              <foreignObject x={p.x + 10} y={p.y + 24} width={NW - 20} height={NH - 30}>
                <p className="pm-l">{p.node.label}</p>
              </foreignObject>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
