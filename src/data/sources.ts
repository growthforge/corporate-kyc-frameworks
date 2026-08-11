export interface SourceEntry {
  title: string
  supports: string
  checked: string
  url?: string
}

/**
 * Public provenance only. Non-public material and local files are deliberately
 * not linked or published here.
 */
export const SOURCES: SourceEntry[] = [
  {
    title: 'McArthurGlen — Who we are',
    supports:
      'Founded 1993; 21 destinations across 8 countries; more than 600,000 sqm; around 90 million annual visitors; owner, developer and manager of designer outlets.',
    checked: '11 August 2026',
    url: 'https://www.mcarthurglen.com/en/who-we-are/',
  },
  {
    title: 'McArthurGlen — Our destinations',
    supports: 'Current destination list used to avoid stale or retired centre references.',
    checked: '11 August 2026',
    url: 'https://www.mcarthurglen.com/en/outlets/',
  },
  {
    title: 'Public KYC Analyst posting',
    supports:
      'Published role responsibilities used throughout: operational KYC, EDD, screening investigation, onboarding, review and approval of business-unit KYC, QC, QA, regional consistency, projects, policy and reporting. Also the description of this role\u2019s operational checks as first-line defence work.',
    checked: '11 August 2026',
  },
  {
    title: 'Money Laundering Regulations 2017, regulation 13(4)',
    supports:
      'Definition of letting agency work as things done in response to instructions received from a prospective landlord or tenant.',
    checked: '11 August 2026',
    url: 'https://www.legislation.gov.uk/uksi/2017/692/regulation/13',
  },
  {
    title: 'HMRC AMLG2300 — letting agency business guidance',
    supports:
      'Current guidance that qualifying commercial landlords renting property by way of business can be letting agency businesses, distinguished from private landlords holding property in their own names. Qualifying term of at least one month and monthly rent of \u00a310,000 or more.',
    checked: '11 August 2026',
    url: 'https://www.gov.uk/hmrc-internal-manuals/anti-money-laundering-guidance-for-supervised-businesses/amlg2300',
  },
  {
    title: 'Companies House — McArthurGlen UK Limited (02810264)',
    supports:
      'Corporate registration context used only to illustrate why entity-level analysis matters. No conclusion is drawn about any entity\u2019s regulatory status.',
    checked: '11 August 2026',
    url: 'https://find-and-update.company-information.service.gov.uk/company/02810264',
  },
]

export const SOURCE_NOTE =
  'Company facts are taken from current public McArthurGlen material. Regulatory statements are framework-level and are not applied to any specific McArthurGlen entity. Nothing here reflects internal procedures, systems or thresholds.'
