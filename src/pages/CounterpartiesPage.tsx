import { useState } from 'react'
import { ECOSYSTEM } from '../data/ecosystem'
import { EcosystemMap } from '../components/ecosystem/EcosystemMap'
import { EcosystemDetail } from '../components/ecosystem/EcosystemDetail'
import { DetailDrawer } from '../components/common/DetailDrawer'
import { SectionHeader } from '../components/common/SectionHeader'

export function CounterpartiesPage() {
  const [active, setActive] = useState<string | null>(null)
  const group = ECOSYSTEM.groups.find((g) => g.id === active) ?? null

  return (
    <div className="wrap wide">
      <SectionHeader
        eyebrow="02 · Business & counterparties"
        title="Who the counterparty actually is"
        lede={ECOSYSTEM.intro}
      />

      <EcosystemMap activeId={active} onSelect={(id) => setActive(id)} />

      <ul className="rail" aria-label="Questions applied to every relationship">
        {ECOSYSTEM.rail.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>

      <p className="hint">Select a relationship group to open its analysis.</p>

      <DetailDrawer
        open={!!group}
        onClose={() => setActive(null)}
        eyebrow="Relationship group"
        title={group?.label}
      >
        {group ? <EcosystemDetail group={group} /> : null}
      </DetailDrawer>
    </div>
  )
}
