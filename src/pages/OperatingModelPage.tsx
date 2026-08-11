import { OPERATING_MODEL } from '../data/operatingModel'
import { OperatingModel } from '../components/operating-model/OperatingModel'
import { SectionHeader } from '../components/common/SectionHeader'
import { FIRST_LINE_NOTE } from '../data/company'

export function OperatingModelPage() {
  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="03 · Operating model"
        title={OPERATING_MODEL.title}
        lede={OPERATING_MODEL.intro}
      />
      <OperatingModel />
      <p className="disclaimer soft">{FIRST_LINE_NOTE}</p>
    </div>
  )
}
