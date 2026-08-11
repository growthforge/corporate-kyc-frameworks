import { ArrowRight, Presentation } from 'lucide-react'
import { COMPANY, ROLE_AREAS, FIRST_LINE_NOTE } from '../data/company'
import { StatStrip } from '../components/common/StatStrip'
import { buildHash } from '../app/routes'

export function OverviewPage({ onPresenter }: { onPresenter: () => void }) {
  return (
    <div className="ov">
      <section className="ov-hero">
        <p className="micro-label inline">{COMPANY.microLabel}</p>
        <h2 className="ov-id">
          <span>CORPORATE KYC</span>
          <span>FRAMEWORKS</span>
        </h2>
        <p className="ov-ctx">{COMPANY.context}</p>
        <p className="ov-lede">{COMPANY.lede}</p>
        <div className="ov-cta">
          <a className="btn solid" href={buildHash('counterparties')}>
            Explore frameworks <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button className="btn" onClick={onPresenter}>
            <Presentation size={16} aria-hidden="true" /> Presenter mode
          </button>
        </div>
      </section>

      <section className="ov-stats">
        <p className="eyebrow">Public context</p>
        <StatStrip stats={[...COMPANY.stats]} />
        <p className="ov-desc">{COMPANY.descriptor}</p>
      </section>

      <section className="ov-two">
        <div className="card">
          <p className="eyebrow">What this is</p>
          <p className="ov-body">
            A working framework for corporate KYC in a designer-outlet environment: who the
            counterparties are, how ownership and control are established, what evidence a decision
            needs, and how review quality holds a standard across several countries.
          </p>
          <p className="ov-body">
            The diagrams are analytical. They show how the work can be structured, not how any
            particular organisation runs it internally.
          </p>
        </div>

        <div className="card">
          <p className="eyebrow">Published role areas covered</p>
          <ul className="ov-areas">
            {ROLE_AREAS.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </section>

      <p className="disclaimer">{COMPANY.disclaimer}</p>
      <p className="disclaimer soft">{FIRST_LINE_NOTE}</p>
    </div>
  )
}
