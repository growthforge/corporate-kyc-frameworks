export const COMPANY = {
  name: 'McArthurGlen',
  context: 'McArthurGlen · Designer Outlet Context',
  microLabel: 'CANDIDATE-BUILT · PUBLIC / JD-BASED VIEW',
  disclaimer:
    'This framework is based on public information and the published role. It does not represent McArthurGlen\u2019s internal procedures.',
  lede:
    'A visual framework for understanding how counterparties, ownership, evidence, decisions and review quality connect in a global corporate KYC role.',
  descriptor: 'Owner, developer and manager of designer outlets.',
  stats: [
    { v: '1993', k: 'Founded' },
    { v: '21', k: 'Destinations' },
    { v: '8', k: 'Countries' },
    { v: '600k+', k: 'sqm retail space' },
    { v: '~90m', k: 'Annual visitors' },
  ],
} as const

/** Published role areas — used by Overview and Role Alignment. */
export const ROLE_AREAS: string[] = [
  'Operational KYC and CDD',
  'Enhanced due diligence',
  'Sanctions and higher-risk screening investigation',
  'Onboarding',
  'Regular and event-driven review',
  'Review and approval of KYC completed by relevant business units',
  'Quality control',
  'Quality assurance and monitoring',
  'Regional coordination and consistency',
  'Projects',
  'Policy and procedure work',
  'Reporting and management information',
]

export const FIRST_LINE_NOTE =
  'The public posting describes this role\u2019s operational KYC checks as first-line defence work. That label is not extended here to the whole central Compliance function.'
