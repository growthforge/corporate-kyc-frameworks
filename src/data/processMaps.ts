export type NodeKind =
  | 'stage' | 'decision' | 'evidence' | 'escalation' | 'outcome' | 'control'

export type EdgeKind = 'flow' | 'handoff' | 'escalate' | 'loop'

export interface LaneNode {
  id: string
  label: string
  /** horizontal position in the grid */
  col: number
  /** which swimlane the step belongs to */
  lane: number
  kind: NodeKind
  detail: string
  asks: string[]
  gap: string
}

export interface LaneEdge {
  from: string
  to: string
  kind: EdgeKind
  label: string
}

export interface LaneMap {
  id: string
  tab: string
  title: string
  subtitle: string
  principle: string
  /** lane 0..3 — who holds the work at that point */
  lanes: string[]
  nodes: LaneNode[]
  edges: LaneEdge[]
  legend: string
}

export const PROCESS_MAPS: LaneMap[] = [
  {
    "id": "onboarding",
    "tab": "Corporate onboarding",
    "title": "Corporate onboarding as a chain of custody",
    "subtitle": "Where a corporate relationship enters the organisation, who holds each step of the analysis, where evidence arrives from outside it, and the point at which a case leaves the analyst.",
    "principle": "Every step has a holder — and the risk concentrates at the points where the file changes hands.",
    "lanes": [
      "Business unit / leasing",
      "Central KYC analysis",
      "External evidence",
      "Review, approval & escalation"
    ],
    "legend": "Lanes are holders of work rather than stages in time: origination in the business, analysis held centrally, evidence arriving from outside the organisation, and the step that sits beyond the analyst.",
    "nodes": [
      {
        "id": "purpose",
        "label": "Relationship purpose",
        "col": 0,
        "lane": 0,
        "kind": "stage",
        "detail": "The first question is what commercial relationship is actually being created — a lease, a guarantee, a supply contract, a co-investment or a sale — because that sets the counterparty population and the duration of the exposure. Where letting is involved, the analysis runs in a fixed order: entity, then activity, then relationship, then the qualifying term and rent test, then internal legal and policy analysis. The business unit holds this step because only it knows what has been agreed and with whom.",
        "asks": [
          "What is being agreed, and for how long?",
          "Who else is party — guarantor, payer, agent?",
          "Is the term at least one month with monthly rent of £10,000 or more?",
          "Which internal analysis governs the perimeter question?"
        ],
        "gap": "The counterparty list is shorter than reality, because guarantors, payers and nominees are named late or not at all."
      },
      {
        "id": "entity",
        "label": "Contracting entity",
        "col": 1,
        "lane": 1,
        "kind": "decision",
        "detail": "The brand on the shopfront is frequently not the entity on the contract. What is required is the legal name, registration number, jurisdiction and current status of the party actually contracting — a local subsidiary, franchisee, licensee, distributor or third-party operator. Brand recognition is context, never a due diligence outcome.",
        "asks": [
          "What is the legal name and registration number?",
          "Is the entity active, dormant or dissolved?",
          "Brand owner, franchisee or operator?",
          "Does a trading history exist independently of the brand?"
        ],
        "gap": "The file verifies the brand and leaves the contracting entity evidenced only by the counterparty's own description."
      },
      {
        "id": "ownership",
        "label": "Ownership chain",
        "col": 2,
        "lane": 1,
        "kind": "stage",
        "detail": "Ownership is traced layer by layer, through holding companies and across jurisdictions, until it reaches natural persons. The working AML indicator is more than 25% of shares or voting rights, aggregated along the chain rather than read off a single layer. Where no person meets the test, a senior managing official may be identified — and the record should show that as a fallback, not as a finding.",
        "asks": [
          "Who holds more than 25%, directly or indirectly?",
          "Does the chain end in people or in another company?",
          "Which layers are corroborated independently?",
          "Is a senior managing official being used as a fallback?"
        ],
        "gap": "The chain stops at an intermediate corporate shareholder and the file treats that as the answer."
      },
      {
        "id": "registers",
        "label": "Company registers",
        "col": 2,
        "lane": 2,
        "kind": "evidence",
        "detail": "Registry filings, beneficial ownership registers, constitutional documents and filed accounts arrive from outside the organisation, and they are what make an ownership chart evidence rather than an assertion. Register access varies by jurisdiction: some are public and current, others are unavailable, out of date, or unverified at source. Where a register cannot be reached, the record should show what was used instead and why it was accepted.",
        "asks": [
          "Is the source a register, or a restatement of one?",
          "How current is the filing being relied on?",
          "What is available in this jurisdiction, and what is not?",
          "Is substitute evidence recorded as a substitute?"
        ],
        "gap": "The ownership chart is reproduced from the counterparty's own diagram and never corroborated against a filing."
      },
      {
        "id": "control",
        "label": "Control test",
        "col": 3,
        "lane": 1,
        "kind": "decision",
        "detail": "Ownership and control are two separate questions asked of the same structure, and the sanctions test is different again — broadly more than 50%, together with a separate test of control. Control can sit in a shareholders' agreement, board appointment rights, funding conditions, a trust or nominee arrangement, or a person who simply directs the business. A minority holder can control, and a majority holder can be entirely passive.",
        "asks": [
          "Who can appoint or remove the board?",
          "Are there agreements outside the share register?",
          "Does any holder exert influence beyond their stake?",
          "Is a nominee acting on someone else's instructions?"
        ],
        "gap": "Control is never addressed at all, because the percentages appeared to add up."
      },
      {
        "id": "request",
        "label": "Request to the business",
        "col": 3,
        "lane": 0,
        "kind": "evidence",
        "detail": "A gap is only workable when it is specific: what is missing, from which source, and which conclusion cannot be reached without it. \"Further information required\" names nothing and cannot be actioned, whereas a named document from a named source, needed to establish a named fact, can be. The request returns to the business unit because that unit holds the commercial relationship and the contact.",
        "asks": [
          "What exactly is missing?",
          "Who can provide it, and by when is it needed?",
          "Which conclusion does it unblock?",
          "Is the gap closable, or structural?"
        ],
        "gap": "Missing evidence is described as complexity rather than named as a specific, closable item."
      },
      {
        "id": "screening",
        "label": "Screening the set",
        "col": 4,
        "lane": 1,
        "kind": "stage",
        "detail": "The entity, its parents, its beneficial owners, its directors and any guarantor are screened as a connected set rather than as a single name. Sanctions, PEP and adverse media are three separate questions with three different consequences: PEP status is a risk category calling for enhanced measures, while a credible sanctions concern is not a rating exercise at all. What was screened, against which data, on what date, and what was discounted, is itself part of the record.",
        "asks": [
          "Which parties were screened, and which were not?",
          "Against which data, and which version?",
          "Were beneficial owners screened once identified?",
          "Are discounts recorded so they do not regenerate?"
        ],
        "gap": "A statement of \"no hits\" is asserted without showing the scope, the data or the date."
      },
      {
        "id": "lists",
        "label": "Screening data",
        "col": 4,
        "lane": 2,
        "kind": "evidence",
        "detail": "Designations, PEP data and media come from outside the organisation and are only as good as their currency and coverage. Designations change, transliteration and name order differ across jurisdictions, and an entity that is not itself designated can still be reached through the ownership and control tests. Matching is a comparison of identifiers, not of names.",
        "asks": [
          "Which identifiers match, and which do not?",
          "Is the data current as at the screening date?",
          "Does coverage extend to every jurisdiction in the chain?",
          "Has ownership and control been tested, not just the name?"
        ],
        "gap": "A name match is cleared or confirmed without recording which identifiers were actually compared."
      },
      {
        "id": "risk",
        "label": "Risk rating",
        "col": 5,
        "lane": 1,
        "kind": "decision",
        "detail": "Jurisdiction, sector, structure, product, channel and funding combine into a rating, with inherent factors distinguished from those already mitigated. Two moderate factors can combine into a high-risk relationship; complexity alone is not one of them, since layered structures are ordinary in real estate financing. A high rating sets the depth of the work and the review cycle — it is not a decision to decline.",
        "asks": [
          "Which factors are inherent and which are mitigated?",
          "Does the funding fit a business at this stage?",
          "Is the payer the same party as the counterparty?",
          "What does the rating actually change?"
        ],
        "gap": "A rating is asserted without the factors behind it, so it cannot be tested or reproduced."
      },
      {
        "id": "escalate",
        "label": "Escalation boundary",
        "col": 5,
        "lane": 3,
        "kind": "escalation",
        "detail": "Some findings stop being a rating exercise and leave the analyst immediately; a credible sanctions concern is the clearest example, because acting on the relationship could itself be the problem. What is escalated is the specific unresolved judgement, stated in one sentence, alongside what has been established and what has not. Records are preserved as they stand rather than tidied.",
        "asks": [
          "What exactly is the unresolved judgement?",
          "What is established, and what is only assumed?",
          "Which actions should pause while it is resolved?",
          "Is the trail preserved as it stands?"
        ],
        "gap": "The escalation describes how difficult the case is rather than the question its reader has to answer."
      },
      {
        "id": "edd",
        "label": "Enhanced measures",
        "col": 6,
        "lane": 1,
        "kind": "control",
        "detail": "Enhanced due diligence is triggered by a named risk and designed to answer that specific question — deeper ownership corroboration, source of wealth or funds, independent adverse media, or a tighter monitoring cycle. It is not the same checks with more documents attached, and the trigger belongs in writing so the measure can be tested against it. The file is then assembled so that whoever decides can do so without redoing the work.",
        "asks": [
          "What triggered enhanced measures, in writing?",
          "Which measure answers that specific risk?",
          "Is the evidence independent of the counterparty?",
          "Is the file decision-ready for its reader?"
        ],
        "gap": "Enhanced diligence is recorded as extra documents rather than as measures matched to the trigger."
      },
      {
        "id": "corrob",
        "label": "Independent sources",
        "col": 6,
        "lane": 2,
        "kind": "evidence",
        "detail": "Enhanced measures usually depend on material the counterparty does not supply: filed accounts, court and insolvency records, licensing or regulatory registers, credible media, and evidence bearing on where the funds come from. Independence of source is the whole point — two documents from the same hand are one piece of evidence. Where a source is aggregated, translated or purchased, that should be visible in the record.",
        "asks": [
          "Is this source independent of the counterparty?",
          "What does it establish that the file did not already have?",
          "Is a translation or an aggregator in the chain?",
          "Would another reader locate the same source?"
        ],
        "gap": "Independent corroboration is claimed, but every document in the file arrived from the counterparty."
      },
      {
        "id": "approve",
        "label": "Approval boundary",
        "col": 6,
        "lane": 3,
        "kind": "escalation",
        "detail": "Where policy places the conclusion above the analyst, the case leaves the analysis lane with the judgement framed rather than the file simply forwarded. The reader needs the question, the evidence relied on, the evidence that could not be obtained, and the analyst's reasoned view. Sending an unframed file transfers work rather than a decision.",
        "asks": [
          "Which judgement is being asked for?",
          "What was relied on, and what remains open?",
          "Is the analyst's view stated rather than implied?",
          "Could the reader decide without reopening the case?"
        ],
        "gap": "The file is complete, but the question it is asking of its reader is never stated."
      },
      {
        "id": "decision",
        "label": "Decision & record",
        "col": 7,
        "lane": 3,
        "kind": "outcome",
        "detail": "A conclusion takes one of four forms: proceed; proceed subject to a named condition; do not proceed yet, with the unresolved item named; or escalate a specific judgement. \"Needs more KYC\" is not one of them. The rating then sets the review cycle and the trigger events, and facts, assumptions and judgements are kept visibly separate so that a reader two years later reaches the same conclusion without asking the author anything.",
        "asks": [
          "Which of the four forms is this?",
          "What single item would change it?",
          "Which trigger events apply to this relationship?",
          "Could this be audited without its author?"
        ],
        "gap": "The analysis is thorough and never concludes, or concludes in language nobody can act on."
      },
      {
        "id": "commit",
        "label": "Before legal commitment",
        "col": 7,
        "lane": 0,
        "kind": "control",
        "detail": "The conclusion returns to the business unit that originated the relationship, and the sequencing is the control: diligence completed after the parties are legally committed is documentation rather than a control. Conditions attached to a decision belong with the relationship holder, because that is where they will be met or missed. The same route carries the trigger events that should bring the file back.",
        "asks": [
          "Is the conclusion in place before the commitment?",
          "Who owns each condition attached to it?",
          "Which events should bring the file back?",
          "Does the business know what would change the answer?"
        ],
        "gap": "The check is completed, but after the point at which its outcome could still have changed anything."
      }
    ],
    "edges": [
      {
        "from": "purpose",
        "to": "entity",
        "kind": "handoff",
        "label": "relationship passed"
      },
      {
        "from": "entity",
        "to": "ownership",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "entity",
        "to": "registers",
        "kind": "handoff",
        "label": "registry check"
      },
      {
        "from": "registers",
        "to": "control",
        "kind": "handoff",
        "label": "registry evidence"
      },
      {
        "from": "ownership",
        "to": "control",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "ownership",
        "to": "request",
        "kind": "handoff",
        "label": "chain incomplete"
      },
      {
        "from": "control",
        "to": "screening",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "control",
        "to": "lists",
        "kind": "handoff",
        "label": "screen the set"
      },
      {
        "from": "lists",
        "to": "risk",
        "kind": "handoff",
        "label": "alerts resolved"
      },
      {
        "from": "request",
        "to": "screening",
        "kind": "handoff",
        "label": "evidence returned"
      },
      {
        "from": "screening",
        "to": "escalate",
        "kind": "escalate",
        "label": "credible concern"
      },
      {
        "from": "screening",
        "to": "risk",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "risk",
        "to": "request",
        "kind": "loop",
        "label": "information requested"
      },
      {
        "from": "risk",
        "to": "edd",
        "kind": "flow",
        "label": "trigger named"
      },
      {
        "from": "risk",
        "to": "approve",
        "kind": "escalate",
        "label": "above the analyst"
      },
      {
        "from": "risk",
        "to": "corrob",
        "kind": "handoff",
        "label": "further evidence"
      },
      {
        "from": "corrob",
        "to": "decision",
        "kind": "handoff",
        "label": ""
      },
      {
        "from": "edd",
        "to": "decision",
        "kind": "escalate",
        "label": "decision-ready"
      },
      {
        "from": "approve",
        "to": "decision",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "escalate",
        "to": "decision",
        "kind": "flow",
        "label": "outcome recorded"
      },
      {
        "from": "decision",
        "to": "commit",
        "kind": "handoff",
        "label": "outcome returns"
      }
    ]
  },
  {
    "id": "ownership",
    "tab": "Ownership & control",
    "title": "Ownership and control resolve on parallel tracks",
    "subtitle": "A disclosed structure chart is progressively replaced by verified records, while a separate control track — votes, side agreements, board rights, nominees and trusts — runs alongside the ownership trace rather than after it.",
    "principle": "OWNERSHIP is not CONTROL — and the 25% AML beneficial-ownership indicator is not the sanctions ownership and control test.",
    "lanes": [
      "Disclosed structure",
      "Verified ownership",
      "Control outside ownership",
      "Evidence quality & unresolved"
    ],
    "nodes": [
      {
        "id": "d_chart",
        "label": "Chart as supplied",
        "col": 0,
        "lane": 0,
        "kind": "stage",
        "detail": "Analysis usually opens with a structure chart produced by the counterparty: boxes, percentages and a set of names. It is a statement of position rather than evidence of it, and its function is to say what still has to be proved. Layering is normal in real estate and corporate finance, where funds, holding companies, general partners and asset-level vehicles exist for ring-fencing and financing, so complexity on the page is a prompt to verify and not a finding in itself.",
        "asks": [
          "Who produced the chart, and on what date?",
          "What does it assert at each layer?",
          "Which layers does it leave undefined?",
          "Is there a commercial rationale for the structure?"
        ],
        "gap": "The supplied chart is filed as the record of ownership without a single layer being tested against an independent source."
      },
      {
        "id": "d_declared",
        "label": "Declared holdings",
        "col": 1,
        "lane": 0,
        "kind": "stage",
        "detail": "Alongside the chart sits a declaration: named holders, stated percentages and, often, a list of individuals presented as beneficial owners. A declaration is admissible as a starting point and useful as a cross-check, but it carries the lowest evidential weight of anything that will enter the file. Its main analytical value is that it can later be compared with the verified position, and any divergence explained.",
        "asks": [
          "Who signed the declaration, and in what capacity?",
          "Do the stated percentages reconcile to the whole?",
          "Which named individuals are said to hold, and how?",
          "Has the declaration been dated and retained?"
        ],
        "gap": "Percentages are copied from a counterparty chart that no primary document supports, then repeated in every later document."
      },
      {
        "id": "d_refresh",
        "label": "Further disclosure",
        "col": 5,
        "lane": 0,
        "kind": "stage",
        "detail": "Where a layer will not resolve from public or primary records, the disclosed side of the file is reopened rather than abandoned. The request names one specific interest and the one instrument that would attribute it — a certified extract, a constitutional document, a nominee or trust disclosure — instead of asking generally for more information. Anything returned re-enters the analysis as evidence to be graded, not as a conclusion.",
        "asks": [
          "Which single interest is the request about?",
          "What document would close that interest?",
          "Can the response be corroborated independently?",
          "What is recorded if it is not provided?"
        ],
        "gap": "A broad request for further information produces more paper and no additional attribution, and the gap stays open."
      },
      {
        "id": "v_registry",
        "label": "Registry extracts",
        "col": 1,
        "lane": 1,
        "kind": "evidence",
        "detail": "Verification begins where the disclosed chart stops: company registries, constitutional filings and certified extracts obtained from primary sources rather than from the counterparty. A register entry records a legal holder, which is not necessarily a beneficial owner, and movement in an entry can reflect a change of professional capacity rather than any change in economic ownership. Registry coverage and reliability vary by jurisdiction, so the source is recorded next to each finding.",
        "asks": [
          "Does the extract come from a primary source?",
          "Who appears on the register, and for how much?",
          "When did the entry last change, and why?",
          "Is the holder acting personally or in a capacity?"
        ],
        "gap": "The register is treated as the finding rather than as the first piece of evidence about a legal, not beneficial, holder."
      },
      {
        "id": "v_chain",
        "label": "Chain traced",
        "col": 2,
        "lane": 1,
        "kind": "stage",
        "detail": "Direct holders are identified first, because they are the layer a primary source can usually settle quickly; corporate holders simply move the question up a level. Indirect interests are then aggregated along the chain, layer by layer and across jurisdictions, so that an interest held just below the threshold at every level is still added up. The trace is built from records obtained, not reproduced from the counterparty's diagram.",
        "asks": [
          "Which direct holders are natural persons?",
          "What is the effective interest at each layer?",
          "Which jurisdictions does the chain pass through?",
          "Where does the chain stop being verifiable?"
        ],
        "gap": "Aggregation is skipped, so a holder sitting under the indicator at every layer never appears as a beneficial owner at all."
      },
      {
        "id": "v_25",
        "label": "Over 25% aggregated",
        "col": 3,
        "lane": 1,
        "kind": "decision",
        "detail": "The working AML indicator is more than 25% of shares or voting rights, held directly or indirectly and aggregated along the chain. It is an indicator for identifying beneficial owners, not a definition of who runs the entity, and clearing it does not close the control question. It is also a different measure from the sanctions test applied later in the analysis.",
        "asks": [
          "Which interests exceed the indicator once aggregated?",
          "Are voting rights and shares measured separately?",
          "Does any holder sit deliberately just below it?",
          "Which test is being applied here — AML or sanctions?"
        ],
        "gap": "The indicator is treated as the whole of the ownership question, so anyone below it drops out of the file entirely."
      },
      {
        "id": "v_persons",
        "label": "Natural persons",
        "col": 4,
        "lane": 1,
        "kind": "decision",
        "detail": "The chain terminates in identified individuals or in a documented explanation of why no one meets the test. Where no beneficial owner is identified, a senior managing official is a recorded fallback and is labelled as one rather than presented as a finding. Identification and verification remain two separate steps, and the same person appearing at several points in the chain is itself worth noting.",
        "asks": [
          "Who are the individuals, by name and role?",
          "Was a fallback used, and is it labelled as such?",
          "How was each individual verified, and against what?",
          "Does anyone appear at more than one point in the chain?"
        ],
        "gap": "A fallback official is recorded as though a beneficial owner had actually been identified and verified."
      },
      {
        "id": "c_articles",
        "label": "Articles & votes",
        "col": 2,
        "lane": 2,
        "kind": "evidence",
        "detail": "The control track opens as soon as constitutional documents are available, in parallel with the ownership trace rather than after it. Economic interest and voting power frequently diverge: share classes, weighted votes, deadlock provisions and reserved matters change who can actually decide. That analysis is done against the articles and shareholder resolutions, not inferred from the shareholding table.",
        "asks": [
          "Do the share classes carry different votes?",
          "Which decisions require a supermajority?",
          "Can a minority block or compel a decision?",
          "Do the articles depart from the register?"
        ],
        "gap": "Voting rights are inferred from shareholdings because the constitutional documents were never requested."
      },
      {
        "id": "c_agreements",
        "label": "Side agreements",
        "col": 3,
        "lane": 2,
        "kind": "control",
        "detail": "Control frequently sits in instruments that never reach a public register: shareholders' agreements, investment and funding conditions, veto rights over budgets or disposals, and consent rights attached to debt. A minority holder with a veto over the decisions that matter can be more consequential than a passive majority. The existence of such agreements is asked about explicitly, because their absence from a register proves nothing.",
        "asks": [
          "Is there a shareholders' or investment agreement?",
          "Which matters are reserved or subject to veto?",
          "Do funding terms confer consent rights?",
          "Has the existence of side agreements been confirmed either way?"
        ],
        "gap": "Only the register and the articles are read, so an agreement that reallocates decision-making is never seen."
      },
      {
        "id": "c_board",
        "label": "Board appointment",
        "col": 4,
        "lane": 2,
        "kind": "control",
        "detail": "The power to appoint and remove directors is one of the clearest forms of control that is invisible in a percentage. Appointment rights can be attached to a share class, to a contract, or to a funding relationship, and they can rest with a party that holds no equity at all. Who directs the business day to day is asked as a question of fact, separately from who owns it.",
        "asks": [
          "Who can appoint or remove the directors?",
          "Is that right attached to shares or to a contract?",
          "Who directs day-to-day decisions in practice?",
          "Does any party influence beyond its stated stake?"
        ],
        "gap": "Only percentages are analysed, so a controller holding no shares never appears anywhere in the file."
      },
      {
        "id": "c_nominee",
        "label": "Nominee & trustee",
        "col": 5,
        "lane": 2,
        "kind": "control",
        "detail": "Where a nominee holds on behalf of clients, or a trustee holds for beneficiaries, the registered holder is by definition not the beneficial owner. These arrangements are lawful and common; what matters is whether the underlying parties are disclosed and independently supported, and who is entitled to instruct. For a trust, the analysis covers settlor, trustees, protector, beneficiaries or class of beneficiaries, and anyone else with control over it.",
        "asks": [
          "Who are the underlying clients or beneficiaries?",
          "Who instructs the nominee or controls the trustees?",
          "What independent evidence supports the disclosure?",
          "Is any interest held for a person not otherwise disclosed?"
        ],
        "gap": "A nominee line is accepted at face value, leaving a material slice of the entity permanently unattributed."
      },
      {
        "id": "c_sanctions",
        "label": "Sanctions test",
        "col": 6,
        "lane": 2,
        "kind": "decision",
        "detail": "Sanctions applies its own ownership and control test, and it is not interchangeable with the AML indicator. Ownership is broadly more than 50%, held directly or indirectly and aggregated along the chain; control is a separate limb, satisfied where a designated person can direct the entity's affairs regardless of any shareholding. Both limbs are asked, and a negative answer on one does not answer the other.",
        "asks": [
          "Does any designated person hold more than 50%, aggregated?",
          "Is the control limb satisfied independently of ownership?",
          "Which listings and versions were compared?",
          "Has the ownership question been separated from the control question in writing?"
        ],
        "gap": "The 25% AML indicator is applied to a sanctions question, or the control limb is skipped once the percentage falls short."
      },
      {
        "id": "q_grade",
        "label": "Evidence grading",
        "col": 3,
        "lane": 3,
        "kind": "evidence",
        "detail": "Each material layer is graded by what actually supports it: a primary registry document, a certified extract, an independently corroborated declaration, or the counterparty's own assertion. Because registry access varies by jurisdiction, a written hierarchy is needed — preferred source, acceptable alternative, and what happens when neither is available. Where the preferred source could not be obtained, the file records what was used instead and why.",
        "asks": [
          "What source sits behind each material layer?",
          "Is anything resting on self-declaration alone?",
          "Which alternative was used, and on what basis?",
          "Is the evidence current or historic?"
        ],
        "gap": "Documents are collected but never graded, so the weakest link in the chain stays invisible to whoever reads the file next."
      },
      {
        "id": "q_stop",
        "label": "Layer stops resolving",
        "col": 4,
        "lane": 3,
        "kind": "decision",
        "detail": "At some point a layer will not resolve: a jurisdiction with no accessible register, an intermediate holder that discloses nothing, a nominee line with no underlying names. The analytical move is to state precisely which interest is unattributed and what would close it, rather than to describe the structure as complex. Complexity is a characteristic of a structure; an unattributed interest is a specific unanswered question.",
        "asks": [
          "Which precise interest remains unattributed?",
          "What single document would close it?",
          "Does the gap block a decision or only qualify it?",
          "Has the reason it cannot be closed been recorded?"
        ],
        "gap": "The phrase 'complex structure' is offered in place of the one question that is actually unanswered."
      },
      {
        "id": "q_escalate",
        "label": "Unresolved point",
        "col": 6,
        "lane": 3,
        "kind": "escalation",
        "detail": "Where a material interest cannot be attributed, or a disclosure cannot be supported, the position crosses out of analysis and into the organisation's escalation route. An inability to complete due diligence is itself a matter to be escalated under policy rather than resolved by a quiet decline or an optimistic assumption. What is escalated is the specific unattributed interest, the evidence obtained and the evidence refused.",
        "asks": [
          "What exactly could not be attributed, and why?",
          "Which policy route applies where it cannot be closed?",
          "What has been preserved for whoever picks it up?",
          "Is the escalation stated as a question rather than a recommendation?"
        ],
        "gap": "The unresolved point is softened into a caveat inside the file instead of travelling to the route that exists for it."
      },
      {
        "id": "v_position",
        "label": "Documented position",
        "col": 7,
        "lane": 1,
        "kind": "outcome",
        "detail": "The output is a dated chart showing each layer with its source and evidence grade, accompanied by a separate written statement of who controls the entity and on what basis. Assumptions are labelled as assumptions rather than folded into the diagram, and any unattributed interest is carried forward visibly rather than dropped. Another analyst should be able to reproduce the position from the file alone, and to see immediately what would need re-checking if the structure changed.",
        "asks": [
          "Does the chart carry sources as well as percentages?",
          "Is control stated separately from ownership?",
          "Are assumptions and fallbacks labelled as such?",
          "Could someone else rebuild this without the author?"
        ],
        "gap": "The chart is saved without its sources, so it cannot be re-verified when the structure changes."
      }
    ],
    "edges": [
      {
        "from": "d_chart",
        "to": "d_declared",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "d_declared",
        "to": "v_registry",
        "kind": "handoff",
        "label": "verify"
      },
      {
        "from": "d_declared",
        "to": "q_grade",
        "kind": "handoff",
        "label": "self-declared"
      },
      {
        "from": "v_registry",
        "to": "v_chain",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "v_registry",
        "to": "c_articles",
        "kind": "handoff",
        "label": "constitution"
      },
      {
        "from": "v_chain",
        "to": "v_25",
        "kind": "flow",
        "label": "aggregate"
      },
      {
        "from": "v_chain",
        "to": "q_grade",
        "kind": "handoff",
        "label": "source per layer"
      },
      {
        "from": "v_25",
        "to": "v_persons",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "c_articles",
        "to": "c_agreements",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "c_agreements",
        "to": "c_board",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "c_board",
        "to": "c_nominee",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "c_nominee",
        "to": "c_sanctions",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "v_persons",
        "to": "c_sanctions",
        "kind": "handoff",
        "label": "separate test"
      },
      {
        "from": "q_grade",
        "to": "q_stop",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "q_stop",
        "to": "d_refresh",
        "kind": "handoff",
        "label": "request evidence"
      },
      {
        "from": "d_refresh",
        "to": "v_chain",
        "kind": "loop",
        "label": "re-trace"
      },
      {
        "from": "q_stop",
        "to": "q_escalate",
        "kind": "escalate",
        "label": ""
      },
      {
        "from": "c_nominee",
        "to": "q_escalate",
        "kind": "escalate",
        "label": "undisclosed"
      },
      {
        "from": "v_persons",
        "to": "v_position",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "c_sanctions",
        "to": "v_position",
        "kind": "handoff",
        "label": "control stated"
      },
      {
        "from": "q_escalate",
        "to": "v_position",
        "kind": "handoff",
        "label": "carried forward"
      }
    ],
    "legend": "Lanes read downward: what was disclosed, what was independently proved, what confers control without ownership, and what remains ungraded or unattributed."
  },
  {
    "id": "screening",
    "tab": "Screening investigation",
    "title": "One alert, three regimes: where a screening case divides",
    "subtitle": "Intake and identity resolution are shared work; beyond that the case splits, because a prohibition, a risk category and an unproven allegation cannot honestly be answered in a single conclusion.",
    "principle": "PEP ≠ SANCTIONS ≠ ADVERSE MEDIA — three separate questions, three different consequences, three separate conclusions.",
    "lanes": [
      "Alert & identity",
      "Sanctions",
      "PEP",
      "Adverse media"
    ],
    "legend": "The top lane resolves what the alert is and who it concerns; the three lanes below are the screening regimes, kept apart because what follows from each is different.",
    "nodes": [
      {
        "id": "alert",
        "label": "Alert raised",
        "col": 0,
        "lane": 0,
        "kind": "stage",
        "detail": "An alert can arise at onboarding, on a scheduled review, or from ongoing screening of an existing relationship. The first task is to record what generated it: which party, which source or list, which version, and on what date. An alert is a question, not a finding.",
        "asks": [
          "Which party generated the alert?",
          "Which list or source, and which version?",
          "Onboarding, periodic or event-driven?",
          "Has this party been screened before?"
        ],
        "gap": "The alert is worked from a summary line and the underlying listing entry is never retrieved."
      },
      {
        "id": "strands",
        "label": "Strands separated",
        "col": 1,
        "lane": 0,
        "kind": "decision",
        "detail": "Sanctions, PEP and adverse media are separated before any analysis begins, and a single alert can contain more than one. The separation is what routes the case: only the sanctions strand carries a prohibition, and only that strand requires an action to stop while the question is open. Conflating the strands is the most common failure on a mixed alert.",
        "asks": [
          "Which of the three is engaged, or is it more than one?",
          "Which strand carries legal consequence?",
          "Which strand needs an approval rather than an analysis?",
          "Will each strand be concluded separately in writing?"
        ],
        "gap": "A single conclusion is written for an alert that in fact contains two different questions."
      },
      {
        "id": "identifiers",
        "label": "Identifier comparison",
        "col": 2,
        "lane": 0,
        "kind": "evidence",
        "detail": "Resolution is done on identifiers — full name and aliases, date and place of birth, nationality, address, and passport or registration numbers — read against the full listing entry rather than a summary line. Name alone is never sufficient, in either direction. Transliteration across scripts is a significant source both of noise and of missed matches.",
        "asks": [
          "Which identifiers correspond, and which do not?",
          "Does the entry carry aliases or alternative dates?",
          "Is the complete entry available, or only an extract?",
          "Could transliteration explain the difference?"
        ],
        "gap": "A comparison is asserted without any record of which identifiers were actually compared."
      },
      {
        "id": "match",
        "label": "Same party?",
        "col": 3,
        "lane": 0,
        "kind": "decision",
        "detail": "A match is discounted only where several material identifiers demonstrably do not correspond, with the file recording which ones, on which source and version. Where identifiers still line up, or the position simply cannot be determined, the alert is not cleared. Uncertainty resolves upward, not away.",
        "asks": [
          "Is the mismatch material or cosmetic?",
          "Is the listing current, or has it been amended?",
          "If the position is undetermined, is that said plainly?",
          "Is the discount rationale reusable at the next review?"
        ],
        "gap": "The discount is recorded as a conclusion without the comparison that would support it."
      },
      {
        "id": "record",
        "label": "Screening record",
        "col": 7,
        "lane": 0,
        "kind": "evidence",
        "detail": "One record shows what was screened, against what, when, what was found, what was discounted and on what basis, with each strand concluded in its own terms. Discount rationales are written so the same false positive does not regenerate unresolved at the next review. An output image showing no matches evidences neither the scope of the search nor the reasoning applied.",
        "asks": [
          "Which parties and which lists does the record cover?",
          "Is each strand concluded separately?",
          "Would a reviewer reach the same conclusion from it?",
          "Are the date and source version captured?"
        ],
        "gap": "Screening is evidenced by a screenshot rather than by a record of scope and reasoning."
      },
      {
        "id": "hold",
        "label": "Pending step held",
        "col": 2,
        "lane": 1,
        "kind": "control",
        "detail": "Where the sanctions strand is engaged, the pending step is held before the analysis begins — the payment, the release, the grant of occupation. In a property context, making a unit available raises the question of whether an economic resource is being made available, so sequencing matters. Holding a step is a precaution about an action, not a decision about the relationship, and the counterparty is not told why.",
        "asks": [
          "What is about to happen, and can it be held?",
          "Who needs to know the step is on hold?",
          "Has the underlying information been preserved?",
          "What may and may not be said externally?"
        ],
        "gap": "Analysis proceeds alongside the transaction, so a prohibition question runs at the pace of a risk question."
      },
      {
        "id": "measures",
        "label": "Measures in scope",
        "col": 3,
        "lane": 1,
        "kind": "evidence",
        "detail": "Which authority and which measure applies determines what is actually prohibited, because different regimes carry different obligations. Name screening on its own does not capture sectoral or territorial measures, which restrict activities without naming every affected party. The measure, not the label on the alert, defines the consequence.",
        "asks": [
          "Which authority and which measure is engaged?",
          "A listing, or a sectoral or territorial measure?",
          "What precisely does the measure prohibit?",
          "Does it reach conduct as well as named parties?"
        ],
        "gap": "The regime is never identified, so the consequence is inferred from the label on the alert."
      },
      {
        "id": "owncontrol",
        "label": "Ownership and control",
        "col": 4,
        "lane": 1,
        "kind": "decision",
        "detail": "A designation can extend to entities a designated person owns or controls, so an unlisted counterparty may still be caught through its chain. The sanctions test is broadly more than 50% ownership, aggregated along the chain, plus a separate control limb covering the ability to direct affairs or appoint the board. It is a different test from the 25% beneficial-ownership indicator used for AML purposes and does not substitute for it.",
        "asks": [
          "Does any designated party hold above the sanctions ownership level?",
          "Is there control without ownership?",
          "Do interests aggregate along the chain?",
          "Has the sanctions test, not the AML indicator, been applied?"
        ],
        "gap": "The 25% AML indicator is applied to a sanctions question, so an indirect majority interest goes unseen."
      },
      {
        "id": "escalation",
        "label": "Escalation boundary",
        "col": 5,
        "lane": 1,
        "kind": "escalation",
        "detail": "A confirmed or undetermined sanctions position, the approval a PEP relationship requires, and any facts that suggest criminal property all sit above the analyst. What crosses the boundary is a framed judgement with the identifiers compared and the evidence attached, not a forwarded alert. Freezing, reporting and licensing are decisions taken above this line.",
        "asks": [
          "What precise judgement is being escalated?",
          "Which facts support it, and which are assumed?",
          "Do the same facts raise a separate suspicion?",
          "What may and may not be said externally?"
        ],
        "gap": "The escalation forwards the alert instead of framing the decision the recipient has to make."
      },
      {
        "id": "sancout",
        "label": "Sanctions conclusion",
        "col": 6,
        "lane": 1,
        "kind": "outcome",
        "detail": "The sanctions strand ends in one of a small set of stated positions: a documented discount, a step that remains held pending confirmation, or a matter that has passed above the boundary. It is the only strand where the default is that nothing proceeds until the question is answered. The conclusion names the position rather than describing the difficulty.",
        "asks": [
          "Is the position discounted, held, or referred?",
          "What exactly remains prohibited in the meantime?",
          "Which step was held, and is it still held?",
          "Is anything still open?"
        ],
        "gap": "A held step quietly resumes because the hold was recorded as a note rather than as an explicit open position."
      },
      {
        "id": "pepstatus",
        "label": "PEP status assessed",
        "col": 4,
        "lane": 2,
        "kind": "decision",
        "detail": "A PEP assessment turns on the role held, the jurisdiction, the influence attaching to the office and how long ago it was left, and it extends to family members and known close associates. PEP status is a risk category, not a finding of wrongdoing and not a prohibition. Domestic and foreign positions raise the same identification question but not the same risk weighting.",
        "asks": [
          "Which role, in which jurisdiction?",
          "Still in office, or how long since leaving?",
          "The official, a family member, or a close associate?",
          "What influence attaches to the position?"
        ],
        "gap": "Status is recorded as a yes or no, without the role and jurisdiction that make it meaningful."
      },
      {
        "id": "pepedd",
        "label": "Enhanced measures",
        "col": 5,
        "lane": 2,
        "kind": "control",
        "detail": "Where PEP status is confirmed, enhanced due diligence follows: establishing source of wealth and source of funds, senior approval before the relationship proceeds or continues, and enhanced ongoing monitoring. These are measures, not obstacles — they are what makes the relationship supportable. Each has to be evidenced rather than asserted.",
        "asks": [
          "Is source of wealth distinguished from source of funds?",
          "Was approval obtained before the relationship proceeded?",
          "What changes in ongoing monitoring as a result?",
          "Is each measure evidenced on the file?"
        ],
        "gap": "Enhanced diligence is described in policy terms while the file carries no source-of-wealth evidence."
      },
      {
        "id": "pepout",
        "label": "Risk category outcome",
        "col": 6,
        "lane": 2,
        "kind": "outcome",
        "detail": "The PEP strand concludes with the relationship proceeding under enhanced measures, or with a named measure identified as outstanding. Declining is a risk and commercial judgement, not an automatic consequence of the status, and a blanket refusal to deal with PEPs is not what a risk-based approach asks for. The conclusion records the measures applied, not simply the label.",
        "asks": [
          "Does the conclusion state the measures, or only the status?",
          "Which measure, if any, remains outstanding?",
          "How does the rating change, and for how long?",
          "What would cause the position to be revisited?"
        ],
        "gap": "The file records that a party is a PEP but not what was done differently as a result."
      },
      {
        "id": "credibility",
        "label": "Credibility test",
        "col": 4,
        "lane": 3,
        "kind": "evidence",
        "detail": "Adverse media is unverified information, so the first work is on the source: who published it, how many genuinely independent sources carry it, how old it is, and whether it concerns the party or a namesake. An allegation is not proof, and repetition across aggregators is not corroboration. The subject-matching discipline is the same as for any other alert.",
        "asks": [
          "How many genuinely independent sources?",
          "How old is the report, and was it followed up?",
          "Does it concern this party or a namesake?",
          "Is the original source retrievable?"
        ],
        "gap": "Aggregator hits are counted as corroboration when they all trace back to one original report."
      },
      {
        "id": "relevance",
        "label": "Relevance to risk",
        "col": 5,
        "lane": 3,
        "kind": "decision",
        "detail": "Credible material is then tested for relevance: whether the conduct alleged bears on financial crime risk in this relationship, and whether it concerns the counterparty or a party connected to it. Material can be credible and still not move the risk position. Where it does bear on risk, it informs the rating and the depth of ongoing monitoring rather than producing a verdict.",
        "asks": [
          "Does the conduct alleged bear on financial crime risk here?",
          "Does it concern the counterparty or a connected party?",
          "Does it unsettle an assumption the rating was built on?",
          "Does it also raise a suspicion to be reported?"
        ],
        "gap": "Media findings are filed without any stated view on whether they affect the risk position at all."
      },
      {
        "id": "mediaout",
        "label": "Allegation outcome",
        "col": 6,
        "lane": 3,
        "kind": "outcome",
        "detail": "The adverse media strand concludes with a recorded view: not relevant, relevant and reflected in the rating, or relevant and referred onward. The conclusion states what was found and what weight it was given, so a later reviewer is not left to re-read the articles and guess. Unlike the sanctions strand, nothing is prohibited by the finding itself.",
        "asks": [
          "What weight was given, and why?",
          "Is the reasoning legible to a later reviewer?",
          "Does the rating or the monitoring change?",
          "Is the source record retained?"
        ],
        "gap": "Articles are attached to the file in place of an assessment of them."
      }
    ],
    "edges": [
      {
        "from": "alert",
        "to": "strands",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "strands",
        "to": "identifiers",
        "kind": "flow",
        "label": "resolve subject"
      },
      {
        "from": "strands",
        "to": "hold",
        "kind": "handoff",
        "label": "sanctions strand"
      },
      {
        "from": "hold",
        "to": "measures",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "identifiers",
        "to": "match",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "measures",
        "to": "owncontrol",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "match",
        "to": "owncontrol",
        "kind": "handoff",
        "label": "possible match"
      },
      {
        "from": "match",
        "to": "pepstatus",
        "kind": "handoff",
        "label": "PEP strand"
      },
      {
        "from": "match",
        "to": "credibility",
        "kind": "handoff",
        "label": "media strand"
      },
      {
        "from": "match",
        "to": "record",
        "kind": "flow",
        "label": "discounted"
      },
      {
        "from": "owncontrol",
        "to": "escalation",
        "kind": "escalate",
        "label": "confirmed or undetermined"
      },
      {
        "from": "owncontrol",
        "to": "identifiers",
        "kind": "loop",
        "label": "new connected party"
      },
      {
        "from": "escalation",
        "to": "sancout",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "pepstatus",
        "to": "pepedd",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "pepstatus",
        "to": "escalation",
        "kind": "escalate",
        "label": "approval required"
      },
      {
        "from": "pepedd",
        "to": "pepout",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "credibility",
        "to": "relevance",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "credibility",
        "to": "escalation",
        "kind": "escalate",
        "label": "possible suspicion"
      },
      {
        "from": "relevance",
        "to": "mediaout",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "sancout",
        "to": "record",
        "kind": "handoff",
        "label": ""
      },
      {
        "from": "pepout",
        "to": "record",
        "kind": "handoff",
        "label": ""
      },
      {
        "from": "mediaout",
        "to": "record",
        "kind": "handoff",
        "label": ""
      }
    ]
  },
  {
    "id": "lifecycle",
    "tab": "Lifecycle & triggers",
    "title": "Why lifecycle review is a cycle, not a line",
    "subtitle": "Change arrives from the business, is assessed against the position that was approved, and produces a restated position that the relationship then runs on.",
    "principle": "A relationship is only as current as the last change someone routed into assessment.",
    "legend": "Lanes separate the state of the relationship, the events that arrive from the business, the assessment those events trigger, and the position that assessment produces. The events shown are sector-typical illustrations of change, not any organisation's internal trigger list.",
    "lanes": [
      "Relationship state",
      "Events from the business",
      "Trigger assessment",
      "Refreshed position"
    ],
    "nodes": [
      {
        "id": "onboarded",
        "label": "Onboarded position",
        "col": 0,
        "lane": 0,
        "kind": "stage",
        "detail": "The relationship begins from a documented position: who the counterparty is, who owns and controls it, what the relationship is expected to look like, and the risk conclusion that follows. Everything later in this diagram is measured against that baseline. A position that was accurate at onboarding is a statement about one date, not about the life of the relationship.",
        "asks": [
          "What position was actually approved, and on what evidence?",
          "Which facts were assumed rather than verified?",
          "What would have to change for that conclusion to be wrong?"
        ],
        "gap": "The approved position is usually recorded as an outcome without the reasoning, so a later reader cannot tell what the conclusion depended on."
      },
      {
        "id": "active",
        "label": "Active relationship",
        "col": 1,
        "lane": 0,
        "kind": "stage",
        "detail": "Commercial relationships in this sector run for years. Across that period the counterparty, the parties standing behind it and the way the relationship operates can all move while the name on the agreement stays the same. The relationship state is therefore a claim that has to be maintained, not a record that has been filed.",
        "asks": [
          "How long is this relationship expected to run?",
          "What is the current position of record, and when was it last tested?",
          "Who would notice first if it stopped being true?"
        ],
        "gap": "Time since the last look is easy to see; change since the last look is not."
      },
      {
        "id": "monitor",
        "label": "Ongoing monitoring",
        "col": 2,
        "lane": 0,
        "kind": "control",
        "detail": "Ongoing monitoring is the standing obligation attached to a live relationship: keeping the information held current and scrutinising the relationship against what was expected of it. It runs continuously rather than only at a review point. In practice it creates a second route into assessment, alongside events reported by the business.",
        "asks": [
          "What is monitoring comparing against — an expected picture, or nothing in particular?",
          "Does anything actually surface from it, or only from scheduled looks?",
          "Who acts on what it surfaces?"
        ],
        "gap": "Monitoring often has no defined comparison point, so there is nothing for an observation to be inconsistent with."
      },
      {
        "id": "illus",
        "label": "Illustrative events",
        "col": 0,
        "lane": 1,
        "kind": "control",
        "detail": "The events in this lane are sector-typical illustrations of change, shown to demonstrate where a lifecycle model has to be sensitive. They are not a statement of any organisation's internal trigger list, and no ranking or completeness is implied. What matters analytically is the class of change each one represents, not the specific label.",
        "asks": [
          "Which classes of change would make the approved position wrong?",
          "Which of those are visible from inside the assessment function, and which are not?",
          "Is the list being read as examples or as an exhaustive set?"
        ],
        "gap": "Trigger lists are frequently written as illustrations and then relied on as if they were complete."
      },
      {
        "id": "control_ev",
        "label": "Change of control",
        "col": 1,
        "lane": 1,
        "kind": "evidence",
        "detail": "Illustrative. Control of the counterparty changes, or the ownership chain above it is restructured, while the contracting entity and the agreement itself are untouched. Nothing on the record looks different, which is exactly why this class of change is the one most often missed. Ownership and control are separate questions, and a restructuring can move one without moving the other.",
        "asks": [
          "Who controls the counterparty now, and through what mechanism?",
          "Did the change move ownership, control, or both?",
          "Does the beneficial-ownership picture previously verified still hold?"
        ],
        "gap": "Nothing in the relationship record changes, so no internal artefact marks the date the position stopped being current."
      },
      {
        "id": "party_ev",
        "label": "Assignment or operator",
        "col": 2,
        "lane": 1,
        "kind": "evidence",
        "detail": "Illustrative. The agreement is assigned to a different party, a different operator stands behind the same space, or the guarantor supporting the relationship is replaced. Each substitutes a new counterparty, or a new source of credit support, into a relationship that was assessed on the previous one. A substitution is a new relationship in commercial clothing.",
        "asks": [
          "Who is the incoming party, and who stands behind them?",
          "Was the incoming party assessed, or inherited?",
          "Has the replacement guarantor been verified rather than assumed equivalent?"
        ],
        "gap": "The incoming party is usually documented commercially and legally well before it is documented for due-diligence purposes."
      },
      {
        "id": "conduct_ev",
        "label": "Payer or material change",
        "col": 3,
        "lane": 1,
        "kind": "evidence",
        "detail": "Illustrative. Payment begins arriving from a third party or by a different route, or the relationship changes materially in scale, use or the pattern of what is reported. A third-party payer introduces a party to the money flow who was never part of the relationship that was assessed. Material change matters because the approved position described an expected picture, and the picture has moved.",
        "asks": [
          "Who is paying, and what is their relationship to the counterparty?",
          "Is the change consistent with what was expected at onboarding?",
          "Is the explanation evidenced, or is it an assumption?"
        ],
        "gap": "Payment-route information and relationship information sit with different functions, so the two are rarely compared against each other."
      },
      {
        "id": "intake",
        "label": "Trigger reaches review",
        "col": 3,
        "lane": 2,
        "kind": "evidence",
        "detail": "This is the handoff the whole model depends on: the point at which a change known to the business becomes known to the people who assess it. Cross-lane arrival is the weak joint in most lifecycle designs, because whoever sees the change first is rarely whoever has to act on it. A trigger list with no route into assessment is a document, not a control.",
        "asks": [
          "Who sees this change first, and what makes them pass it on?",
          "Is the route defined, or does it depend on particular individuals?",
          "How would anyone know a trigger had never arrived?"
        ],
        "gap": "Triggers that never arrive leave no trace, so the failure mode is invisible in whatever is later reviewed."
      },
      {
        "id": "scope",
        "label": "Proportionate scope",
        "col": 4,
        "lane": 2,
        "kind": "decision",
        "detail": "The first decision is not what the answer is but how much review the event warrants. A trigger asks a specific question, and the refresh should be scoped to that question rather than restarting the file. Proportionality cuts both ways: full re-verification for an administrative change wastes capacity, and a narrow refresh after a control change misses the point of the trigger.",
        "asks": [
          "What specifically has changed, and what does that put in doubt?",
          "Which parts of the approved position are genuinely unaffected?",
          "Is the scope justified by risk, or by habit?"
        ],
        "gap": "Scoping is usually decided implicitly and rarely written down, so nobody can later tell what was deliberately left out."
      },
      {
        "id": "assess",
        "label": "Targeted assessment",
        "col": 5,
        "lane": 2,
        "kind": "stage",
        "detail": "The targeted work: re-establish the facts the trigger put in doubt, compare the relationship as it now is against the position that was approved, and test whether the original reasoning still holds. Complexity found here is not itself evidence of anything, since a layered structure can be an ordinary commercial arrangement. The output is a documented comparison rather than an impression.",
        "asks": [
          "What does the position look like now, on evidence?",
          "Where does the current picture diverge from the approved one?",
          "Is a divergence explained, unexplained, or simply unexamined?"
        ],
        "gap": "The 'as approved' picture often cannot be retrieved in enough detail to compare against, so the review becomes a fresh look instead of a comparison."
      },
      {
        "id": "conclude",
        "label": "Reviewed conclusion",
        "col": 6,
        "lane": 2,
        "kind": "decision",
        "detail": "A reasoned conclusion is recorded: the position stands, the position changes, or the judgement is not one to be taken at this level. Higher risk is a reason for stronger measures and closer attention, not automatically a reason to end a relationship. The conclusion must carry its reasoning, because the next reviewer inherits the reasoning, not the reviewer.",
        "asks": [
          "What is the conclusion, and what evidence carries it?",
          "Which questions remain open, and does that matter?",
          "Is this a decision to take here, or one to refer?"
        ],
        "gap": "Conclusions are recorded far more consistently than the reasoning that produced them."
      },
      {
        "id": "escalate",
        "label": "Escalation boundary",
        "col": 7,
        "lane": 2,
        "kind": "escalation",
        "detail": "Some judgements sit above the assessment lane by design: unresolved questions of law or policy, matters touching restrictive measures, and decisions about the relationship itself. Escalation is warranted by an unresolved judgement or a crystallised concern, not by a case being intricate. The determination taken above the boundary, not the assessor's preference, sets the refreshed position.",
        "asks": [
          "Is this unresolved, or merely complicated?",
          "Which decision rights sit above this point?",
          "Does the referral contain enough to be decided on without redoing the work?"
        ],
        "gap": "Escalations often travel as a statement of concern rather than a decision-ready case, and come back for the work to be done again."
      },
      {
        "id": "refreshed",
        "label": "Refreshed CDD record",
        "col": 6,
        "lane": 3,
        "kind": "outcome",
        "detail": "The record is brought up to the counterparty as it now is: parties, ownership and control, the expected shape of the relationship, and the evidence relied on. What makes this a refreshed position rather than an updated file is that the comparison and the reasoning are captured alongside the facts. A record showing only the latest state cannot be reviewed, only redone.",
        "asks": [
          "Does the record now describe the counterparty as it actually is?",
          "Can a later reader see what changed and why the conclusion moved?",
          "What was checked and deliberately left unchanged?"
        ],
        "gap": "Refreshes commonly overwrite the prior position, destroying the trail that made the change meaningful."
      },
      {
        "id": "newstate",
        "label": "New review state",
        "col": 7,
        "lane": 3,
        "kind": "outcome",
        "detail": "The relationship re-enters the active state on restated terms: a risk position that reflects the current picture, and the intensity of attention that follows from that position rather than from where the file previously sat. The event has not merely been handled; it has reset the terms on which the relationship will be watched. That is what makes lifecycle review a cycle rather than a queue of tasks.",
        "asks": [
          "Does the risk position reflect the picture after the event, or before it?",
          "Does the intensity of ongoing attention follow from that position?",
          "What would now count as the next meaningful change for this relationship?"
        ],
        "gap": "The risk position is frequently restated while the monitoring intensity that should follow from it is left where it was."
      }
    ],
    "edges": [
      {
        "from": "onboarded",
        "to": "active",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "active",
        "to": "monitor",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "onboarded",
        "to": "illus",
        "kind": "handoff",
        "label": "what can change"
      },
      {
        "from": "illus",
        "to": "control_ev",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "illus",
        "to": "party_ev",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "illus",
        "to": "conduct_ev",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "control_ev",
        "to": "intake",
        "kind": "handoff",
        "label": "reported"
      },
      {
        "from": "party_ev",
        "to": "intake",
        "kind": "handoff",
        "label": ""
      },
      {
        "from": "conduct_ev",
        "to": "intake",
        "kind": "handoff",
        "label": ""
      },
      {
        "from": "monitor",
        "to": "intake",
        "kind": "handoff",
        "label": "surfaced"
      },
      {
        "from": "intake",
        "to": "scope",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "scope",
        "to": "assess",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "assess",
        "to": "conclude",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "conclude",
        "to": "escalate",
        "kind": "escalate",
        "label": "unresolved"
      },
      {
        "from": "conclude",
        "to": "refreshed",
        "kind": "handoff",
        "label": "position moves"
      },
      {
        "from": "escalate",
        "to": "newstate",
        "kind": "handoff",
        "label": "determination"
      },
      {
        "from": "refreshed",
        "to": "newstate",
        "kind": "flow",
        "label": ""
      },
      {
        "from": "newstate",
        "to": "active",
        "kind": "loop",
        "label": "next cycle"
      }
    ]
  }
]
