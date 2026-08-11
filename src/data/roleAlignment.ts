export interface AlignmentRow {
  area: string
  evidence: string
  where: string
  route: string
}

export const ALIGNMENT: AlignmentRow[] = [
  {
    area: 'End-to-end KYC',
    evidence: 'Corporate onboarding lifecycle, from relationship through to a reviewable decision.',
    where: 'Corporate onboarding map',
    route: '#/process-maps',
  },
  {
    area: 'Complex corporate structures',
    evidence: 'Ownership and control traced separately, with the unresolved point named rather than smoothed over.',
    where: 'Ownership & control map',
    route: '#/process-maps',
  },
  {
    area: 'Enhanced due diligence',
    evidence: 'Risk-triggered enhanced review that answers a specific question rather than adding volume.',
    where: 'Operating model, Layer A',
    route: '#/operating-model',
  },
  {
    area: 'Screening investigation',
    evidence: 'Identifier analysis, regime relevance and ownership/control assessment before an outcome.',
    where: 'Screening investigation map',
    route: '#/process-maps',
  },
  {
    area: 'Review and approval',
    evidence: 'Reviewer view of evidence sufficiency and rationale quality, distinct from redoing the file.',
    where: 'Operating model, Layer B',
    route: '#/operating-model',
  },
  {
    area: 'Regional consistency',
    evidence: 'A common decision standard held constant while acceptable local evidence varies.',
    where: 'Operating model, Layer C',
    route: '#/operating-model',
  },
  {
    area: 'Projects and procedures',
    evidence: 'Framework and procedure structure expressed as a repeatable operating model.',
    where: 'Operating model, Layer D',
    route: '#/operating-model',
  },
  {
    area: 'Reporting and MI',
    evidence: 'Decision quality, evidence gaps and recurring themes treated as the reportable signal.',
    where: 'Operating model, Layer D',
    route: '#/operating-model',
  },
]
