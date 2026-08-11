import { useState } from 'react'
import { SCENARIOS } from '../data/scenarios'
import { ScenarioCard } from '../components/scenarios/ScenarioCard'
import { ScenarioExplorer } from '../components/scenarios/ScenarioExplorer'
import { DetailDrawer } from '../components/common/DetailDrawer'
import { SectionHeader } from '../components/common/SectionHeader'

export function ScenarioLabPage() {
  const [open, setOpen] = useState<string | null>(null)
  const s = SCENARIOS.find((x) => x.id === open) ?? null

  return (
    <div className="wrap wide">
      <SectionHeader
        eyebrow="06 · Scenario lab"
        title="Proportionate decisions, not reflexes"
        lede="Each scenario separates what is known from what is missing, and reaches a specific decision form. Not every complex structure is high risk, and not every concern escalates."
      />

      <div className="grid g3 sc-grid">
        {SCENARIOS.map((x) => (
          <ScenarioCard key={x.id} s={x} onOpen={() => setOpen(x.id)} />
        ))}
      </div>

      <DetailDrawer
        open={!!s}
        onClose={() => setOpen(null)}
        eyebrow="Illustrative scenario"
        title={s?.title}
        wide
      >
        {s ? <ScenarioExplorer s={s} /> : null}
      </DetailDrawer>
    </div>
  )
}
