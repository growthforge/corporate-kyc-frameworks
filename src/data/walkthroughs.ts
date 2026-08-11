export type Stage = 'KNOWN' | 'QUESTION' | 'EVIDENCE' | 'JUDGEMENT' | 'DECISION'

export interface WalkStep {
  stage: Stage
  heading: string
  body: string
}

export interface Walkthrough {
  id: string
  tab: string
  title: string
  corePoint: string
  steps: WalkStep[]
}

export const WALKTHROUGHS: Walkthrough[] = [
  {
    "id": "brand-vs-entity",
    "tab": "Brand vs contracting entity",
    "title": "Illustrative walk-through — a recognised brand, an unfamiliar contracting entity",
    "corePoint": "A famous fascia is context about the sector; the counterparty is whichever legal entity signs the lease.",
    "steps": [
      {
        "stage": "KNOWN",
        "heading": "What the file already establishes",
        "body": "A well-known international brand is proposed for a prime unit. The draft lease names a company nobody recognises, incorporated in a jurisdiction with no obvious link to the brand. In outlet retail that combination is common rather than unusual."
      },
      {
        "stage": "QUESTION",
        "heading": "Which legal entity is contracting?",
        "body": "Brand recognition answers a commercial question, not a due diligence one. The first question is whether the named company is the brand owner, a franchisee, a master franchisee, a licensee, a distributor, or an operator with no relationship to the trademark owner at all. Each carries a different pattern of control and money flow."
      },
      {
        "stage": "EVIDENCE",
        "heading": "What is gathered, and from where",
        "body": "Legal name, registration number, jurisdiction, status and incorporation date, taken from the register rather than the trading name. Ownership is traced to natural persons, with the material layers corroborated independently of the counterparty. Alongside that sit the operating or franchise relationship, the trading history, and who actually funds rent, deposit and fit-out."
      },
      {
        "stage": "JUDGEMENT",
        "heading": "Weighing both sides",
        "body": "Franchise, licence and distribution structures are the industry norm, and a locally owned operator with a short history can still be the right counterparty. The narrower concern is evidential: if the brand owner's own vetting of the operator cannot be evidenced, the file rests on an assertion. If the money arrives from a party other than the operator, the diligence has been performed on the wrong entity."
      },
      {
        "stage": "DECISION",
        "heading": "Where it lands",
        "body": "Where the relationship, ownership and funding are evidenced, the case proceeds through the normal route. Where control of the operator cannot be established, the brand name does not close that gap and approval is not recommended. What is escalated is the unresolved control question, not the unfamiliarity of the structure."
      }
    ]
  },
  {
    "id": "layered-ownership",
    "tab": "Layered ownership",
    "title": "Illustrative walk-through — layered ownership on a corporate counterparty",
    "corePoint": "Layering is how real estate finances and ring-fences assets; what matters is whether a specific link has no explanation beyond opacity.",
    "steps": [
      {
        "stage": "KNOWN",
        "heading": "The structure on the page",
        "body": "A corporate counterparty sits beneath a fund or holding company, with a separate vehicle at asset level and jurisdictions such as Luxembourg, Jersey or the Netherlands in the chain. Four or five entities between the contracting party and a natural person is ordinary in European real estate."
      },
      {
        "stage": "QUESTION",
        "heading": "Which layer is actually unresolved?",
        "body": "Counting entities is not analysis. The question is which single link fails to identify a natural person who owns or controls: a nominee holding on behalf of undisclosed clients, an intermediate corporate the file simply stops at, or a guarantor whose own ownership is unstated."
      },
      {
        "stage": "EVIDENCE",
        "heading": "Closing the named link",
        "body": "Registry, constitutional and filed evidence for the material layers, rather than the chart supplied by the counterparty. Where a register is not accessible, a documented fallback applies — filed accounts, corporate certificates, notarial documents — and the reason for using it is recorded. Shareholding above the 25% beneficial-ownership indicator is only half the work, because shareholder agreements and board rights can place control away from the shares."
      },
      {
        "stage": "JUDGEMENT",
        "heading": "Complexity versus opacity",
        "body": "Structural depth with a commercial rationale — ring-fencing, financing, holding assets separately across markets — is not itself a finding. Unexplained opacity is. Two moderate factors, such as a nominee layer alongside a guarantor of unknown ownership, can combine into a higher-risk counterparty where neither alone would."
      },
      {
        "stage": "DECISION",
        "heading": "Where it lands",
        "body": "A defensible output names closable items rather than declining a structure: the beneficial owners behind the nominee, the controllers of the guarantor, confirmation of any control rights beyond shareholding. Approval is withheld because control is not yet established, not because the chart has many boxes. Commercial urgency changes the order of work, not the standard applied."
      }
    ]
  },
  {
    "id": "screening-alert",
    "tab": "Screening alert",
    "title": "Illustrative walk-through — a screening alert on a corporate counterparty",
    "corePoint": "A screening alert is a name, not a person; identification, the applicable regime and the ownership and control test all come before any outcome.",
    "steps": [
      {
        "stage": "KNOWN",
        "heading": "What an alert actually is",
        "body": "Screening returns name similarity against list and media data. One review can produce several kinds of result against the same name — a sanctions entry, a politically exposed person entry, adverse media. They are three different categories with three different consequences."
      },
      {
        "stage": "QUESTION",
        "heading": "Which obligation is engaged?",
        "body": "Sanctions is a prohibition, so it is taken first and can require stopping before it requires analysing. PEP status is a risk factor that drives enhanced measures and approval at a higher level, not refusal. Adverse media is intelligence to be tested, not proof of anything."
      },
      {
        "stage": "EVIDENCE",
        "heading": "Identifiers, regime, and the chain",
        "body": "Comparison runs on identifiers — full name and aliases, date and place of birth, nationality, passport or registration numbers — never on name form alone, since transliteration generates most of the noise across multi-language markets. For an entity, the sanctions test is broadly ownership above 50%, direct or indirect and aggregated along the chain, plus a separate control limb. The 25% AML beneficial-ownership indicator answers a different question and is not a substitute."
      },
      {
        "stage": "JUDGEMENT",
        "heading": "What can be discounted, and what cannot",
        "body": "A match is discounted only where several material identifiers demonstrably do not align, and the record states which identifiers, on which list and which version. Where identifiers still line up, or the position cannot be resolved on the data available, the alert remains unresolved. In property the exposure can be live rather than future, because occupation of a unit is an economic resource."
      },
      {
        "stage": "DECISION",
        "heading": "Where it lands",
        "body": "A documented discount is an analyst output. A credible or unresolved match is escalated immediately, with records preserved and nothing disclosed to the counterparty. Freezing, licensing and reporting decisions sit above the analyst, and the same facts may separately raise a money laundering suspicion with its own internal reporting route."
      }
    ]
  }
]
