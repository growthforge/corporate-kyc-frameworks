import { AlignmentMatrix } from '../components/alignment/AlignmentMatrix'
import { SectionHeader } from '../components/common/SectionHeader'
import { COMPANY } from '../data/company'

export function RoleAlignmentPage() {
  return (
    <div className="wrap">
      <SectionHeader
        eyebrow="09 · Role alignment"
        title="Published responsibilities against this framework"
        lede="A map from the published role areas to the parts of this work product that address them."
      />
      <AlignmentMatrix />
      <p className="disclaimer">{COMPANY.disclaimer}</p>
    </div>
  )
}
