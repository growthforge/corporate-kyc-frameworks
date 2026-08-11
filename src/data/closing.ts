/** The closing screen. It ends the walkthrough on the reasoning chain and is explicit
 *  about what this was built from — public material and the published role, nothing more. */
export const CLOSING = {
  eyebrow: '09 · Role alignment & close',
  title: 'What this was built from, and what it shows',

  basis:
    'Everything here comes from three places: McArthurGlen\u2019s current public material, the published role description, and current UK regulation and regulator guidance. Where something is not public \u2014 internal systems, thresholds, approval routes, the real trigger list \u2014 it is left out rather than guessed at.',

  chain: {
    t: 'The reasoning the framework follows',
    steps: [
      { k: 'Business understanding', d: 'Who the counterparties actually are, and which of them is the contracting entity.' },
      { k: 'Ownership and control', d: 'Traced separately, because they are different questions with different tests.' },
      { k: 'Evidence discipline', d: 'What is established, what is missing, and what specifically would close it.' },
      { k: 'Proportionate judgement', d: 'Four decision forms, not two. Complexity is not suspicion and high risk is not refusal.' },
      { k: 'A reviewable decision', d: 'Recorded so a different reader reaches the same conclusion later.' },
    ],
  },

  limits: {
    t: 'What it deliberately does not do',
    items: [
      'It does not state whether any McArthurGlen entity falls inside a regulatory perimeter. That needs the entity map, the contracts and internal legal analysis.',
      'It does not describe McArthurGlen\u2019s processes, systems, thresholds or approval authorities, because none of those are public.',
      'It does not use a real counterparty anywhere. Every scenario is illustrative.',
      'Where current guidance has moved \u2014 the commercial-landlord position, the sterling threshold \u2014 the current position is used rather than the older shortcut.',
    ],
  },

  close:
    'The framework is the medium. What it is meant to show is how the thinking connects: from the business, through the entity and its ownership, to evidence, to a decision someone else can review.',
} as const
