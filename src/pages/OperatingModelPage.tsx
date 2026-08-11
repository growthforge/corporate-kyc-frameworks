import { OPERATING_MODEL } from '../data/operatingModel'
import { OperatingModel } from '../components/operating-model/OperatingModel'
import { SectionHeader } from '../components/common/SectionHeader'

export function OperatingModelPage({ presenting }: { presenting?: boolean }) {
  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="03 · Operating model"
        title={OPERATING_MODEL.title}
        lede={OPERATING_MODEL.intro}
      />

      {presenting ? null : (
        <p className="basis">
          Built from the published role description only. The grouping is mine; McArthurGlen&rsquo;s
          own operating model, systems and approval routes are not public and are not represented here.
        </p>
      )}

      <OperatingModel presenting={presenting} />
    </div>
  )
}
