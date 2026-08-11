export interface Term {
  term: string
  abbr: string
  plain: string
  why: string
  group: string
}

export const JARGON: Term[] = [
  {
    "term": "UBO",
    "abbr": "Ultimate Beneficial Owner",
    "plain": "The natural person who ultimately owns or controls a counterparty, rather than the company named on the contract. Commonly identified where a person holds more than 25% of shares or voting rights, or exercises control by other means.",
    "why": "Almost every counterparty in a designer-outlet portfolio is a corporate entity — a brand operating company, a franchise partner, a concession operator — and many sit inside layered structures across several jurisdictions. Identifying the ultimate beneficial owner is what turns a company name into a person who can be screened and assessed. Where nobody meets the test, the senior managing official is recorded as a documented fallback, not as a finding.",
    "group": "Entity & ownership"
  },
  {
    "term": "Beneficial ownership",
    "abbr": "",
    "plain": "The interests showing who ultimately benefits from, or stands behind, a legal entity, as distinct from its registered legal ownership.",
    "why": "Legal title in real estate frequently sits in a vehicle that exists only to hold one asset or one contract, so the registered owner rarely answers the question. The analysis follows the chain upward until natural persons are identified or the chain is documented as exhausted. Thresholds differ by purpose: the 25% indicator used for AML beneficial ownership is not the same test as sanctions ownership.",
    "group": "Entity & ownership"
  },
  {
    "term": "Control",
    "abbr": "",
    "plain": "The ability to direct an entity's affairs — through voting rights, board appointment, contractual rights or decisive influence — whether or not it comes with a large shareholding.",
    "why": "Ownership and control are separate questions, and a percentage alone settles neither. A minority holder with the right to appoint directors, or a party controlling through a shareholders' agreement, may be the one who actually decides. In sanctions analysis control is a distinct limb sitting alongside the ownership limb, and it is deliberately wider.",
    "group": "Entity & ownership"
  },
  {
    "term": "PSC register",
    "abbr": "People with Significant Control",
    "plain": "The Companies House register of the people who ultimately own or control a UK company — broadly more than 25% of shares or voting rights, or significant influence or control.",
    "why": "A first source for any UK corporate counterparty, freely searchable, and a useful cross-check against what the counterparty has told you. It is self-declared and unverified, so it is a starting point rather than evidence. An entry naming an overseas parent moves the question up a level rather than answering it.",
    "group": "Entity & ownership"
  },
  {
    "term": "SPV",
    "abbr": "Special Purpose Vehicle",
    "plain": "A company incorporated to hold a single asset, project or contract, so that its risks and financing stay ring-fenced from the rest of a group.",
    "why": "Standard financing practice in real estate rather than a sign of evasion, but it adds layers and it removes the usual comfort signals. A counterparty may be a recently incorporated vehicle with no trading history and no filed accounts, which pushes the work onto the parent, the sponsor and the persons who control them.",
    "group": "Entity & ownership"
  },
  {
    "term": "CDD",
    "abbr": "Customer Due Diligence",
    "plain": "Identifying the counterparty and verifying that identity, identifying its beneficial owners, understanding the purpose and intended nature of the relationship, and keeping that understanding current.",
    "why": "This is the baseline applied to corporate counterparties within the scope of a policy. In a leasing context it settles which legal entity is actually contracting, who stands behind it, and whether the proposed use of the unit is consistent with what that business is understood to do. The counterparty population is varied — brand operating companies, franchisees, concession and food-and-beverage operators, short-term occupiers, contractors — and the same baseline has to work across all of them.",
    "group": "Diligence"
  },
  {
    "term": "EDD",
    "abbr": "Enhanced Due Diligence",
    "plain": "Additional measures applied where risk is higher. Enhanced diligence answers the specific question the higher risk raises; it is not the same checks repeated with more documents.",
    "why": "Higher risk usually has a shape: opaque ownership, an unexplained source of capital, a higher-risk jurisdiction, or a politically exposed connection. Each points to a different measure — further up the ownership chain, source of wealth, independent verification of a document rather than acceptance of a copy. A well-built file shows the link between the risk identified and the measure chosen, so a reviewer can see why that step and not another.",
    "group": "Diligence"
  },
  {
    "term": "Source of funds",
    "abbr": "",
    "plain": "Where the specific money in this relationship or transaction came from — the deposit, the rent, the fit-out capital.",
    "why": "Funds arriving from a party other than the counterparty is a recognised prompt for enquiry in the letting sector, as is payment in a currency or from a jurisdiction with no obvious connection to the business. A bank statement evidences an account, not an origin. The question is which activity generated the money and whether that is consistent with the counterparty's known trading.",
    "group": "Diligence"
  },
  {
    "term": "Source of wealth",
    "abbr": "",
    "plain": "How the overall wealth of a counterparty, or of the individual behind it, was built up over time.",
    "why": "Source of funds and source of wealth pass and fail independently, which is why they are asked separately. The wealth question becomes the material one where a small or newly incorporated entity takes a substantial unit, or where the individual behind it appears considerably wealthier than the business explains. It is document-heavy, so it is normally reserved for cases where a specific risk justifies it.",
    "group": "Diligence"
  },
  {
    "term": "Adverse media",
    "abbr": "",
    "plain": "Negative information about a counterparty or its owners drawn from news reporting, litigation records or regulatory publications.",
    "why": "A hit is information, not proof, and it is assessed on the credibility of the source, recency, seriousness, relevance to financial crime and how far the matter actually went. Confirming that the article concerns the same subject comes first, since name coincidence accounts for most discounted hits. A ten-year-old civil dispute and a live fraud investigation are not the same input, and the reasoning is recorded either way.",
    "group": "Diligence"
  },
  {
    "term": "Risk-based approach",
    "abbr": "",
    "plain": "Directing effort to where the risk actually is, instead of applying an identical level of diligence to every counterparty.",
    "why": "It is the organising principle behind AML law and policy, and it cuts both ways: it also justifies doing less on demonstrably lower-risk cases. What makes it defensible is the written assessment. Without documentation, a risk-based approach is indistinguishable from an inconsistent one, and that distinction is what a supervisor or auditor tests.",
    "group": "Diligence"
  },
  {
    "term": "Sanctions",
    "abbr": "",
    "plain": "Legal prohibitions on dealing with the funds or economic resources of a designated person, or making funds or economic resources available to them, directly or indirectly.",
    "why": "This is the obligation with no threshold and no risk appetite to set, and it applies to businesses generally rather than only to supervised firms. In property it is not only about payments: a retail unit is an economic resource, so granting occupation to a designated person, or to an entity they own or control, can be the breach in itself before any rent moves. Ownership for sanctions purposes is broadly more than 50%, aggregated through the chain, plus a separate and wider control test — not the 25% indicator used for AML beneficial ownership.",
    "group": "Screening"
  },
  {
    "term": "Screening",
    "abbr": "",
    "plain": "Checking a name and its connected parties against sanctions lists, politically exposed person data and adverse media sources, both at onboarding and on an ongoing basis.",
    "why": "Effective screening reaches past the contracting entity to its owners and controllers, its directors, and any guarantor or connected party. Lists change, so a clear result at onboarding does not stay clear, which is why ongoing screening exists. Name screening alone also does not catch sectoral measures, which restrict activities or industries without naming every affected party.",
    "group": "Screening"
  },
  {
    "term": "PEP",
    "abbr": "Politically Exposed Person",
    "plain": "A person entrusted with a prominent public function, together with their family members and known close associates.",
    "why": "A risk factor, never an allegation. It triggers enhanced measures and senior approval rather than refusal, and treating it as an automatic decline is a misreading of the requirement. It is a live category in property because development, land transactions, planning and permitting bring an organisation into contact with public officials across multiple jurisdictions.",
    "group": "Screening"
  },
  {
    "term": "False positive",
    "abbr": "",
    "plain": "A screening alert that, on review, does not concern the subject being checked — most often a name coincidence.",
    "why": "Alert volume is a poor measure of risk. What matters is whether each alert was discounted for a recorded reason, on evidence such as date of birth, jurisdiction or corporate identifiers. Well-known brand names generate a high share of unrelated matches, so tuning to reduce noise is legitimate only where it is documented and demonstrated not to suppress genuine matches.",
    "group": "Screening"
  },
  {
    "term": "Assignment",
    "abbr": "",
    "plain": "The transfer of an existing lease from the current tenant to a new one, who takes on the tenant's obligations for the remainder of the term.",
    "why": "The counterparty changes while the contract stays the same, so diligence completed on the outgoing tenant says nothing about the incoming one. An assignment is properly treated as an onboarding event in its own right, including any replacement guarantor. Sub-letting raises the neighbouring question: another party occupies the space without ever becoming the tenant on the lease.",
    "group": "Lifecycle"
  },
  {
    "term": "Change of control",
    "abbr": "",
    "plain": "A change in who owns or controls the tenant entity, with no change to the lease or to the name on it.",
    "why": "The most easily missed lifecycle event, precisely because nothing in the property record moves. The entity assessed at onboarding may now be owned by different people, in a different jurisdiction, with a different risk profile and different screening results. It is the clearest argument for review being driven by events as well as by the calendar.",
    "group": "Lifecycle"
  },
  {
    "term": "Event-driven review",
    "abbr": "",
    "plain": "A re-examination of a counterparty prompted by something that changes what is known about it, rather than by a scheduled review date.",
    "why": "Retail lease terms can run for years, so a purely periodic cycle can leave a file badly out of date. Typical triggers in a leasing portfolio include assignment, sub-letting, change of control, a new or substituted guarantor, a sanctions designation, credible adverse media, or payment from an unexpected source. A periodic review catches the passage of time; an event-driven review catches reality changing.",
    "group": "Lifecycle"
  },
  {
    "term": "QC",
    "abbr": "Quality Control",
    "plain": "Checking a case as or before it completes, to confirm it meets the required standard — right entity, identity verified, ownership evidenced, screening performed and resolved, rationale recorded.",
    "why": "Where business units complete diligence and a central team reviews and approves it, quality control is the point at which an error is caught and corrected before it enters the record. It is case-level and corrective, and its value depends on the reviewer applying the same standard every time rather than a personal one.",
    "group": "Quality"
  },
  {
    "term": "QA",
    "abbr": "Quality Assurance",
    "plain": "Sampling completed work after the fact to measure whether the process is producing files of the required standard and to identify recurring themes.",
    "why": "Quality assurance asks whether the file was completed correctly. Compliance monitoring asks a different question — whether the control itself meets the requirement and works in practice. Both are needed, because a file can pass quality assurance while the underlying control fails the obligation. Findings only improve anything when the root cause is identified and the fix is retested; recurring findings usually mean the procedure was unworkable, not that an analyst was careless.",
    "group": "Quality"
  },
  {
    "term": "Audit trail",
    "abbr": "",
    "plain": "The record that lets another reviewer reconstruct what was known, what was decided, on what evidence and by whom, without having to ask the original analyst.",
    "why": "In practice this is the real output of the work. The decision matters less than the defensible record of it, because supervisors, auditors, lenders and investors test the file rather than anyone's recollection. The working standard is whether a second reviewer, months later, would reach the same conclusion from the file alone.",
    "group": "Quality"
  },
  {
    "term": "Turnover rent",
    "abbr": "",
    "plain": "A sector concept in retail leasing: rent, or part of it, calculated by reference to the tenant's sales, often sitting alongside a base rent. Where it is used, the percentage, any threshold, the reporting frequency and the audit rights are all set by the individual lease.",
    "why": "Where rent depends on declared sales, the landlord relies on figures supplied by the tenant, which makes it a data-integrity question as well as a credit one. Sales movements that do not fit the trading picture are a prompt to ask, not evidence of wrongdoing. It also matters to the regulatory perimeter analysis: current HMRC guidance indicates that base rent and turnover rent may both be considered when assessing whether a letting meets the monthly rent threshold. No formula, percentage or threshold should be attributed to any particular landlord without sight of the lease.",
    "group": "Commercial"
  },
  {
    "term": "Guarantor",
    "abbr": "",
    "plain": "A party that undertakes to meet the tenant's obligations if the tenant fails to do so — commonly a parent company, or an individual behind a smaller business.",
    "why": "A guarantor is a counterparty in its own right and is often where the real financial substance sits, particularly where the tenant itself is a thinly capitalised or newly incorporated vehicle. Identification, ownership analysis and screening apply to it on the same basis as to the tenant. A guarantor added, released or substituted part-way through a term changes who actually stands behind the relationship, which makes it a review trigger.",
    "group": "Commercial"
  },
  {
    "term": "Covenant strength",
    "abbr": "",
    "plain": "Property market shorthand for how financially reliable a tenant is — whether the entity can be expected to meet the rent and other obligations for the full term.",
    "why": "It is a credit judgement rather than a financial crime one, but both disciplines work from the same facts about the entity and its group, and they are usually formed by different teams at the same moment. A tenant assessed as commercially weak yet presenting substantial unexplained resources raises a question neither assessment answers alone. Keeping the two distinct, while letting each inform the other, is what makes both useful.",
    "group": "Commercial"
  }
]
