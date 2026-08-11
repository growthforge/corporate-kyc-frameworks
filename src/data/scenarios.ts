export type Decision = 'PROCEED' | 'PROCEED SUBJECT TO' | 'DO NOT APPROVE YET' | 'ESCALATE'

export interface Scenario {
  id: string
  title: string
  tag: string
  known: string[]
  matters: string
  missing: string[]
  investigate: string[]
  decision: Decision
  decisionWhy: string
  proportionality: string
}

export const SCENARIOS: Scenario[] = [
  {
    "id": "sl-01",
    "title": "The brand on the fascia is not the party on the lease",
    "tag": "Entity",
    "known": [
      "A prime unit is to be let to a well-known international fashion brand. The proposed lease is in the name of an operating company that the brand describes as its authorised regional operator.",
      "The operating company is incorporated in a European jurisdiction, has filed accounts for several years and trades other stores under the same brand.",
      "Ownership of the operating company traces to two identified natural persons, each verified against registry records.",
      "No written evidence of the brand relationship has been provided. The confirmation is oral and relayed by the leasing team."
    ],
    "matters": "Whether the counterparty being assessed is the entity that will actually be bound by the lease, and whether brand recognition is doing evidential work it cannot do.",
    "missing": [
      "An executed franchise, licence or distribution agreement, or written confirmation from the brand owner that the operator is authorised, for which territory and for what term.",
      "Confirmation of which entity will pay rent, deposit and fit-out, and whether that is the operating company itself.",
      "Whether the brand owner has vetted the operator, and whether that vetting can be evidenced rather than asserted."
    ],
    "investigate": [
      "Verify the operating company's legal name, registration number, jurisdiction and active status against the primary corporate register rather than the heads of terms.",
      "Reconcile the trading history in the filed accounts against the number and location of stores the operator claims to run.",
      "Request the operating agreement, or written confirmation of the relationship from the brand owner's own legal contact.",
      "Screen the operating company, its two identified owners and its directors, keeping sanctions, PEP and adverse media as three separate assessments."
    ],
    "decision": "PROCEED SUBJECT TO",
    "decisionWhy": "Ownership resolves to identified natural persons and the trading profile is corroborated, so counterparty risk is understood. One open item remains — documentary evidence of the brand relationship — and it is specific, obtainable and does not require the deal to stop.",
    "proportionality": "Retail brands routinely trade through franchisees, licensees and distributors. An unfamiliar name on the lease is the ordinary structure of the sector, not an anomaly."
  },
  {
    "id": "sl-02",
    "title": "The chain terminates in a nominee acting for undisclosed clients",
    "tag": "Ownership",
    "known": [
      "The proposed tenant is an operating company held 60% by an intermediate holding company and 40% by an individual resident in an EU member state.",
      "The intermediate holding company is registered as being owned by a nominee company which states in its own filing that it acts on behalf of clients.",
      "The 40% individual shareholder is identifiable and verifiable from public records.",
      "No constitutional documents, shareholders' agreement or board-composition evidence has been supplied for any layer."
    ],
    "missing": [
      "Disclosure from the nominee of the beneficial owners it holds for, or a certified structure chart corroborated by an independent source.",
      "Constitutional documents and any shareholders' agreement, to establish whether control sits with the 40% holder despite the shareholding split.",
      "Board composition and appointment rights at each layer of the chain."
    ],
    "matters": "No natural person is currently identified behind the majority holding, because the registered holder states on the face of its own filing that it is not the beneficial owner.",
    "investigate": [
      "Request nominee disclosure in writing, stating plainly that a registered nominee holding does not evidence beneficial ownership.",
      "Test whether any natural person meets the beneficial-ownership indicator once holdings are aggregated across the chain, and separately whether anyone controls by other means.",
      "Where no person meets the threshold, consider the senior managing official fallback and record it explicitly as a fallback rather than as a finding.",
      "Screen each layer identified so far — operating company, intermediate holding company, nominee and the identified individual."
    ],
    "decision": "DO NOT APPROVE YET",
    "decisionWhy": "This is not a rejection. One defined item blocks the conclusion: identification of the persons behind the majority holding. The file cannot record that ownership and control are understood until that item is closed, and it is closable.",
    "proportionality": "Nominee arrangements are lawful and common in corporate structuring. The difficulty is not that a nominee exists but that, until disclosure is given, the analysis has no natural person to assess."
  },
  {
    "id": "sl-03",
    "title": "The guarantor is a counterparty, not a comfort letter",
    "tag": "Guarantee",
    "known": [
      "A tenant with a short trading history is supported by an unconditional guarantee from its ultimate parent.",
      "The parent is a listed company with a dispersed public shareholding and publicly available filings.",
      "The guarantor has been verified as an entity in its own right and its directors screened, with the screening scope, lists and date recorded on the file.",
      "The legal name and registration number on the draft guarantee match the entity that was verified."
    ],
    "matters": "Whether the guarantor was assessed as a counterparty in its own right. On this file it was, and that is what makes the structure supportable rather than merely reassuring.",
    "missing": [
      "The date of the guarantor's most recent screening refresh, to confirm it is current at the point the guarantee is executed.",
      "Whether the guarantee is capped, time-limited or conditional in ways that reduce what it actually covers.",
      "The guarantor's most recent filed accounts, which speak to covenant strength rather than to identity."
    ],
    "investigate": [
      "Re-run screening on the guarantor and its directors dated as at execution, and record that result rather than relying on the earlier pass.",
      "Confirm that the executing entity is the verified entity and that no intermediate entity has been substituted into the final draft.",
      "Record explicitly that covenant strength and enforceability are property and legal questions, not KYC conclusions."
    ],
    "decision": "PROCEED",
    "decisionWhy": "Both counterparties — tenant and guarantor — have been identified, verified and screened, and nothing material about ownership or control is unresolved. The outstanding points are recording and commercial questions that do not change the KYC conclusion.",
    "proportionality": "A parent guarantee is a mitigant, not an additional layer of risk. A multi-entity group is simply how corporate covenants are ordinarily provided."
  },
  {
    "id": "sl-04",
    "title": "A change of control discovered at periodic review",
    "tag": "Lifecycle",
    "known": [
      "A tenant approved two years ago was acquired eighteen months ago. The lease remains in the same company name and rent has been paid on time throughout.",
      "The acquisition surfaced during a scheduled periodic review rather than through any event trigger.",
      "Refreshed mapping traces ownership to the acquiring group's two identified controlling individuals. Screening on the new owners and controllers returned no matches, and the scope and date are recorded.",
      "Payment continues from the same account in the tenant's own name."
    ],
    "matters": "The counterparty is materially a new one even though the legal entity is unchanged — and the weakness sits in the detection route rather than in this file.",
    "missing": [
      "Whether the lease contained a change-of-control provision requiring notification or consent, and whether it was engaged.",
      "Whether anything in trading or payment behaviour shifted around the acquisition date.",
      "Whether the same detection gap affects other files in the portfolio from the same period."
    ],
    "investigate": [
      "Read the lease for change-of-control, assignment and sub-letting provisions and record whether a notification obligation existed.",
      "Compare available trading and payment information before and after the acquisition for anything inconsistent with the approved profile.",
      "Sample other files where a corporate acquisition is publicly known, to establish whether this is a single miss or a systemic gap.",
      "Record the detection gap as a control finding, kept separate from the case outcome."
    ],
    "decision": "PROCEED",
    "decisionWhy": "The new owners and controllers have been identified and screened and nothing adverse arose, so the relationship itself is supportable. The open items concern how the change was detected, which belongs in a control finding rather than in a hold on the counterparty.",
    "proportionality": "Acquisitions are ordinary commercial events. A change of control is a trigger to look again, not evidence that something has gone wrong."
  },
  {
    "id": "sl-05",
    "title": "Rent to be paid by an entity other than the tenant",
    "tag": "Funding",
    "known": [
      "The tenant has asked that rent and the deposit be paid from an account in the name of another company within its group.",
      "The named payer already appears on the ownership chart obtained, two layers above the tenant.",
      "The arrangement was disclosed by the tenant at the outset rather than emerging after the first payment.",
      "No written mandate or intra-group agreement covering the payment arrangement has been provided."
    ],
    "matters": "Whether the party that will actually transmit funds sits inside the ownership chain that has been verified, and whether the arrangement is documented rather than merely described.",
    "missing": [
      "A written intra-group payment mandate or treasury arrangement naming the payer and the basis on which it pays.",
      "A screening record for the payer entity itself, distinct from the tenant.",
      "Corroboration that the payer's position in the chart is supported by registry evidence rather than by the counterparty's own diagram."
    ],
    "investigate": [
      "Verify the payer as an entity — name, number, jurisdiction, status — and screen it in its own right.",
      "Corroborate the payer's place in the ownership chain against primary registry records rather than the supplied chart.",
      "Ask why the group pays centrally and test whether the explanation is consistent with how the group describes itself elsewhere.",
      "Establish what would follow if the payer changed mid-term, and record that as a monitoring trigger."
    ],
    "decision": "PROCEED SUBJECT TO",
    "decisionWhy": "Payment by a group treasury entity is a recognisable corporate arrangement and the payer already appears within the verified chart. Approval should follow verification and screening of that payer plus a written mandate, both specific and obtainable.",
    "proportionality": "A third-party payer is not in itself a concern. What matters is whether the payer is identified and the arrangement disclosed and documented — and here it was disclosed up front."
  },
  {
    "id": "sl-06",
    "title": "A file whose ownership was never evidenced",
    "tag": "Evidence",
    "known": [
      "A periodic review of a long-standing tenant shows the original file traced ownership only as far as an intermediate corporate shareholder holding 95%.",
      "The original approval recorded a low risk rating with no supporting rationale, and the screening record consists of a screenshot showing no matches.",
      "The tenant has traded without incident for three years and rent has been paid throughout.",
      "A company brochure was attached to the original file as supporting material."
    ],
    "matters": "Whether an untroubled trading history is being allowed to substitute for evidence that was never obtained. The two are not the same thing.",
    "missing": [
      "The ownership chain beyond the intermediate corporate shareholder to natural persons, or an evidenced explanation that no person meets the threshold.",
      "A screening record showing which entities and individuals were screened, against which lists and on what date.",
      "The rationale behind the original risk rating, as distinct from the rating itself.",
      "Whether the same evidential gap appears across other files approved in the same period."
    ],
    "investigate": [
      "Complete the ownership tracing now using current registry sources, which are materially better than those available three years ago.",
      "Screen the beneficial owners once identified — they cannot have been screened previously, because they were never named.",
      "Record the historic gap on the file as a finding rather than closing it silently, so the correction is itself evidenced.",
      "Sample a cohort of files from the same period to establish whether this is an individual omission or a pattern requiring a defined remediation response."
    ],
    "decision": "DO NOT APPROVE YET",
    "decisionWhy": "The review cannot be signed off while beneficial ownership behind the majority shareholder is unevidenced and the screening scope is unknown. Both are closable now. The counterparty is not the problem; the record is.",
    "proportionality": "Standards rise over time and a file completed to the standard of its day is not misconduct. Three years of clean trading is genuine information about the counterparty — it is simply not evidence of who owns it."
  },
  {
    "id": "sl-07",
    "title": "A possible sanctions link through a tenant's parent",
    "tag": "Screening",
    "known": [
      "Screening during a periodic review indicates that the ultimate parent of a corporate tenant may be connected to a designated person. The tenant itself is not listed.",
      "The listing displayed carries a name and a year of birth with no further identifiers, while the group's public filings show a holding structure of several layers.",
      "Two alerts were returned against the same name: one against a sanctions list, one describing a former public official who left office some years ago.",
      "The unit is trading, occupation is continuing and rent is being received."
    ],
    "matters": "Whether the designation reaches the tenant through ownership aggregated along the chain or through the separate control limb — and that occupation itself, not only payment, is the live exposure.",
    "missing": [
      "The full listing entry, including aliases, alternative dates and places of birth and any document or registration numbers, rather than the summary the tool displayed.",
      "Direct and indirect percentage holdings at each layer, so the chain can be aggregated against the broadly-over-50% ownership limb rather than assessed layer by layer.",
      "Evidence of board appointment rights or other arrangements that would engage the control test independently of percentages."
    ],
    "investigate": [
      "Pause the pending action and preserve the records before taking the analysis further.",
      "Compare identifiers against the full listing entry, recording precisely which identifiers were compared, on which list and version, and on what date.",
      "Aggregate ownership along the chain rather than testing each layer in isolation, then assess the control limb as a separate question.",
      "Keep the sanctions alert and the public-official alert apart, since one is a prohibition question and the other a risk-rating question."
    ],
    "decision": "ESCALATE",
    "decisionWhy": "The identifiers available do not allow the match to be discounted, and exposure is live because occupation is continuing. Freezing, reporting and licensing questions are not case-level decisions and must be raised immediately through the defined route.",
    "proportionality": "A name match is not a designation, and an ownership interest below the threshold with no control rights may not engage the listing at all. The escalation reflects that the position cannot be resolved on the information held — not a conclusion that the match is true."
  },
  {
    "id": "sl-08",
    "title": "A signature requested today with source of funds unresolved",
    "tag": "Commercial",
    "known": [
      "A short-term occupier is due to open shortly, the opening has been announced publicly, and the file reached KYC late.",
      "Entity verification and screening are complete and produced nothing adverse.",
      "The source of the funds for the deposit and fit-out remains unexplained, and the explanation given changed when it was questioned a second time.",
      "A senior stakeholder has asked for sign-off today on the basis that the commitment is already public."
    ],
    "matters": "Whether the unresolved point is a residual risk the organisation may knowingly accept, or a suspicion that cannot be commercially overridden — and the changed explanation is what makes that question live.",
    "missing": [
      "Documentary evidence of where the deposit and fit-out funding originates, and the relationship between that source and the occupier.",
      "A written record of the first explanation and the second, so the inconsistency sits on the file rather than in recollection.",
      "Confirmation of what genuinely blocks the opening date and what can run in parallel with it."
    ],
    "investigate": [
      "Set out in writing the single unresolved item and the specific evidence that would close it, so the request is precise rather than open-ended.",
      "Run the remaining work in parallel rather than sequentially, and give the business a dated update on what is still outstanding.",
      "Record the changed explanation as a fact on the file, kept separate from any assessment of it.",
      "Document the instruction received and the response given, whichever way the decision falls."
    ],
    "decision": "ESCALATE",
    "decisionWhy": "A shifting account of the source of funds takes this beyond a timing problem. Whether it amounts to a suspicion, and whether any residual risk can be accepted, are judgements above case level and must be recorded as such.",
    "proportionality": "Commercial deadlines are real, and a short relationship can justify proportionate depth. Urgency changes the order in which work is done; it does not change the evidence a decision requires."
  }
]
