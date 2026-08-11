export type NodeKind = 'stage' | 'decision' | 'evidence' | 'escalation' | 'outcome'

export interface MapNode {
  id: string
  label: string
  kind: NodeKind
  detail: string
  asks: string[]
  gap: string
}

export interface ProcessMap {
  id: string
  tab: string
  title: string
  subtitle: string
  principle: string
  nodes: MapNode[]
}

export const PROCESS_MAPS: ProcessMap[] = [
  {
    "id": "onboarding",
    "tab": "Corporate onboarding",
    "title": "How I would structure a corporate onboarding decision",
    "subtitle": "Ten steps from the commercial relationship to an auditable file — a sequence that fits a tenant, a supplier, an investor or a buyer.",
    "principle": "HIGH RISK ≠ REJECT — the rating sets the depth of the work, not the answer.",
    "nodes": [
      {
        "id": "relationship",
        "label": "Relationship",
        "kind": "stage",
        "detail": "The first question is what commercial relationship is actually being created: a lease, a guarantee, a supply contract, a co-investment or a sale. The relationship sets the counterparty population, the duration of the exposure and the perimeter analysis that follows. Where letting is involved the sequence runs entity, then activity, then relationship, then qualifying term and rent — at least one month and monthly rent of £10,000 or more — followed by internal legal and policy analysis.",
        "asks": [
          "What is being agreed, and for how long?",
          "Who else is party — guarantor, payer, agent?",
          "Is the term at least one month and the rent £10,000 a month or more?",
          "Which internal analysis governs the perimeter question?"
        ],
        "gap": "The counterparty list is shorter than reality, because guarantors, nominees and payers are named late or not at all."
      },
      {
        "id": "entity",
        "label": "Contracting entity",
        "kind": "decision",
        "detail": "The brand on the shopfront is frequently not the entity on the contract. What is needed is the legal name, registration number, jurisdiction and current status of the party actually contracting — a local subsidiary, franchisee, licensee, distributor or third-party operator. Brand recognition is context, never a due diligence outcome.",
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
        "kind": "stage",
        "detail": "Ownership is traced layer by layer, through holding companies and across jurisdictions, until it reaches natural persons. The working AML indicator is more than 25% of shares or voting rights, aggregated along the chain. The chart should be built from registry or constitutional evidence rather than reproduced from the counterparty's own diagram.",
        "asks": [
          "Who holds more than 25%, directly or indirectly?",
          "Does the chain end in people or in another company?",
          "Which layers are corroborated independently?",
          "Is a senior managing official being used as a fallback?"
        ],
        "gap": "The chain stops at an intermediate corporate shareholder and the file treats that as the answer."
      },
      {
        "id": "control",
        "label": "Control test",
        "kind": "decision",
        "detail": "Ownership percentages and control are separate questions asked of the same structure. Control can sit in a shareholders' agreement, board appointment rights, funding conditions, a trustee relationship, a nominee instruction, or a person who simply directs the business. A minority holder can control, and a majority holder can be entirely passive.",
        "asks": [
          "Who can appoint or remove the board?",
          "Are there agreements outside the share register?",
          "Does any holder exert influence beyond their stake?",
          "Is a nominee acting on someone else's instructions?"
        ],
        "gap": "Control is never addressed because the percentages appeared to add up."
      },
      {
        "id": "screening",
        "label": "Screening",
        "kind": "stage",
        "detail": "The entity, its parents, its beneficial owners, its directors and any guarantor are screened. Sanctions, PEP and adverse media are treated as three separate questions with three different consequences. What was screened, against which lists, on what date, and what was discounted, is itself part of the record.",
        "asks": [
          "Which parties were screened, and which were not?",
          "Which lists, and which version?",
          "Were beneficial owners screened once identified?",
          "Are discounts recorded so they do not regenerate?"
        ],
        "gap": "A statement of 'no hits' is asserted without showing the scope, the lists or the date."
      },
      {
        "id": "risk",
        "label": "Risk rating",
        "kind": "decision",
        "detail": "Jurisdiction, sector, structure, product, channel and funding combine into a rating, with inherent factors distinguished from mitigated ones. Two moderate factors can combine into a high-risk relationship, and complexity on its own is not one of them. The rating has to drive the depth of diligence and the review cycle, or it is decoration.",
        "asks": [
          "Which factors are inherent and which are mitigated?",
          "Does the funding fit a business at this stage?",
          "Is the payer the same party as the counterparty?",
          "What does the rating actually change?"
        ],
        "gap": "A rating is asserted without the factors behind it, so it cannot be tested or reproduced."
      },
      {
        "id": "gaps",
        "label": "Evidence gaps",
        "kind": "evidence",
        "detail": "A gap is only useful when it is specific: what is missing, from which source, and why the decision cannot be reached without it. 'Further information required' names nothing and cannot be actioned. The workable formulation is that a named document from a named source is needed because the current evidence does not establish a named fact.",
        "asks": [
          "What exactly is missing?",
          "Who can provide it?",
          "Which conclusion does it unblock?",
          "Is the gap closable, or structural?"
        ],
        "gap": "Missing evidence is described as complexity rather than named as a specific, closable item."
      },
      {
        "id": "edd",
        "label": "Enhanced measures",
        "kind": "escalation",
        "detail": "Enhanced due diligence is triggered by a named risk and designed to answer that specific question — deeper ownership corroboration, source of wealth, independent adverse media, or a tighter monitoring cycle. It is not the same checks with more documents attached. Where policy places approval above the analyst, the file is prepared so the approver can decide without redoing the work.",
        "asks": [
          "What triggered enhanced measures, in writing?",
          "Which measure answers that specific risk?",
          "Whose approval does policy require?",
          "Is the file decision-ready for that approver?"
        ],
        "gap": "Enhanced diligence is recorded as extra documents rather than as measures matched to the trigger."
      },
      {
        "id": "decision",
        "label": "Decision",
        "kind": "decision",
        "detail": "The conclusion is explicit and takes one of four forms: proceed; proceed subject to a named condition; do not approve yet, with the unresolved item named; or escalate a specific judgement. 'Needs more KYC' is not a decision. What is escalated is always the unresolved judgement, never the difficulty of the case.",
        "asks": [
          "Which of the four forms is this?",
          "What single item would change it?",
          "Is the escalated question stated in one sentence?",
          "Whose decision is it, and does the file say so?"
        ],
        "gap": "The analysis is thorough and never concludes, or concludes in language nobody can act on."
      },
      {
        "id": "record",
        "label": "Review & record",
        "kind": "outcome",
        "detail": "The rating sets the review cycle and the trigger list, and both are recorded alongside the decision. Facts, assumptions and judgements are kept visibly separate. The test of the file is whether a reader two years later reaches the same conclusion without asking its author anything.",
        "asks": [
          "What is the review cycle, and why that one?",
          "Which trigger events apply to this relationship?",
          "Are assumptions labelled as assumptions?",
          "Could this be audited without its author?"
        ],
        "gap": "The reasoning stays in the analyst's head and the file preserves only the outcome."
      }
    ]
  },
  {
    "id": "ownership",
    "tab": "Ownership & control",
    "title": "How I would resolve ownership and control",
    "subtitle": "Tracing a corporate chain to natural persons, then testing control as a separate question — and treating the register as a starting point rather than an answer.",
    "principle": "OWNERSHIP ≠ CONTROL.",
    "nodes": [
      {
        "id": "registered",
        "label": "Registered holders",
        "kind": "stage",
        "detail": "The starting point is the registered position: who appears on the share or public register today, in what proportion, and since when. A register entry records a legal holder, which is not necessarily a beneficial owner. Movement in an entry can reflect a change of professional capacity rather than any change in economic ownership.",
        "asks": [
          "Who is on the register, and for how much?",
          "When did the entry last change, and why?",
          "Is the holder acting personally or in a capacity?",
          "Does the extract come from a primary source?"
        ],
        "gap": "The register is treated as the finding rather than as the first piece of evidence."
      },
      {
        "id": "direct",
        "label": "Direct ownership",
        "kind": "stage",
        "detail": "Direct holdings are the layer that can usually be verified quickly from a primary source. Individuals holding directly can be identified and verified; corporate holders simply move the question up a level. The working AML indicator is more than 25% of shares or voting rights.",
        "asks": [
          "Which direct holders are natural persons?",
          "Which are corporates, partnerships or funds?",
          "Does any single holder exceed 25%?",
          "Do the percentages reconcile to the whole?"
        ],
        "gap": "Percentages are copied from a counterparty chart that no primary document supports."
      },
      {
        "id": "indirect",
        "label": "Indirect chains",
        "kind": "stage",
        "detail": "Indirect interests are aggregated along the chain, layer by layer and across jurisdictions. Layering is normal in real estate and corporate finance, where funds, holding companies, general partners and asset-level vehicles exist for ring-fencing and financing. The question is whether the structure has a rationale beyond opacity.",
        "asks": [
          "What is the effective interest at each layer?",
          "Which jurisdictions does the chain pass through?",
          "Is there a commercial explanation for the structure?",
          "Where does the chain stop being verifiable?"
        ],
        "gap": "Aggregation is skipped, so a holder sitting just under the threshold at every layer is never added up."
      },
      {
        "id": "nominee",
        "label": "Nominees & trusts",
        "kind": "evidence",
        "detail": "Where a nominee holds on behalf of clients, or a trustee holds for beneficiaries, the registered holder is by definition not the beneficial owner. These layers require disclosure of the underlying parties or an independently supported structure chart. The arrangement is not irregular in itself; an undisclosed one simply blocks the analysis.",
        "asks": [
          "Who are the underlying clients or beneficiaries?",
          "Who instructs the nominee or controls the trustees?",
          "What independent evidence supports the disclosure?",
          "Is any interest held for a person not otherwise disclosed?"
        ],
        "gap": "A nominee line is accepted at face value, leaving a material slice of the entity unattributed."
      },
      {
        "id": "persons",
        "label": "Natural persons",
        "kind": "decision",
        "detail": "The chain must terminate in identified individuals, or in a documented explanation of why nobody meets the test. Where no beneficial owner is identified, the senior managing official is a recorded fallback and should be labelled as one, not presented as a finding. Identification and verification remain two separate steps.",
        "asks": [
          "Who are the individuals, by name and role?",
          "Was a fallback used, and is it labelled as such?",
          "How was each individual verified?",
          "Does anyone appear at more than one point in the chain?"
        ],
        "gap": "A fallback official is recorded as though a beneficial owner had actually been identified."
      },
      {
        "id": "votes",
        "label": "Voting rights",
        "kind": "decision",
        "detail": "Economic interest and voting power frequently diverge. Share classes, weighted votes, deadlock provisions and reserved matters change who can actually decide. That analysis is done against the constitutional documents, not against the shareholding table.",
        "asks": [
          "Do the share classes carry different votes?",
          "Which decisions require a supermajority?",
          "Can a minority block or compel a decision?",
          "Do the articles depart from the register?"
        ],
        "gap": "Voting rights are inferred from shareholdings because the constitutional documents were never requested."
      },
      {
        "id": "othercontrol",
        "label": "Other control",
        "kind": "decision",
        "detail": "Control by other means sits outside both the register and the articles: shareholders' agreements, board appointment rights, funding conditions, veto rights, trustee or family relationships, and people who direct the business with no holding at all. Sanctions analysis applies its own test — broadly more than 50% ownership, aggregated along the chain, plus a separate control limb. That test is not interchangeable with the 25% AML beneficial-ownership indicator.",
        "asks": [
          "Who appoints or removes the directors?",
          "Are there side agreements outside the register?",
          "Who directs day-to-day decisions?",
          "Which test applies to this question — AML or sanctions?"
        ],
        "gap": "Only percentages are analysed, so a controller holding no shares never appears in the file."
      },
      {
        "id": "quality",
        "label": "Evidence quality",
        "kind": "evidence",
        "detail": "Each material layer is graded by what actually supports it: a primary registry document, a certified extract, an independently corroborated declaration, or the counterparty's own assertion. Register access varies by jurisdiction, so a written evidence hierarchy is needed — preferred source, acceptable alternative, and what happens when neither is available. Where a preferred source could not be obtained, the file records what was used instead and why.",
        "asks": [
          "What is the source behind each material layer?",
          "Is anything resting on self-declaration alone?",
          "Which alternative was used, and on what basis?",
          "Is the evidence current or historic?"
        ],
        "gap": "Documents are collected but never graded, so the weakest link in the chain stays invisible."
      },
      {
        "id": "unresolved",
        "label": "Unresolved point",
        "kind": "escalation",
        "detail": "A chain that cannot be completed is stated as one specific question rather than described as complex. The unresolved point names the slice of ownership or control that remains unattributed and what would close it. An inability to complete due diligence is itself a matter for the policy escalation route, not a quiet decline.",
        "asks": [
          "Which precise interest remains unattributed?",
          "What single document would close it?",
          "Does the gap block the decision or only qualify it?",
          "Which policy route applies if it cannot be closed?"
        ],
        "gap": "'Complex structure' is offered in place of the one question that is actually unanswered."
      },
      {
        "id": "position",
        "label": "Documented position",
        "kind": "outcome",
        "detail": "The output is a dated chart showing each layer, its source and its evidence grade, with a separate statement of who controls the entity and on what basis. Assumptions are labelled as assumptions rather than folded into the chart. Another analyst should be able to reproduce the position from the file alone.",
        "asks": [
          "Does the chart show sources as well as percentages?",
          "Is control stated separately from ownership?",
          "Are assumptions labelled?",
          "Could someone else rebuild this without the author?"
        ],
        "gap": "The chart is saved without its sources, so it cannot be re-verified when the structure changes."
      }
    ]
  },
  {
    "id": "screening",
    "tab": "Screening investigation",
    "title": "How I would work a screening alert",
    "subtitle": "One alert, three possible regimes — resolved on identifiers rather than impressions, with the prohibition question answered first.",
    "principle": "PEP ≠ SANCTIONS ≠ ADVERSE MEDIA — three separate questions with three different consequences.",
    "nodes": [
      {
        "id": "alert",
        "label": "Alert raised",
        "kind": "stage",
        "detail": "An alert can arise at onboarding, on a scheduled review, or from ongoing screening of an existing relationship. The first task is to record what generated it: which party, which tool, which list or source, and on what date. An alert is a question, not a finding.",
        "asks": [
          "Which party generated the alert?",
          "Which tool, list and version?",
          "Onboarding, periodic or event-driven?",
          "Has this party been screened before?"
        ],
        "gap": "The alert is worked from a summary line and the underlying listing is never retrieved."
      },
      {
        "id": "pause",
        "label": "Pause the step",
        "kind": "stage",
        "detail": "Where the alert could be a sanctions match, the pending step is held before the analysis begins — the payment, the grant, the release. In a property context, granting occupation of a unit can itself amount to making an economic resource available, so sequencing matters. Pausing a step is not a decision about the relationship.",
        "asks": [
          "What is about to happen, and can it be held?",
          "Who needs to know it is on hold?",
          "Has the underlying information been preserved?",
          "What may and may not be said to the counterparty?"
        ],
        "gap": "Analysis begins while the transaction proceeds, so a prohibition question runs at the pace of a risk question."
      },
      {
        "id": "type",
        "label": "Alert type",
        "kind": "decision",
        "detail": "Sanctions, PEP and adverse media are separated before anything else is done. Sanctions is a prohibition with legal consequence; PEP is a risk factor requiring enhanced measures and usually an approval above the analyst; adverse media is unverified information to be assessed for credibility. Conflating them is the most common failure on a mixed alert.",
        "asks": [
          "Which of the three is this — or is it more than one?",
          "Which strand carries legal consequence?",
          "Which needs an approval rather than an analysis?",
          "Are the strands being answered separately in writing?"
        ],
        "gap": "A single conclusion is written for an alert that actually contains two different questions."
      },
      {
        "id": "identifiers",
        "label": "Identifiers",
        "kind": "evidence",
        "detail": "Matching is done on identifiers: full name and aliases, date and place of birth, nationality, address, and passport or registration numbers. Name alone is never sufficient, in either direction. Transliteration across languages is a major source both of noise and of missed matches.",
        "asks": [
          "Which identifiers correspond, and which do not?",
          "Does the listing carry aliases or alternative dates?",
          "Is the full entry available, or only a summary?",
          "Could transliteration explain the difference?"
        ],
        "gap": "A match is discounted on spelling alone, without the full listing entry ever being opened."
      },
      {
        "id": "match",
        "label": "True match?",
        "kind": "decision",
        "detail": "A match is discounted only where several material identifiers demonstrably do not correspond, and the file records which ones, on which source and version. Where identifiers still line up, or the position simply cannot be determined, the alert is not cleared. Uncertainty resolves upward, not away.",
        "asks": [
          "Which identifiers were compared?",
          "Is the mismatch material or cosmetic?",
          "Is the listing current, or has it been amended?",
          "If undetermined, has that been said plainly?"
        ],
        "gap": "The discount is recorded as a conclusion without the comparison that would support it."
      },
      {
        "id": "regime",
        "label": "Relevant regime",
        "kind": "stage",
        "detail": "Which regime a listing sits under determines what follows, because different authorities, lists and prohibitions carry different obligations. A PEP assessment turns on the role, the jurisdiction, the level of influence and how long ago office was left. Adverse media is weighed for source quality, corroboration, age and whether it concerns the party or a namesake.",
        "asks": [
          "Which authority or list is this?",
          "Which prohibition or requirement follows from it?",
          "For a PEP: which role, which jurisdiction, still in office?",
          "For media: how many independent sources, and how old?"
        ],
        "gap": "The regime is never identified, so the consequence is guessed from the label on the alert."
      },
      {
        "id": "linked",
        "label": "Ownership & control",
        "kind": "decision",
        "detail": "A designation can extend to entities the designated person owns or controls, so an unlisted counterparty may still be caught through a parent. The sanctions test is broadly more than 50% ownership, aggregated along the chain, plus a separate control limb covering the ability to direct affairs or appoint the board. It is a different test from the 25% AML beneficial-ownership indicator and should not be substituted for it.",
        "asks": [
          "Does any listed party hold above the sanctions threshold?",
          "Is there control without ownership?",
          "Do interests aggregate along the chain?",
          "Has the correct test been applied to this question?"
        ],
        "gap": "The 25% AML indicator is used for a sanctions question, so an indirect majority interest is missed."
      },
      {
        "id": "evidence",
        "label": "Evidence record",
        "kind": "evidence",
        "detail": "The record shows what was screened, against what, when, what was found, what was discounted and on what basis. Discount rationales are written so the same false positive does not regenerate at the next review. An output image showing no matches does not evidence the scope of the search.",
        "asks": [
          "Which parties and lists does this record cover?",
          "Is the discount rationale reusable?",
          "Would a reviewer reach the same conclusion from it?",
          "Are the date and tool version captured?"
        ],
        "gap": "Screening is evidenced by a screenshot rather than by a record of scope and reasoning."
      },
      {
        "id": "outcome",
        "label": "Outcome",
        "kind": "outcome",
        "detail": "Each strand gets its own explicit conclusion: a documented discount, proceed subject to a named condition, enhanced measures with the required approval, or a continued hold. A PEP conclusion is not a decline, and a high-risk conclusion is not a rejection. Where the strands land differently, both outcomes are stated.",
        "asks": [
          "What is the conclusion for each strand?",
          "Which condition or approval attaches to it?",
          "What changes in ongoing monitoring as a result?",
          "Is anything still open?"
        ],
        "gap": "One outcome is written across both strands, hiding the fact that a prohibition question remains open."
      },
      {
        "id": "escalate",
        "label": "Escalate if unresolved",
        "kind": "escalation",
        "detail": "A credible or undetermined sanctions position, a PEP approval, or facts that also suggest criminal property go above the analyst. What is escalated is the specific unresolved judgement, with the identifiers compared and the evidence attached — not the observation that the case is difficult. Freezing, reporting and licensing decisions are not analyst decisions, and the counterparty is not told why a step has paused.",
        "asks": [
          "What precise judgement is being escalated?",
          "Which facts support it, and which are assumed?",
          "Do the same facts raise a separate suspicion?",
          "What may and may not be said externally?"
        ],
        "gap": "The escalation forwards the alert instead of framing the decision the recipient has to make."
      }
    ]
  },
  {
    "id": "lifecycle",
    "tab": "Lifecycle & triggers",
    "title": "How I would run review across a long relationship lifecycle",
    "subtitle": "Leases and supply contracts run for years. The calendar catches time passing; triggers catch reality changing — and only if there is a route for them to travel down.",
    "principle": "A control that only worked on day one is not a control.",
    "nodes": [
      {
        "id": "baseline",
        "label": "Approved baseline",
        "kind": "stage",
        "detail": "Onboarding ends with a recorded position: who the counterparty is, who owns and controls it, what was screened, the rating and the reasoning behind it. That baseline is what every later event is compared against. Without it, a review has nothing to detect change from.",
        "asks": [
          "What exactly was approved, and on what evidence?",
          "Which assumptions was the rating built on?",
          "What review cycle and trigger list were set?",
          "Where is the baseline recorded?"
        ],
        "gap": "The file records the outcome but not the assumptions, so later change cannot be measured against it."
      },
      {
        "id": "active",
        "label": "Active relationship",
        "kind": "stage",
        "detail": "Long-duration relationships run for years, and a calendar cycle on its own assumes nothing changes in between. Risk-based scheduling still matters: a higher rating should mean a shorter cycle and a tighter trigger list. If the rating does not change the review frequency, it changes nothing.",
        "asks": [
          "How long does the exposure run?",
          "Does the rating actually drive the cycle?",
          "Who owns the relationship day to day?",
          "What is seen between reviews, and by whom?"
        ],
        "gap": "Review dates are tracked diligently while the relationship itself goes unobserved between them."
      },
      {
        "id": "triggers",
        "label": "Illustrative triggers",
        "kind": "evidence",
        "detail": "An illustrative trigger list for leasing or supplier relationships includes assignment, sub-letting, change of control, a new guarantor, a new payer or payment route, adverse media, a new designation, insolvency signals and material shifts in reported figures. Change of control is the one most often missed, because the entity on the contract does not change. These are sector examples only; any organisation's actual trigger list is set by its own policy.",
        "asks": [
          "Which events are on the list, and why those?",
          "Is change of control explicitly included?",
          "Who owns the list, and when was it last reviewed?",
          "Which triggers have never once fired?"
        ],
        "gap": "A trigger list exists on paper with no evidence that any of it has ever been detected in practice."
      },
      {
        "id": "event",
        "label": "Material event",
        "kind": "decision",
        "detail": "Something changes in the world: the counterparty is acquired, the space is sublet, rent arrives from a new account, or a name appears in the press. The test is materiality to the original assessment, not the visible size of the event. Something that contradicts an assumption behind the rating is material even when it looks administrative.",
        "asks": [
          "What changed, and when?",
          "Which assumption does it contradict?",
          "Is the legal entity the same, and does that matter?",
          "Is this a one-off or part of a pattern?"
        ],
        "gap": "The event is logged operationally by another team and never reaches the risk record at all."
      },
      {
        "id": "detection",
        "label": "Detection route",
        "kind": "evidence",
        "detail": "Detection is a design question rather than a system feature. Commercial, property management, finance and legal colleagues usually see the change first — finance sees a new payment route long before any screening tool would. A trigger list without a named route from the people who witness the event is theoretical.",
        "asks": [
          "Who sees this kind of event first?",
          "How does it reach the risk record?",
          "Is the route named, or assumed?",
          "How long is the lag between event and review?"
        ],
        "gap": "No route exists from the front line, so a trigger fires only if the next scheduled review happens to catch it."
      },
      {
        "id": "assess",
        "label": "Trigger assessment",
        "kind": "decision",
        "detail": "The event is assessed against the baseline: what was approved, what has changed, and whether the change affects ownership, control, screening exposure or the rationale for the rating. Not every trigger warrants a full refresh. The judgement is which parts of the file the event actually invalidates.",
        "asks": [
          "Which parts of the baseline still hold?",
          "Does ownership or control change?",
          "Does the screening population change?",
          "Is a full refresh proportionate here?"
        ],
        "gap": "Every trigger produces the same generic refresh, which crowds out the events that needed real work."
      },
      {
        "id": "refresh",
        "label": "Targeted refresh",
        "kind": "stage",
        "detail": "A refresh is scoped to what changed: re-map ownership after a change of control, screen a new party, verify a new payer, or examine behaviour around the date of the event. Treating a new controller as an update rather than as a new counterparty is how the change is effectively never assessed. Where a lease carries a turnover-linked element — a sector arrangement, not a fixed formula — an unexplained shift in reported figures is intelligence, not proof of anything.",
        "asks": [
          "Which parties are new and must be screened?",
          "Has ownership been re-mapped, not merely amended?",
          "Did behaviour change around the event date?",
          "What evidence is still missing to close the refresh?"
        ],
        "gap": "The record is amended in place, leaving no trace of what the position was before the event."
      },
      {
        "id": "decision",
        "label": "Refresh decision",
        "kind": "decision",
        "detail": "The refresh ends in an explicit decision: confirm the rating, re-rate, apply enhanced measures, impose a condition, or recommend exit. Exit and any restriction of a live contractual relationship sit above the analyst. Where the circumstances themselves suggest criminal property, that obligation runs in parallel with the commercial question rather than instead of it.",
        "asks": [
          "Which of those outcomes is this?",
          "Whose decision is the commercial consequence?",
          "Do the same facts raise a separate reporting question?",
          "What is recorded if the business accepts the risk?"
        ],
        "gap": "The relationship is quietly continued or ended and the reasoning is recorded neither way."
      },
      {
        "id": "state",
        "label": "New review state",
        "kind": "outcome",
        "detail": "The relationship returns to monitoring with an updated baseline: the revised rating, the next review date, the refreshed trigger list and a named owner for each. Enhanced measures that lapse back into the standard cycle are the classic failure of this stage. The state should be legible to whoever holds the file next.",
        "asks": [
          "What is the new rating and cycle?",
          "Which triggers have been added or tightened?",
          "Who is accountable for the enhanced monitoring?",
          "When was the baseline itself last rewritten?"
        ],
        "gap": "Enhanced monitoring is agreed at the decision and never reflected in the actual review schedule."
      }
    ]
  }
]
