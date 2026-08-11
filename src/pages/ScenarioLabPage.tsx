import { useState } from 'react'
import { SCENARIOS, type Decision } from '../data/scenarios'
import { ScenarioCard } from '../components/scenarios/ScenarioCard'
import { ScenarioExplorer } from '../components/scenarios/ScenarioExplorer'
import { DecisionSpectrum } from '../components/scenarios/DecisionSpectrum'
import { DetailDrawer } from '../components/common/DetailDrawer'
import { SectionHeader } from '../components/common/SectionHeader'

export function ScenarioLabPage({ presenting }: { presenting?: boolean }) {
  const [open, setOpen] = useState<string | null>(null)
  const [filter, setFilter] = useState<Decision | null>(null)

  const shown = filter ? SCENARIOS.filter((s) => s.decision === filter) : SCENARIOS
  const s = SCENARIOS.find((x) => x.id === open) ?? null

  return (
    <div className="wrap wide">
      <SectionHeader
        eyebrow="06 · Scenario lab"
        title="Proportionate decisions, not reflexes"
        lede="Four decision forms, not two. Each scenario separates what is known from what is missing and names the one point that actually moves the outcome."
      />

      <DecisionSpectrum active={filter} onPick={setFilter} />

      <p className="hint" aria-live="polite">
        {filter ? `Showing ${shown.length} of ${SCENARIOS.length} — ${filter}` : `${SCENARIOS.length} illustrative scenarios. Select a decision form to filter.`}
      </p>

      <div className={`grid g3 sc-grid${presenting ? ' presenting' : ''}`}>
        {shown.map((x) => (
          <ScenarioCard key={x.id} s={x} onOpen={() => setOpen(x.id)} presenting={presenting} />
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
