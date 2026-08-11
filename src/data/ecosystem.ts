export interface EcosystemGroup {
  id: string
  label: string
  short: string
  /** the forms this counterparty actually takes — shown on the node */
  forms: string[]
  /** the single question this group forces */
  ask: string
  what: string
  points: string[]
  questions: string[]
  risk: string
}

export interface Ecosystem {
  intro: string
  centre: { label: string; sub: string }
  groups: EcosystemGroup[]
  rail: string[]
}

export const ECOSYSTEM: Ecosystem = {
  "intro": "A designer-outlet destination presents itself to the shopper as a collection of brands; to a KYC analyst it is a set of legal relationships. The name above the shopfront is not necessarily the entity that signs the lease, owns the asset, guarantees the rent or sends the payment — so the first analytical move is always to separate the brand from the counterparty.",
  "centre": {
    "label": "The outlet platform",
    "sub": "Owner, developer and manager of designer outlets · founded 1993 · 21 destinations in 8 countries"
  },
  "groups": [
    {
      "id": "business-units",
      "forms": ["Leasing teams", "Deal timing", "Change events"],
      "ask": "Where does the file hand over?",
      "label": "Regional business units",
      "short": "Leasing teams who originate the relationship",
      "what": "The destinations and their leasing teams originate almost every counterparty relationship. They agree the commercial terms, hold the day-to-day contact and are usually the first to know when something about a counterparty changes.",
      "points": [
        "The relationship starts at heads of terms, so due diligence has to conclude before legal commitment rather than after fit-out — a check that happens after the agreement for lease is not really a control.",
        "The role responsibilities translated into practice: a central team completes due diligence and also reviews, approves and quality-checks work completed by relevant business units.",
        "Where a letting relationship may engage the regulations, the sequence is fixed: entity, then activity, then relationship, then the qualifying term and rent. That test is a term of at least one month and rent of £10,000 or more a month, in sterling from 30 June 2026. The organisation's own legal and policy analysis comes after that, not before it.",
        "Consistency across several countries is easier to defend from one written standard set at the strictest market, with a dated country annex for local differences, than from an averaged standard.",
        "Leasing, property management and finance each see different change events. A trigger list only works if there is a route from the people who see the change to the people who hold the file."
      ],
      "questions": [
        "Which business unit owns the counterparty record, and where does approval authority stop?",
        "Does the assessment conclude before the agreement for lease is signed?",
        "How does a change noticed on the ground reach the file?"
      ],
      "risk": "Work originated locally and assessed centrally is only ever as good as the handover between the two."
    },
    {
      "id": "brand-partners",
      "forms": ["Subsidiary", "Franchisee", "Licensee", "Distributor", "Operator"],
      "ask": "Which entity signs?",
      "label": "Brand partners & tenants",
      "short": "The entity on the lease, not the fascia",
      "what": "The occupier of the unit. The brand on the shopfront may be operating through its own subsidiary, a franchisee, a licensee, a distributor or a third-party retail operator — and only one of those signs the lease.",
      "points": [
        "Establish the legal name, registration number and jurisdiction of the contracting entity; the trading name is not an identifier.",
        "Franchisees, licensees, distributors and concession operators are separate businesses with their own owners. Brand recognition is not a control.",
        "Short-term concessions and pop-ups are onboarded under time pressure. Proportionate diligence is legitimate; identity and sanctions screening are the irreducible minimum.",
        "Cash-intensive and high-value-goods retail carries elevated inherent risk, and under emerging European rules some such retailers are becoming obliged entities themselves.",
        "Funding matters as much as identity: who actually pays the rent and deposit, and where the tenant's fit-out capital comes from."
      ],
      "questions": [
        "Which legal entity signs the lease, and what is its relationship to the brand?",
        "Is the payer the same party as the tenant?",
        "Does the trading history support a commitment of this size?"
      ],
      "risk": "This is the group where the visible brand and the legal counterparty diverge most often, and where commercial urgency is most likely to compress the checks."
    },
    {
      "id": "owners-guarantors",
      "forms": ["Shareholders", "Beneficial owners", "Parent guarantor", "Nominee / trust"],
      "ask": "Who controls it?",
      "label": "Owners & guarantors",
      "short": "Controllers behind the contracting entity",
      "what": "Behind the occupier sit its shareholders, its ultimate beneficial owners and, in outlet leasing to international brands, frequently an overseas parent guaranteeing the obligations. Each is a counterparty in its own right.",
      "points": [
        "Trace the chain layer by layer from source records rather than from a structure chart the counterparty supplies.",
        "The beneficial-ownership indicator for anti-money-laundering purposes is more than 25% of shares or voting rights, plus control by other means. Sanctions ownership is broadly more than 50%, with a separate control test — the two are not interchangeable.",
        "Guarantors are treated as customers for due diligence in their own right, and are the most commonly missed party in the whole process.",
        "A register entry is a starting point, not an answer: the named person on a trust-held interest can change without the economic ownership behind it changing at all.",
        "Ownership is not control, and complexity is not suspicion. Where a register is not accessible, record what was relied on instead and why."
      ],
      "questions": [
        "Who ultimately owns the entity, and who actually controls it?",
        "Is there a guarantor, and has it been diligenced as a customer?",
        "What evidences the chain — filed records, or the counterparty's own summary?"
      ],
      "risk": "Control and sanctions exposure usually turn out to sit somewhere in the chain rather than in the entity whose name is on the lease."
    },
    {
      "id": "suppliers",
      "forms": ["Contractors", "Fit-out", "Consultants", "Agents"],
      "ask": "What is the fee actually for?",
      "label": "Suppliers & service providers",
      "short": "Development and operating supply chain",
      "what": "Construction and fit-out contractors and their subcontractors, planning and permitting consultants, local agents and intermediaries, and the service and marketing vendors that keep the destinations running.",
      "points": [
        "The dominant exposure here is bribery and corruption rather than money laundering, because development work runs close to planning consents, permits and land assembly.",
        "Associated-person liability under the Bribery Act reaches down the chain to agents, contractors and subcontractors, not just to direct suppliers.",
        "An intermediary with a vague scope of work and a success-linked fee near a permitting decision is the classic pattern to test.",
        "Tier the population by activity and jurisdiction rather than by spend, contract for the standard, and re-check on change rather than only at onboarding.",
        "Payment routed to an entity other than the contracted party is a stop-and-reconcile event, whatever the commercial explanation offered."
      ],
      "questions": [
        "What does this intermediary actually do for the fee?",
        "Are there undisclosed connections to public officials?",
        "Has the scope changed materially since onboarding?"
      ],
      "risk": "It is the one population where the governing statute is usually anti-bribery law rather than the money-laundering regulations, so an AML-shaped check would look at the wrong things."
    },
    {
      "id": "capital",
      "forms": ["JV partners", "Funds & GPs", "Buyers / sellers", "Lenders"],
      "ask": "Whose capital sits above it?",
      "label": "Capital partners & lenders",
      "short": "JV partners, funds, buyers and lenders",
      "what": "Institutional co-investors, fund vehicles and their managers, incoming and outgoing owners of whole destinations, and financing banks. In this sector the ownership above an asset can change while the management relationship continues.",
      "points": [
        "Institutional real estate structures are layered by design — limited partnerships, general partners, holding companies, nominees and consortium vehicles — and that layering is standard financing and ring-fencing practice, not evidence of concealment.",
        "Sanctions exposure can sit at investor level and never appear on the face of the transaction, so screening has to reach beyond the immediate counterparty.",
        "A change of owner above an asset is an onboarding event even when nothing changes on the ground and the same operator continues.",
        "Diligence is reciprocal. Partners, lenders and auditors assess the platform and its own ownership, so the group's own structure has to be evidenced to the standard it asks of others.",
        "A listed or overseas-regulated co-investor imports its own sanctions and anti-corruption control expectations into the relationship."
      ],
      "questions": [
        "Who is the general partner, and who sits in the investor base behind it?",
        "Does the vehicle's structure fit its stated mandate and domicile?",
        "What triggers a fresh assessment when ownership above the asset changes?"
      ],
      "risk": "The structures are legitimately complex, so the analytical work is distinguishing normal institutional layering from layering with no commercial rationale."
    }
  ],
  "rail": [
    "WHICH LEGAL ENTITY?",
    "WHO OWNS / CONTROLS IT?",
    "WHO ELSE MATTERS?",
    "WHAT EVIDENCE IS MISSING?",
    "WHAT TRIGGERS REVIEW?"
  ]
}
