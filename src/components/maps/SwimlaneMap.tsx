import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react'
import type { LaneMap, LaneNode } from '../../data/processMaps'

/* ── fixed grid geometry ───────────────────────────────────────────────── */
const GUTTER = 126      // lane-label column
const COL_W = 146
const LANE_H = 104
const NW = 122
const NH = 58
const PAD_T = 34        // column ruler
const PAD_B = 16
const PAD_R = 26

interface Props {
  map: LaneMap
  activeId: string | null
  onSelect: (id: string | null) => void
}

interface Placed { n: LaneNode; x: number; y: number; cx: number; cy: number }

export function SwimlaneMap({ map, activeId, onSelect }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)
  const drag = useRef<{ x: number; sl: number } | null>(null)

  const cols = useMemo(() => Math.max(...map.nodes.map((n) => n.col)) + 1, [map])
  const lanes = map.lanes.length
  const W = GUTTER + cols * COL_W + PAD_R
  const H = PAD_T + lanes * LANE_H + PAD_B

  const placed = useMemo<Placed[]>(
    () =>
      map.nodes.map((n) => {
        const x = GUTTER + n.col * COL_W + (COL_W - NW) / 2
        const y = PAD_T + n.lane * LANE_H + (LANE_H - NH) / 2
        return { n, x, y, cx: x + NW / 2, cy: y + NH / 2 }
      }),
    [map],
  )

  const byId = useMemo(() => {
    const m: Record<string, Placed> = {}
    placed.forEach((p) => (m[p.n.id] = p))
    return m
  }, [placed])

  /* Fit shows the whole shape; the default keeps labels at a readable size and
     lets the reader pan. Never shrink below 0.62 — text stops being legible. */
  const fit = useCallback(() => {
    const cw = wrapRef.current?.clientWidth ?? W
    setZoom(Math.max(0.7, Math.min(1, +(cw / W).toFixed(3))))
  }, [W])

  const natural = useCallback(() => {
    setZoom(1)
    if (wrapRef.current) wrapRef.current.scrollLeft = 0
  }, [])

  /* open showing the whole shape — that is the point of a swimlane — but never
     below the size at which the labels stop being readable on a laptop. */
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const cw = wrapRef.current?.clientWidth ?? W
      setZoom(Math.max(0.84, Math.min(1, +((cw - 4) / W).toFixed(3))))
      if (wrapRef.current) wrapRef.current.scrollLeft = 0
    })
    onSelect(null)
    return () => window.cancelAnimationFrame(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map.id])

  /* drag to pan horizontally */
  const onDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest('.sl-node')) return
    drag.current = { x: e.clientX, sl: wrapRef.current?.scrollLeft ?? 0 }
    ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || !wrapRef.current) return
    wrapRef.current.scrollLeft = drag.current.sl - (e.clientX - drag.current.x)
  }
  const onUp = () => { drag.current = null }

  /* keyboard traversal: move to the nearest node in that direction */
  const step = (dir: 'l' | 'r' | 'u' | 'd') => {
    const cur = activeId ? byId[activeId] : null
    if (!cur) { onSelect(placed[0]?.n.id ?? null); return }
    const pool = placed.filter((p) => {
      if (dir === 'l') return p.n.col < cur.n.col
      if (dir === 'r') return p.n.col > cur.n.col
      if (dir === 'u') return p.n.lane < cur.n.lane
      return p.n.lane > cur.n.lane
    })
    if (!pool.length) return
    pool.sort(
      (a, b) =>
        Math.hypot(a.cx - cur.cx, a.cy - cur.cy) - Math.hypot(b.cx - cur.cx, b.cy - cur.cy),
    )
    onSelect(pool[0].n.id)
  }

  /* orthogonal edge path with rounded corners */
  const edgePath = (a: Placed, b: Placed, kind: string) => {
    const r = 9
    const sameLane = a.n.lane === b.n.lane
    const backward = b.n.col <= a.n.col

    if (sameLane && !backward) {
      return `M ${a.x + NW} ${a.cy} L ${b.x - 7} ${b.cy}`
    }

    if (backward || kind === 'loop') {
      // route under the lane band and back
      const dip = Math.max(a.y, b.y) + NH + 26
      return (
        `M ${a.cx} ${a.y + NH} L ${a.cx} ${dip - r} Q ${a.cx} ${dip} ${a.cx - r} ${dip} ` +
        `L ${b.cx + r} ${dip} Q ${b.cx} ${dip} ${b.cx} ${dip - r} L ${b.cx} ${b.y + NH + 7}`
      )
    }

    // cross-lane handoff: right, vertical in the column gap, then into the target
    const midX = b.x - (COL_W - NW) / 2 - 14
    const down = b.cy > a.cy
    const v = down ? 1 : -1
    return (
      `M ${a.x + NW} ${a.cy} L ${midX - r} ${a.cy} Q ${midX} ${a.cy} ${midX} ${a.cy + v * r} ` +
      `L ${midX} ${b.cy - v * r} Q ${midX} ${b.cy} ${midX + r} ${b.cy} L ${b.x - 7} ${b.cy}`
    )
  }

  return (
    <div className="sl-shell">
      <div className="sl-toolbar no-print">
        <span className="sl-legend">{map.legend}</span>
        <div className="sl-zoom">
          <button className="icon-btn" onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))} aria-label="Zoom out">
            <Minus size={14} aria-hidden="true" />
          </button>
          <span className="sl-pct mono">{Math.round(zoom * 100)}%</span>
          <button className="icon-btn" onClick={() => setZoom((z) => Math.min(1.9, +(z + 0.15).toFixed(2)))} aria-label="Zoom in">
            <Plus size={14} aria-hidden="true" />
          </button>
          <button className="icon-btn" onClick={fit} aria-label="Fit whole diagram to view">
            <Maximize2 size={14} aria-hidden="true" />
          </button>
          <button className="icon-btn" onClick={() => { natural(); onSelect(null) }} aria-label="Reset diagram">
            <RotateCcw size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="sl-canvas"
        ref={wrapRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          width={Math.round(W * zoom)}
          height={Math.round(H * zoom)}
          className="sl"
          role="group"
          aria-label={`${map.title}. Swimlane diagram, ${map.nodes.length} steps across ${lanes} lanes.`}
          onKeyDown={(e) => {
            const k = e.key
            if (k === 'ArrowRight') { e.preventDefault(); step('r') }
            else if (k === 'ArrowLeft') { e.preventDefault(); step('l') }
            else if (k === 'ArrowUp') { e.preventDefault(); step('u') }
            else if (k === 'ArrowDown') { e.preventDefault(); step('d') }
          }}
        >
          <defs>
            <marker id="sl-a" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
              <path d="M0,1.2 L6.5,4 L0,6.8" fill="none" stroke="#b9a9b9" strokeWidth="1.4" strokeLinecap="round" />
            </marker>
            <marker id="sl-a-h" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
              <path d="M0,1.2 L6.5,4 L0,6.8" fill="none" stroke="var(--burgundy)" strokeWidth="1.5" strokeLinecap="round" />
            </marker>
            <marker id="sl-a-e" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
              <path d="M0,1.2 L6.5,4 L0,6.8" fill="none" stroke="var(--warn)" strokeWidth="1.5" strokeLinecap="round" />
            </marker>
          </defs>

          <g>
            {/* lane bands + labels */}
            {map.lanes.map((l, i) => (
              <g key={l}>
                <rect
                  x={0} y={PAD_T + i * LANE_H} width={W} height={LANE_H}
                  className={`sl-band${i % 2 ? ' alt' : ''}`}
                />
                <line x1={0} y1={PAD_T + i * LANE_H} x2={W} y2={PAD_T + i * LANE_H} className="sl-rule" />
                <foreignObject x={12} y={PAD_T + i * LANE_H + 12} width={GUTTER - 30} height={LANE_H - 24}>
                  <p className="sl-lane-l">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {l}
                  </p>
                </foreignObject>
              </g>
            ))}
            <line x1={GUTTER} y1={PAD_T} x2={GUTTER} y2={PAD_T + lanes * LANE_H} className="sl-rule strong" />
            <line x1={0} y1={PAD_T + lanes * LANE_H} x2={W} y2={PAD_T + lanes * LANE_H} className="sl-rule" />

            {/* column ruler */}
            {Array.from({ length: cols }, (_, c) => (
              <text key={c} x={GUTTER + c * COL_W + COL_W / 2} y={20} className="sl-col-n">
                {String(c + 1).padStart(2, '0')}
              </text>
            ))}

            {/* edges under nodes */}
            {map.edges.map((e, i) => {
              const a = byId[e.from]
              const b = byId[e.to]
              if (!a || !b) return null
              const hot = activeId === e.from || activeId === e.to
              const marker =
                e.kind === 'escalate' ? 'url(#sl-a-e)' : e.kind === 'handoff' ? 'url(#sl-a-h)' : 'url(#sl-a)'
              return (
                <g key={i}>
                  <path
                    d={edgePath(a, b, e.kind)}
                    className={`sl-edge k-${e.kind}${hot ? ' hot' : ''}`}
                    fill="none"
                    markerEnd={marker}
                  />
                  {e.label && hot ? (
                    <text
                      x={(a.cx + b.cx) / 2}
                      y={a.n.lane === b.n.lane ? a.cy - 10 : (a.cy + b.cy) / 2 - 6}
                      className="sl-edge-l"
                    >
                      {e.label}
                    </text>
                  ) : null}
                </g>
              )
            })}

            {/* nodes */}
            {placed.map((p, i) => {
              const on = activeId === p.n.id
              return (
                <g
                  key={p.n.id}
                  className={`sl-node k-${p.n.kind}${on ? ' on' : ''}`}
                  transform={`translate(${p.x} ${p.y})`}
                  tabIndex={0}
                  role="button"
                  aria-pressed={on}
                  aria-label={`${map.lanes[p.n.lane]}, step ${i + 1}: ${p.n.label}`}
                  onClick={() => onSelect(on ? null : p.n.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onSelect(on ? null : p.n.id)
                    }
                  }}
                >
                  <rect width={NW} height={NH} rx={9} />
                  <rect className="sl-kindbar" x={0} y={0} width={4} height={NH} rx={2} />
                  <foreignObject x={11} y={7} width={NW - 20} height={NH - 12}>
                    <p className="sl-node-l">{p.n.label}</p>
                  </foreignObject>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      <ul className="sl-key no-print">
        <li><i className="k-stage" />Stage</li>
        <li><i className="k-decision" />Decision</li>
        <li><i className="k-evidence" />Evidence</li>
        <li><i className="k-control" />Control</li>
        <li><i className="k-escalation" />Escalation</li>
        <li><i className="k-outcome" />Outcome</li>
        <li className="sep"><b className="e-handoff" />Hand-off between lanes</li>
        <li><b className="e-escalate" />Escalation route</li>
      </ul>
    </div>
  )
}
