import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { PROCESS_MAPS } from '../data/processMaps'
import { ProcessMap } from '../components/maps/ProcessMap'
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
    <div className="wrap wide">
      <SectionHeader
        eyebrow="04 · Process maps"
        title={map.title}
        lede={map.subtitle}
        aside={
          <button className="icon-btn" onClick={() => setNode(null)} aria-label="Reset map view">
            <RotateCcw size={15} aria-hidden="true" />
          </button>
        }
      />

      <div className="pm-tabs" role="tablist" aria-label="Process maps">
        {PROCESS_MAPS.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={m.id === mapId}
            className={`pm-tab${m.id === mapId ? ' on' : ''}`}
            onClick={() => {
              setMapId(m.id)
              setNode(null)
            }}
          >
            {m.tab}
          </button>
        ))}
      </div>

      <p className="pm-principle">{map.principle}</p>

      <ProcessMap map={map} activeId={node} onSelect={setNode} />

      <p className="hint">Select any step to see what it resolves and where evidence usually falls short.</p>

      <DetailDrawer
        open={!!active}
        onClose={() => setNode(null)}
        eyebrow={map.title}
        title={active?.label}
      >
        {active ? <ProcessDetail node={active} /> : null}
      </DetailDrawer>
    </div>
  )
}
