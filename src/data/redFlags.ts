export interface Signal {
  signal: string
  why: string
  more: string
  less: string
}

export interface SignalGroup {
  id: string
  label: string
  blurb: string
  signals: Signal[]
}

export const RED_FLAGS: SignalGroup[] = [
  {
    "id": "entity-ownership",
    "label": "Entity / Ownership",
    "blurb": "Who is actually contracting, and who stands behind them — these signals test whether the counterparty on the page is the counterparty in fact.",
    "signals": [
      {
        "signal": "The entity named on the lease is not the brand above the shopfront.",
        "why": "It raises the question of what the relationship between the two actually is — franchisee, licensee, distributor, local subsidiary, or nothing at all — and therefore whose ownership, funding and trading history is being assessed.",
        "more": "The relationship to the brand owner cannot be evidenced, the operator trades nowhere else, or the brand's reputation is offered in place of information about the operator.",
        "less": "An authorised franchise, licence or distribution agreement is produced, the operator trades elsewhere under the same fascia, and the brand owner can evidence its own vetting. Operating through local partners is the normal retail structure, not an exception."
      },
      {
        "signal": "The ownership chain runs through several holding companies, partnerships and nominee vehicles before reaching identifiable people.",
        "why": "The question is not how many boxes there are, but whether the structure has a rationale beyond opacity — and whether control can still be traced to natural persons.",
        "more": "No one can explain why each layer exists, layers appear only after diligence begins, or the chart stops before reaching identifiable people.",
        "less": "Layering is how real estate finances and ring-fences assets: a fund, a holding company and a vehicle per asset is ordinary. Luxembourg, Jersey and Dutch entities are routine in European property. A general partner with identifiable principals and a track record is a strong mitigant."
      },
      {
        "signal": "A recently incorporated entity with no filed accounts takes a significant unit.",
        "why": "It asks where the covenant actually comes from: who formed the entity, who funds it, and whether the people behind it have any background in the sector.",
        "more": "The directors have no verifiable trading history, the funding source is unidentified, and the entity was incorporated shortly before the approach.",
        "less": "New vehicles are formed for genuine expansions constantly. A credible parent, a disclosed guarantor and directors with a verifiable record in the sector explain it. No trading history is not the same as no substance."
      },
      {
        "signal": "The contracting entity or its owners sit in a jurisdiction with no connection to the brand, the market or the trading activity.",
        "why": "It asks why that jurisdiction was chosen, and whether the choice has the effect of separating the real party from the transaction.",
        "more": "The jurisdiction is combined with intermediaries acting without commercial justification, there is no operational presence there, and no explanation is offered when asked.",
        "less": "The operator's group is genuinely headquartered or regionally run from there. Non-resident counterparties are ordinary in a cross-border portfolio, and a jurisdiction is a fact about a structure, not a finding about a person."
      },
      {
        "signal": "Beneficial ownership cannot be corroborated independently — the chart came from the counterparty, or the national register is not accessible.",
        "why": "It asks what the conclusion actually rests on. A self-declared register entry or a counterparty-supplied structure chart is a starting point, not verification.",
        "more": "No documented fallback exists for that market, so each analyst improvises differently; or the same gap recurs across a whole country, which makes it a policy question rather than a case question.",
        "less": "Register access varies materially across Europe since general public access was curtailed — a real constraint, not evasion. Filed accounts, corporate certificates, notarial documents and an attested declaration corroborated independently can resolve it under a written evidence hierarchy. Where no individual meets the beneficial-ownership indicator, identifying the senior managing official is a recorded fallback, not a finding."
      }
    ]
  },
  {
    "id": "screening",
    "label": "Screening",
    "blurb": "Screening returns names, not conclusions — each signal asks who was screened, at which threshold, and on what evidence a match was cleared or kept.",
    "signals": [
      {
        "signal": "The screening match sits on the counterparty's parent or ultimate owner, while the counterparty itself is not listed.",
        "why": "A designation can extend through ownership or control, so the counterparty not being listed does not settle it. The question is what the aggregated indirect holding is and whether the control limb is engaged.",
        "more": "Indirect holdings aggregate along the chain past the threshold; the designated person can direct the entity's affairs or appoint its board; or occupation and rent are continuing while the match is unresolved. In property the exposure can be live rather than future, because a unit or lease can be an economic resource.",
        "less": "The holding is genuinely below the threshold with no control rights, the parent has demonstrably divested or restructured, or several material identifiers do not match. Sanctions ownership is broadly more than 50 per cent plus a separate control test — not the 25 per cent beneficial-ownership indicator used for AML. The two tests are distinct and are often conflated."
      },
      {
        "signal": "Sanctions or politically exposed person exposure sits at investor level in a fund and appears nowhere on the transaction documents.",
        "why": "It asks how far screening actually reached. A designated or politically exposed person can sit behind a limited partner without being named on the deal at all.",
        "more": "The investor base is undisclosed, the vehicle's structure is inconsistent with the mandate described, or the manager will not identify significant investors.",
        "less": "A regulated general partner with a disclosed mandate and an identifiable investor base, public filings that describe the venture, and institutional partners who run equivalent diligence in the other direction. Being a fund is not a risk factor; institutional layering is the norm."
      },
      {
        "signal": "A guarantor was accepted into the arrangement but never identified or screened.",
        "why": "A guarantee is a counterparty relationship in its own right. The question is why a party standing behind the obligation was not treated as one.",
        "more": "The guarantor is in a jurisdiction unconnected to the business it is guaranteeing, or its own ownership was never mapped and its principals never screened.",
        "less": "Parent and group guarantees are standard commercial practice and are frequently the reason a weaker covenant is acceptable at all. The gap is usually an omission in coverage rather than anything about the guarantor itself."
      },
      {
        "signal": "Adverse media appears against a director, principal or beneficial owner.",
        "why": "It asks what the underlying allegation is, how it was sourced, and whether it bears on the risk in this relationship. Adverse media is an indicator to test, not proof of anything.",
        "more": "Several independent, credible sources; proceedings or regulatory findings rather than commentary; subject matter that goes directly to the risk being assessed; or a recent pattern rather than one historic item.",
        "less": "A single low-quality source, a common name with no confirming identifier, a matter resolved or dismissed, or coverage unrelated to financial crime and to the activity being onboarded. Prominence attracts coverage, and coverage is not an allegation."
      },
      {
        "signal": "A match is discounted on a name comparison alone, with no record of why.",
        "why": "It asks which identifiers were compared and what was written down. Transliteration across several languages generates substantial noise, and an undocumented discount simply regenerates the same alert.",
        "more": "No date or place of birth, nationality, address or registration number was compared; the source of the discounting information is unrecorded; or the analyst could not tell either way and cleared it rather than escalating.",
        "less": "Several material identifiers demonstrably differ, the source of each is recorded, and the discount is documented so the same false positive is not reworked. High false-positive volume in a multilingual portfolio is expected and is a tuning problem, not a signal about the counterparty."
      }
    ]
  },
  {
    "id": "relationship-money",
    "label": "Relationship / Money",
    "blurb": "Money arriving from somewhere other than where the file says it should — several of these track risks HMRC publishes for the letting sector.",
    "signals": [
      {
        "signal": "Rent, deposit or fit-out capital is paid by a third party unconnected to the counterparty, or routed to an entity the contract does not name.",
        "why": "It breaks the link between the party that was diligenced and the money actually moving. The question is who the payer is and what their relationship to the counterparty is.",
        "more": "The payer's relationship cannot be explained, the arrangement was not disclosed in advance, or the routing changes after onboarding without a contractual basis.",
        "less": "Group treasury or a parent paying on behalf of a subsidiary is ordinary in corporate groups, provided it is disclosed and documented. A named payer that reconciles to the ownership chart largely resolves it."
      },
      {
        "signal": "Rent or deposit is offered in cash, or in a currency unconnected to the letting.",
        "why": "Cash is the hardest value to trace and several markets cap it by law, so the question is why that route was chosen when normal banking channels are available.",
        "more": "The amount is substantial, the counterparty proposed the method unprompted, no explanation is offered, or a national cash limit would be engaged.",
        "less": "Some businesses genuinely hold and use cash, and a modest amount from a cash-intensive retailer may simply reflect how it trades. Foreign currency can reflect where the operator's group banks."
      },
      {
        "signal": "The full term's rent is offered up front.",
        "why": "Prepayment can be a security measure or a way of shortening the period over which behaviour can be observed. The first question is whose idea it was.",
        "more": "The counterparty proposed it unprompted, it is combined with a third-party payer or cash, or the sum is out of proportion to the entity's apparent means.",
        "less": "Prepayment is frequently the landlord's own requirement where a covenant is weak, and it is a recognised way of taking security. Where it was proposed on the landlord side and recorded as such, most of the signal disappears."
      },
      {
        "signal": "The counterparty's apparent means do not support the commitment, and the source of funds is not evidenced when asked.",
        "why": "It asks whether the file is assessing the right party at all. If the money originates elsewhere, the diligence may be pointed at the wrong entity.",
        "more": "The explanation changes when it is tested, filed accounts and trading history cannot be reconciled to the commitment, or a specific and proportionate request is refused outright.",
        "less": "A vague or misdirected request often explains an unhelpful answer; a precise question to the right person usually resolves it quickly. Funding may sit legitimately at parent level, and concern about commercially sensitive information is genuine rather than evasive."
      },
      {
        "signal": "An intermediary is engaged on a vague scope of work with a fee linked to success, close to permitting, consents or land assembly.",
        "why": "This is a bribery question rather than a money laundering one. It asks what the intermediary actually does for the fee, and whether any connection to public officials has been disclosed.",
        "more": "Undisclosed connections to officials, a fee disproportionate to identifiable work, payment routed to an entity other than the contracted party, or scope that expands quietly after onboarding.",
        "less": "Consultants who genuinely understand a planning system are a legitimate and common expense; success-linked fees exist in many honest commercial arrangements; and a one-paragraph scope is often just poor drafting. A detailed deliverable schedule, disclosed relationships and cascaded anti-bribery obligations address most of it."
      }
    ]
  },
  {
    "id": "lifecycle",
    "label": "Lifecycle",
    "blurb": "A file that was right at signing can be wrong three years in — these signals concern events during the relationship, and how they are detected.",
    "signals": [
      {
        "signal": "The tenant has been acquired, but the lease is in the same company name and nothing on the record changed.",
        "why": "The legal entity is unchanged while its owners and controllers are new. The question is whether the current diligence describes people who no longer control the counterparty — and by what route the change was meant to surface.",
        "more": "The change came to light only when the file was next looked at rather than through a notification route; the new owners have not been screened; or trading or payment behaviour shifted around the acquisition. If the detection route failed once, it is a control question rather than a single-file correction.",
        "less": "Acquisitions are ordinary commercial events. A share sale is usually not an assignment, so no consent provision would have been engaged and the counterparty may have had no obligation to notify. Prompt disclosure, a screened new owner set and a stable payment record resolve it."
      },
      {
        "signal": "The unit is sub-let, or the lease assigned, shortly after it was granted.",
        "why": "It places a party into the space who has not been diligenced. The question is who the occupier now is, and why the arrangement was structured this way rather than contracting directly.",
        "more": "The sub-letting was not disclosed, follows immediately on completion, or the original counterparty never trades from the unit at all.",
        "less": "Group reorganisations, concession arrangements and genuine changes of plan all produce early sub-lets. A disclosed and consented sub-letting to an identified occupier is routine estate management, and treating it as a trigger for diligence is the point — not treating it as an allegation."
      },
      {
        "signal": "Reported turnover moves in a way the available trading picture does not support.",
        "why": "Where rent has a turnover element — a sector concept, with the percentage, threshold and audit rights depending entirely on the lease — part of the relationship depends on data the tenant reports. The question is how sales are recorded and what evidence supports them.",
        "more": "The movement persists after ordinary explanations have been tested, the reporting basis cannot be evidenced, or the direction of the movement runs against the counterparty's own financial interest under the lease, which removes the obvious commercial motive.",
        "less": "Online orders attributed to a store, a new product line, a strong season, a change in reporting basis or a straightforward error explain most movements. Neighbouring stores are not a reliable control group. An unexplained figure is context that justifies a question; it is not proof of laundering or fraud."
      },
      {
        "signal": "The same unit turns over operators repeatedly, or one counterparty takes several units with no apparent business reason.",
        "why": "It asks whether the pattern makes commercial sense across the portfolio, rather than whether any individual letting does. Patterns are only visible above the single file.",
        "more": "Short occupations that end without insolvency, connected parties standing behind successive operators, or units taken and never traded from.",
        "less": "Outlet retail has genuine churn: seasonal formats, pop-ups and brands testing a market all produce short tenures, and a unit in a weaker location will change hands more often. A multi-unit operator with a coherent brand portfolio is a normal and often desirable counterparty."
      },
      {
        "signal": "The file reaches the analyst after commercial commitment, with a short deadline attached.",
        "why": "It asks where the checks sit in the sequence of the deal. Urgency changes prioritisation; it does not change the standard, and an unresolved question does not resolve because a date moved.",
        "more": "The pattern repeats across cases, which makes it a process finding rather than a case problem; or the deadline is being used, perhaps unintentionally, to compress identity and screening work, which is not the part that proportionality can reduce.",
        "less": "Commercial deadlines are real and the business is not being unreasonable in raising them. Depth can legitimately be proportionate to a short-term letting rather than a long lease. Much of the work can also run in parallel rather than in sequence. And most delay is waiting for a document rather than analysing it, so the fix is usually asking for exactly the right thing first time."
      }
    ]
  }
]
