export interface OperatingLayerData {
  id: string
  letter: string
  label: string
  summary: string
  items: string[]
  what: string
  good: string
  judgement: string
}

export const OPERATING_MODEL: {
  title: string
  intro: string
  layers: OperatingLayerData[]
} = {
  "title": "Role responsibilities translated into an operating model",
  "intro": "This reads the published KYC Analyst posting as four layers of work rather than a list of bullets. It is an analytical translation of what the advertised responsibilities imply — not a description of McArthurGlen's internal operating model, systems, thresholds or workflows, none of which are public.",
  "layers": [
    {
      "id": "layer-a",
      "letter": "A",
      "label": "Operational KYC",
      "summary": "Casework — the files the central team completes or supports itself.",
      "items": [
        "CDD on corporate counterparties",
        "EDD on higher-risk entity types",
        "Sanctions, PEP and adverse media alert investigation",
        "Onboarding diligence completed before legal commitment",
        "Periodic review on a risk-driven cycle",
        "Event-driven review on assignment, sub-letting or change of control"
      ],
      "what": "Direct due diligence: establishing which legal entity is contracting, mapping ownership through to natural persons, corroborating what the business actually is, screening the full connected set — including guarantors — and resolving what the screening returns. The public posting describes this role's operational KYC checks as first-line defence work.",
      "good": "The contracting entity is settled before the brand is discussed, because in retail the name above the door is frequently not the name on the lease. The ownership chart is built from source records rather than accepted from the counterparty, and the conclusion lands before the agreement is signed rather than after fit-out.",
      "judgement": "Judgement enters in naming the specific risk and then choosing evidence that answers that question, rather than collecting more documents of the same kind. Layering is normal in real estate financing, so complexity is not suspicion; PEP status triggers enhanced measures rather than refusal; a credible sanctions concern stops being a risk rating at all and goes up immediately."
    },
    {
      "id": "layer-b",
      "letter": "B",
      "label": "Review & Quality",
      "summary": "A second look at work performed elsewhere in the group, and at the quality of the reasoning inside it.",
      "items": [
        "Review of KYC completed by business units",
        "Approval where that authority is assigned",
        "Quality control checks on assigned cases",
        "Monitoring and quality assurance activity",
        "Rationale quality, not just field completeness",
        "Evidence sufficiency and independence of source"
      ],
      "what": "A review layer sitting over files prepared by relevant business units: checking them, approving where that authority has been assigned, and running quality control, monitoring and quality assurance across the output.",
      "good": "The reviewer tests whether the reasoning holds rather than whether the boxes are filled — whether the entity identified is the one contracting, whether the evidence relied on came from a source independent of the counterparty, and whether the recorded rationale would lead a different reader to the same conclusion two years later.",
      "judgement": "Reviewing someone else's file is a different skill from producing one, and the judgement is in separating a genuine control weakness from a stylistic preference. The second judgement is scope: whether a gap is one file's problem or a pattern that belongs in the framework layer."
    },
    {
      "id": "layer-c",
      "letter": "C",
      "label": "Regional Coordination",
      "summary": "Holding one standard across a footprint of 21 destinations in eight countries.",
      "items": [
        "Consistency of the review process across regions",
        "Obtaining and clarifying information from stakeholders and third parties",
        "Workload visibility and progress tracking",
        "Shared mailbox and request intake",
        "Multi-jurisdiction evidence and register-access differences",
        "Stakeholder communication and knowledge sharing"
      ],
      "what": "Coordination across regional locations so the same review process is applied in each, and so information requests, workload and progress stay visible rather than sitting in individual inboxes. The footprint spans several distinct legal environments, which is what makes consistency an active task rather than a default.",
      "good": "The standard stays constant while the evidence available varies. A written evidence hierarchy — preferred source, acceptable alternative, and what happens when neither exists — keeps that variation deliberate, and sampling by market surfaces drift where it starts rather than after it has spread.",
      "judgement": "The recurring call is whether a local difference is a legitimate evidence constraint or a quietly lowered standard. Accepting a weaker evidence base is a documented policy position, not something an individual reviewer settles case by case; urgency changes prioritisation, not the standard applied."
    },
    {
      "id": "layer-d",
      "letter": "D",
      "label": "Change / Framework Work",
      "summary": "The work that changes how the other three layers operate.",
      "items": [
        "Drafting and maintaining KYC procedures",
        "Contributing to policy development",
        "Supporting AML/KYC project initiatives",
        "Process standardisation and shared templates",
        "Management information and performance reporting",
        "Regulatory change: applicability, gap analysis, implementation, testing"
      ],
      "what": "Work on the framework itself rather than on individual files — procedures, policy contribution, project support, standardisation of repeated tasks, and reporting on KYC activity and performance.",
      "good": "Regulatory change is traced from the official source to its effective date, to which entity in which capacity it affects, to a written gap analysis and actions with named owners, and is then tested in sampled files. Decisions that something does not apply are recorded with reasons, since that is the only way to show the question was considered at all.",
      "judgement": "The analyst drafts and proposes; adopting a group position sits above the role as the posting describes it. The finer judgement is recognising when a repeated friction in casework is a framework defect worth raising rather than a file to be quietly corrected — silent fixes remove the evidence that anything was found."
    }
  ]
}
