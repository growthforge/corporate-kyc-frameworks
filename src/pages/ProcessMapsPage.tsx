import { useEffect, useState } from 'react'
import { PROCESS_MAPS } from '../data/processMaps'
import { SwimlaneMap } from '../components/maps/SwimlaneMap'
import { ProcessDetail } from '../components/maps/ProcessDetail'
import { DetailDrawer } from '../components/common/DetailDrawer'
import { SectionHeader } from '../components/common/SectionHeader'

export function ProcessMapsPage({ focus }: { focus?: string }) {
  const [mapId, setMapId] = useState(focus ?? PROCESS_MAPS[0].id)
  const [node, setNode] = useState<string | null>(null)

  useEffect(() => {
    if (focus && PROCESS_MAPS.some((m) => m.id === focus)) setMapId(focus)
  }, [focus])

  const map = PROCESS_MAPS.find((m) => m.id === mapId) ?? PROCESS_MAPS[0]
  const active = map.nodes.find((n) => n.id === node) ?? null

  return (
    <div className="wrap full">
      <SectionHeader eyebrow="04 · Process maps" title={map.title} lede={map.subtitle} />

      <div className="pm-tabs" role="tablist" aria-label="Process maps">
        {PROCESS_MAPS.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={m.id === mapId}
            className={`pm-tab${m.id === mapId ? ' on' : ''}`}
            onClick={() => { setMapId(m.id); setNode(null) }}
          >
            {m.tab}
          </button>
        ))}
      </div>

      <p className="pm-principle">{map.principle}</p>

      <SwimlaneMap map={map} activeId={node} onSelect={setNode} />

      <p className="hint">
        Lanes show who holds each step. Burgundy connectors are hand-offs between lanes. Select any
        step for what it resolves and where evidence usually falls short.
      </p>

      <DetailDrawer
        open={!!active}
        onClose={() => setNode(null)}
        eyebrow={active ? map.lanes[active.lane] : map.title}
        title={active?.label}
      >
        {active ? <ProcessDetail node={active} /> : null}
      </DetailDrawer>
    </div>
  )
}
