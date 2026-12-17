// Auto-extracted from verified PM Quest & PdM Quest v2.4 data layer
// Contains all 7 live industry projects, Kanban boards, RICE labs,
// Stakeholder Arena scenarios, 16-topic assessments & 5-stage simulations.

const QUOTES = [
  "If every story is 'critical' priority, then nothing is critical.",
  "Sprint velocity is a measure, not a target. Don't game it.",
  "Fall in love with the problem, not the solution.",
  "Great PMs don't just say no—they frame trade-offs with data.",
  "A roadmap is a prototype for your strategy, not a binding contract."
];

const PM_PROJECTS = [
  { id: 'novamart', name: 'NovaMart E-Commerce', industry: 'Retail & E-Commerce', tag: 'Checkout & Payments', sprintGoal: 'Sprint 1 — Deliver working checkout flow with payment processing', active: true },
  { id: 'quickpay', name: 'QuickPay Banking App', industry: 'FinTech', tag: 'Fraud & Compliance', sprintGoal: 'Sprint 4 — Ship real-time fraud rules & KYC verification without checkout lag', active: true },
  { id: 'mediconnect', name: 'MediConnect Patient Portal', industry: 'HealthTech', tag: 'Telemedicine & HIPAA', sprintGoal: 'Sprint 3 — Launch HIPAA-compliant video consults & EHR sync', active: true },
  { id: 'learnhub', name: 'LearnHub LMS', industry: 'EdTech', tag: 'Exam Scaling & WCAG', sprintGoal: 'Sprint 5 — Scale live exams for 50k concurrent students & WCAG AA', active: true },
  { id: 'streamverse', name: 'StreamVerse Platform', industry: 'Media & Streaming', tag: 'Global CDN Scaling', sprintGoal: 'Coming Soon', active: false },
  { id: 'wanderbook', name: 'WanderBook Travel App', industry: 'TravelTech', tag: 'Multi-Currency Booking', sprintGoal: 'Coming Soon', active: false }
];

const PDM_PROJECTS = [
  { id: 'fitpulse', name: 'FitPulse Fitness App', industry: 'Consumer Health', tag: 'Habit & Retention', active: true },
  { id: 'flowstate', name: 'FlowState Focus App', industry: 'B2B / PLG SaaS', tag: 'Pricing & Enterprise NRR', active: true },
  { id: 'greentrack', name: 'GreenTrack Carbon App', industry: 'Climate Tech / ESG', tag: '0-to-1 Discovery & CSRD', active: true },
  { id: 'nestcircle', name: 'NestCircle Social Platform', industry: 'Consumer Social', tag: 'Community Loops', active: false }
];

const PM_CHARACTERS = [
  { id: 'sarah', name: 'Sarah Chen', role: 'Executive Sponsor / Client', zone: 'MEETING ROOM', initials: 'SC', color: 'bg-rose-500', bio: 'Drives commercial launch targets and executive expectations. Pushes hard on dates unless trade-offs are framed clearly.' },
  { id: 'priya', name: 'Priya Patel', role: 'Product Owner', zone: 'PO CORNER', initials: 'PP', color: 'bg-indigo-500', bio: 'Owns the product vision, compliance needs, and backlog stack-ranking across business units.' },
  { id: 'david', name: 'David Kim', role: 'Scrum Master', zone: 'MEETING ROOM', initials: 'DK', color: 'bg-emerald-500', bio: 'Coaches the team on Scrum ceremonies, WIP discipline, retrospectives, and blocker removal.' },
  { id: 'marcus', name: 'Marcus Vance', role: 'Tech Lead', zone: 'DEV ZONE', initials: 'MV', color: 'bg-amber-500', bio: 'Architects core backend APIs, scaling, and security. Flags hidden technical debt and risky shortcuts early.' },
  { id: 'elena', name: 'Elena Brooks', role: 'QA & Compliance Lead', zone: 'QA LAB', initials: 'EB', color: 'bg-cyan-500', bio: 'Guards production reliability, regulatory edge cases, accessibility, and regression coverage.' }
];

const PDM_CHARACTERS = [
  { id: 'james', name: 'James Park', role: 'UX Researcher', zone: 'RESEARCH LAB', initials: 'JP', color: 'bg-violet-500', bio: 'Leads qualitative user interviews, usability testing, and JTBD discovery across customer segments.' },
  { id: 'mike', name: 'Mike Chen', role: 'End User / Buyer Persona', zone: 'RESEARCH LAB', initials: 'MC', color: 'bg-sky-500', bio: 'Represents the voice of the real user experiencing friction, switching costs, and day-to-day workflows.' },
  { id: 'elena_m', name: 'Elena Martinez', role: 'CEO', zone: 'WAR ROOM', initials: 'EM', color: 'bg-rose-500', bio: 'Focused on ARR, retention, Series A/B milestones, and category positioning.' },
  { id: 'sofia', name: 'Sofia Rossi', role: 'Data Scientist', zone: 'DATA CAVE', initials: 'SR', color: 'bg-emerald-500', bio: 'Analyzes funnel drop-off, cohort retention, pricing elasticity, and A/B test rigor.' },
  { id: 'liam', name: 'Liam O\'Connor', role: 'Growth & GTM Lead', zone: 'GROWTH HUB', initials: 'LO', color: 'bg-amber-500', bio: 'Drives acquisition loops, PLG activation, referral mechanics, and launch messaging.' }
];

// =========================================================================
// PM LEVELS BY PROJECT
// =========================================================================
const PM_LEVELS_NOVAMART = [
  {
    id: 1, title: 'The Client Brief', short: 'Client Brief', characterId: 'sarah', zone: 'MEETING ROOM', xpReward: 120,
    guide: { objective: 'Align on NovaMart\'s MVP checkout scope without over-promising.', framework: 'MoSCoW Prioritization & Stakeholder Alignment', tips: ['Clarify business outcomes before committing to dates.', 'Separate Must-Have launch criteria from Nice-to-Haves.'] },
    steps: [
      {
        speaker: 'Sarah Chen', role: 'VP of Retail (NovaMart)',
        text: 'Welcome aboard! NovaMart needs the new checkout flow live in 6 weeks. We want Apple Pay, crypto checkout, loyalty points, and one-click reordering all in Sprint 1. Can you guarantee everything?',
        choices: [
          { id: 'A', text: 'Propose defining a clear MVP first—core card & wallet checkout for launch, then phase loyalty and crypto into later sprints.', pts: 25, xp: 50, quality: 'good', feedback: 'Strong PM move! Setting realistic scope boundaries early protects delivery quality and builds long-term stakeholder trust.', metrics: { stakeholder: 8, morale: 10, budget: 8, time: 10 } },
          { id: 'B', text: 'Say yes to everything immediately to keep Sarah happy, then figure out overtime with the developers later.', pts: 5, xp: 15, quality: 'bad', feedback: 'Over-promising creates hidden schedule risk and burns out the engineering team.', metrics: { stakeholder: 2, morale: -15, budget: -10, time: -15 } },
          { id: 'C', text: 'Refuse all extras and tell Sarah the team only builds what engineering decides is feasible.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Protecting capacity matters, but dismissing business goals damages partnership. Frame trade-offs collaboratively.', metrics: { stakeholder: -10, morale: 4, budget: 4, time: 5 } }
        ]
      },
      {
        speaker: 'David Kim', role: 'Scrum Master',
        text: 'Sarah also asked how she\'ll track progress. Should we send daily 2-page status spreadsheets or invite her to bi-weekly Sprint Reviews?',
        choices: [
          { id: 'A', text: 'Invite her to bi-weekly Sprint Reviews to inspect working software, plus a concise weekly risk/milestone digest.', pts: 25, xp: 70, quality: 'good', feedback: 'Excellent balance! Working software in Sprint Reviews beats heavy status paperwork while keeping executives informed.', metrics: { stakeholder: 10, morale: 8, budget: 5, time: 10 } },
          { id: 'B', text: 'Commit to daily 2-page manual reports so she never has to attend a meeting.', pts: 10, xp: 25, quality: 'bad', feedback: 'Heavy daily reporting drains PM time and hides real product feedback until too late.', metrics: { stakeholder: 4, morale: -5, budget: -5, time: -12 } },
          { id: 'C', text: 'Tell her to wait until Week 6 for a big reveal demo.', pts: 5, xp: 15, quality: 'bad', feedback: 'Waiting until launch removes Agile feedback loops and maximizes surprise rejection risk.', metrics: { stakeholder: -15, morale: 0, budget: -5, time: 2 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Documentation Sprint', short: 'Docs Sprint', characterId: 'priya', zone: 'PO CORNER', xpReward: 120,
    guide: { objective: 'Write crisp, testable user stories with clear Acceptance Criteria.', framework: 'INVEST Criteria & Given-When-Then', tips: ['Every user story should specify Who, What, and Why.', 'Clear Acceptance Criteria prevent mid-sprint rework between Dev and QA.'] },
    steps: [
      {
        speaker: 'Priya Patel', role: 'Product Owner',
        text: 'Our top ticket just says "Build payment page." Engineering says it\'s too vague to estimate. How should we refine it?',
        choices: [
          { id: 'A', text: 'Split it into small INVEST stories (Card Entry, Payment Validation, Order Confirmation) with Given-When-Then acceptance criteria.', pts: 25, xp: 60, quality: 'good', feedback: 'Spot on! Small vertical slices with testable criteria make estimation accurate and unblock QA immediately.', metrics: { stakeholder: 8, morale: 10, budget: 6, time: 8 } },
          { id: 'B', text: 'Write a 40-page Waterfall functional specification before anyone writes a line of code.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Big Upfront Design slows learning and quickly goes stale.', metrics: { stakeholder: 2, morale: -8, budget: -6, time: -10 } },
          { id: 'C', text: 'Tell developers to just code what makes sense and we\'ll adjust during QA.', pts: 5, xp: 15, quality: 'bad', feedback: 'Ambiguity guarantees rework, missed edge cases, and Dev-QA friction.', metrics: { stakeholder: -8, morale: -10, budget: -10, time: -10 } }
        ]
      },
      {
        speaker: 'Elena Brooks', role: 'QA Lead',
        text: 'Should we include payment failure edge cases (declined card, timeout, duplicate charge protection) in the story\'s Definition of Done?',
        choices: [
          { id: 'A', text: 'Yes—make error handling, automated tests, and idempotency checks explicit acceptance criteria.', pts: 25, xp: 60, quality: 'good', feedback: 'Great call! Baking quality into Acceptance Criteria prevents costly production incidents.', metrics: { stakeholder: 8, morale: 8, budget: 8, time: 6 } },
          { id: 'B', text: 'Skip error states for Sprint 1 and log them as low-priority bugs after launch.', pts: 5, xp: 15, quality: 'bad', feedback: 'Payment bugs directly destroy customer trust and revenue.', metrics: { stakeholder: -12, morale: -6, budget: -12, time: 4 } },
          { id: 'C', text: 'Leave it up to QA to manually click around after code freeze.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Relying only on late manual testing creates bottlenecks and misses race conditions.', metrics: { stakeholder: -2, morale: -4, budget: -4, time: -6 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'Backlog Forge', short: 'Backlog Forge', characterId: 'priya', zone: 'PO CORNER', xpReward: 130,
    guide: { objective: 'Prioritize the product backlog and resolve conflicting stakeholder requests.', framework: 'Value vs. Effort & Cost of Delay', tips: ['Stack-rank items strictly—no two items can both be #1.', 'Use Cost of Delay and launch blockers to resolve conflicts.'] },
    steps: [
      {
        speaker: 'Priya Patel', role: 'Product Owner',
        text: 'Marketing wants a promo code banner, Legal requires GDPR consent checkboxes, and Dev needs a PCI token refactor. All three are marked "Critical." What goes first?',
        choices: [
          { id: 'A', text: 'Prioritize Legal/PCI compliance first (launch blocker), then the promo banner if capacity permits, using explicit stack ranking.', pts: 25, xp: 65, quality: 'good', feedback: 'Smart sequencing! Compliance and security blockers have the highest Cost of Delay.', metrics: { stakeholder: 6, morale: 8, budget: 8, time: 8 } },
          { id: 'B', text: 'Start all three in parallel so every department sees progress immediately.', pts: 5, xp: 20, quality: 'bad', feedback: 'Context switching balloons WIP and often causes all three items to miss the sprint deadline.', metrics: { stakeholder: -4, morale: -10, budget: -6, time: -12 } },
          { id: 'C', text: 'Build Marketing\'s promo banner first because it\'s the most visible on the homepage.', pts: 10, xp: 25, quality: 'bad', feedback: 'A shiny banner doesn\'t help if Legal blocks checkout launch on release day.', metrics: { stakeholder: -8, morale: -4, budget: -4, time: -6 } }
        ]
      },
      {
        speaker: 'Marcus Vance', role: 'Tech Lead',
        text: 'How should the team estimate the backlog items for Sprint 1?',
        choices: [
          { id: 'A', text: 'Run Planning Poker with relative Story Points so the whole team surfaces hidden complexity together.', pts: 25, xp: 65, quality: 'good', feedback: 'Planning Poker encourages discussion around edge cases rather than anchoring on one person\'s guess.', metrics: { stakeholder: 6, morale: 10, budget: 6, time: 8 } },
          { id: 'B', text: 'Estimate all tickets yourself as PM in exact hours to save the team time.', pts: 5, xp: 15, quality: 'bad', feedback: 'The people doing the work must own the estimates.', metrics: { stakeholder: -2, morale: -12, budget: -4, time: -8 } },
          { id: 'C', text: 'Skip estimation completely and just pull tickets until the sprint ends.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Without sizing or throughput data, you cannot forecast release dates reliably.', metrics: { stakeholder: -6, morale: 2, budget: -2, time: -4 } }
        ]
      }
    ]
  },
  {
    id: 4, title: 'Sprint Zero', short: 'Sprint Zero', characterId: 'marcus', zone: 'DEV ZONE', xpReward: 130,
    guide: { objective: 'Set up environments and Sprint 1 capacity realistically.', framework: 'Capacity Planning & WIP Limits', tips: ['Account for PTO and meetings—never plan at 100% theoretical hours.', 'Practice WIP limits directly on the Sprint Board tab.'] },
    steps: [
      {
        speaker: 'Marcus Vance', role: 'Tech Lead',
        text: 'Our staging environment isn\'t wired to the payment sandbox yet, and one backend dev is on PTO for 3 days. Should we still commit to 40 story points?',
        choices: [
          { id: 'A', text: 'Adjust Sprint 1 capacity for PTO and include a time-boxed enabler story for the payment sandbox.', pts: 25, xp: 65, quality: 'good', feedback: 'Realistic capacity planning + explicit infrastructure enablers create a sustainable cadence.', metrics: { stakeholder: 6, morale: 12, budget: 6, time: 10 } },
          { id: 'B', text: 'Keep the 40-point commitment and ask the team to work Saturday if needed.', pts: 5, xp: 15, quality: 'bad', feedback: 'Planning overtime on Day 1 destroys morale and increases defect rates.', metrics: { stakeholder: 2, morale: -15, budget: -6, time: -8 } },
          { id: 'C', text: 'Delay Sprint 1 by two full weeks until every architecture diagram is perfected.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Excessive Sprint Zero delays value delivery. Keep setup lean.', metrics: { stakeholder: -10, morale: 2, budget: -8, time: -10 } }
        ]
      },
      {
        speaker: 'David Kim', role: 'Scrum Master',
        text: 'What WIP limit rule should we agree on for our Sprint Board?',
        choices: [
          { id: 'A', text: 'Cap "In Progress" and "In Review" columns so the team finishes started work before pulling new tickets.', pts: 25, xp: 65, quality: 'good', feedback: 'Stop starting, start finishing! WIP limits expose bottlenecks fast and cut cycle time.', metrics: { stakeholder: 8, morale: 8, budget: 6, time: 10 } },
          { id: 'B', text: 'Remove all WIP limits so everyone always looks busy with 4–5 tickets open.', pts: 5, xp: 15, quality: 'bad', feedback: 'High utilization without flow creates huge queues in QA.', metrics: { stakeholder: -4, morale: -8, budget: -4, time: -10 } },
          { id: 'C', text: 'Only enforce WIP limits on the last two days of the sprint.', pts: 10, xp: 25, quality: 'neutral', feedback: 'By Day 8 it\'s usually too late to clear a QA pileup.', metrics: { stakeholder: 0, morale: -2, budget: 0, time: -4 } }
        ]
      }
    ]
  },
  {
    id: 5, title: 'In the Trenches', short: 'In Trenches', characterId: 'marcus', zone: 'DEV ZONE', xpReward: 140,
    guide: { objective: 'Handle mid-sprint scope creep and a vendor blocker.', framework: 'Change Control & Blocker Escalation', tips: ['Protect the active sprint goal from unvetted mid-sprint injections.', 'Swarm on blockers instead of letting tickets sit idle.'] },
    steps: [
      {
        speaker: 'Sarah Chen', role: 'VP of Retail',
        text: 'Mid-sprint urgent request! A competitor just launched a "Buy Now, Pay Later" badge. Can we drop it into Sprint 1 right now?',
        choices: [
          { id: 'A', text: 'Log it at the top of the Product Backlog for Sprint 2—or if truly urgent, agree with Priya on an equal-sized item to swap out.', pts: 25, xp: 70, quality: 'good', feedback: 'Textbook Agile scope management! Adding work without trade-offs breaks the sprint goal.', metrics: { stakeholder: 8, morale: 12, budget: 6, time: 10 } },
          { id: 'B', text: 'Quietly add it to Marcus\'s queue without removing anything else.', pts: 5, xp: 15, quality: 'bad', feedback: 'Silent scope creep erodes trust and almost always causes missed commitments.', metrics: { stakeholder: -4, morale: -15, budget: -8, time: -12 } },
          { id: 'C', text: 'Ignore Sarah\'s message until the sprint ends.', pts: 5, xp: 15, quality: 'bad', feedback: 'Going dark creates frustration and escalation. Always acknowledge quickly and frame options.', metrics: { stakeholder: -12, morale: 0, budget: 0, time: 0 } }
        ]
      },
      {
        speaker: 'Elena Brooks', role: 'QA Lead',
        text: 'Our payment gateway API key hasn\'t been provisioned by the vendor for 48 hours. Three stories are stuck in "In Review."',
        choices: [
          { id: 'A', text: 'Escalate directly to the vendor rep today while unblocking QA with a mocked sandbox response for UI/validation tests.', pts: 25, xp: 70, quality: 'good', feedback: 'Proactive blocker removal + parallel mocking keeps delivery flowing.', metrics: { stakeholder: 8, morale: 10, budget: 6, time: 12 } },
          { id: 'B', text: 'Wait another 3 days and mention it at next week\'s Sprint Review.', pts: 5, xp: 15, quality: 'bad', feedback: 'Letting a 48-hour blocker sit unescalated turns a hiccup into a blown sprint.', metrics: { stakeholder: -10, morale: -8, budget: -6, time: -14 } },
          { id: 'C', text: 'Mark the 3 stories "Done" anyway and test them in production.', pts: 0, xp: 10, quality: 'bad', feedback: 'Violating Definition of Done on payment code risks outages and financial loss.', metrics: { stakeholder: -15, morale: -10, budget: -15, time: -5 } }
        ]
      }
    ]
  },
  {
    id: 6, title: 'The Demo', short: 'The Demo', characterId: 'elena', zone: 'QA LAB', xpReward: 140,
    guide: { objective: 'Run an effective Sprint Review focused on working software.', framework: 'Sprint Review Best Practices', tips: ['Demo only items that meet the Definition of Done.', 'Treat stakeholder feedback as backlog input.'] },
    steps: [
      {
        speaker: 'Elena Brooks', role: 'QA Lead',
        text: 'Ten minutes before the Sprint Review, we found a minor visual bug on the order receipt email, while the core card payment flow passed 100%. What should we demo?',
        choices: [
          { id: 'A', text: 'Demo the fully Done checkout flow live, transparently note the receipt formatting bug, and show the fix already queued.', pts: 25, xp: 70, quality: 'good', feedback: 'Transparency builds executive credibility! Demoing real working software beats hiding behind slides.', metrics: { stakeholder: 12, morale: 10, budget: 4, time: 8 } },
          { id: 'B', text: 'Cancel the Sprint Review until every pixel is spotless.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Canceling reviews breaks cadence and delays valuable stakeholder feedback.', metrics: { stakeholder: -8, morale: -4, budget: 0, time: -6 } },
          { id: 'C', text: 'Show static Figma mockups instead of the live staging build so nobody notices.', pts: 5, xp: 15, quality: 'bad', feedback: 'Fake demos hide real integration risks and erode trust.', metrics: { stakeholder: -14, morale: -6, budget: -4, time: -4 } }
        ]
      },
      {
        speaker: 'Sarah Chen', role: 'VP of Retail',
        text: 'The checkout flow is fast! One request: could we show estimated delivery dates right inside the cart summary?',
        choices: [
          { id: 'A', text: 'Capture it as a new backlog item with Priya, estimate impact, and prioritize it against Sprint 2 goals.', pts: 25, xp: 70, quality: 'good', feedback: 'Exact purpose of a Sprint Review—inspect working software and adapt the backlog.', metrics: { stakeholder: 10, morale: 8, budget: 6, time: 6 } },
          { id: 'B', text: 'Tell her no—requirements were locked during Level 1.', pts: 5, xp: 15, quality: 'bad', feedback: 'Agile welcomes changing requirements when they add clear customer value.', metrics: { stakeholder: -12, morale: 0, budget: 0, time: 2 } },
          { id: 'C', text: 'Promise it will be live by tomorrow afternoon.', pts: 5, xp: 15, quality: 'bad', feedback: 'Never commit to unestimated work on the spot without checking engineering.', metrics: { stakeholder: 2, morale: -12, budget: -6, time: -10 } }
        ]
      }
    ]
  },
  {
    id: 7, title: 'Reflect & Adapt', short: 'Retrospective', characterId: 'david', zone: 'MEETING ROOM', xpReward: 150,
    guide: { objective: 'Lead a blameless Sprint Retrospective with owned actions.', framework: 'Psychological Safety & Actionable Retros', tips: ['Focus on systems and processes, never blaming individuals.', 'Pick 1–2 owned action items instead of 15 vague ones.'] },
    steps: [
      {
        speaker: 'David Kim', role: 'Scrum Master',
        text: 'During the Retro, Marcus says QA took too long on the last two days, and Elena replies that Dev dumped 6 PRs on Thursday afternoon. Tension is rising.',
        choices: [
          { id: 'A', text: 'Reframe it around process: review cycle-time data together and agree on smaller PRs + earlier QA handoffs next sprint.', pts: 25, xp: 75, quality: 'good', feedback: 'Excellent facilitation! Focusing on workflow handoffs preserves psychological safety and fixes the root cause.', metrics: { stakeholder: 6, morale: 15, budget: 4, time: 10 } },
          { id: 'B', text: 'Side with Dev and ask QA to work faster next sprint.', pts: 5, xp: 15, quality: 'bad', feedback: 'Taking sides kills psychological safety and ignores batch-size bottlenecks.', metrics: { stakeholder: 0, morale: -15, budget: -4, time: -6 } },
          { id: 'C', text: 'End the retrospective early to avoid awkwardness.', pts: 5, xp: 15, quality: 'bad', feedback: 'Avoiding healthy conflict leaves bottlenecks unresolved.', metrics: { stakeholder: -2, morale: -10, budget: 0, time: -6 } }
        ]
      },
      {
        speaker: 'David Kim', role: 'Scrum Master',
        text: 'The team brainstormed 14 improvement ideas. How should we close the retro?',
        choices: [
          { id: 'A', text: 'Dot-vote to select the top 2 highest-impact actions, assign clear owners, and track them in Sprint 2.', pts: 25, xp: 75, quality: 'good', feedback: 'Focused, owned experiments actually get done.', metrics: { stakeholder: 6, morale: 12, budget: 6, time: 10 } },
          { id: 'B', text: 'Try to implement all 14 process changes simultaneously next Monday.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Changing everything at once overwhelms the team.', metrics: { stakeholder: 0, morale: -6, budget: -2, time: -8 } },
          { id: 'C', text: 'Save the notes in a wiki folder without assigning owners.', pts: 5, xp: 15, quality: 'bad', feedback: 'Unowned action items are retro theater.', metrics: { stakeholder: 0, morale: -10, budget: 0, time: -4 } }
        ]
      }
    ]
  },
  {
    id: 8, title: 'Ship It!', short: 'Ship It!', characterId: 'sarah', zone: 'MEETING ROOM', xpReward: 160,
    guide: { objective: 'Execute a low-risk production rollout with monitoring and rollback readiness.', framework: 'Canary Release & Hypercare', tips: ['Pair launches with real-time telemetry and rollback triggers.', 'Close projects with metrics handoff and team recognition.'] },
    steps: [
      {
        speaker: 'Marcus Vance', role: 'Tech Lead',
        text: 'All release checks are green! How should we roll out the new NovaMart checkout to 100% of shoppers?',
        choices: [
          { id: 'A', text: 'Use a staged canary rollout (10% -> 50% -> 100%) while monitoring payment success rate, latency, and rollback triggers.', pts: 25, xp: 80, quality: 'good', feedback: 'World-class release management! Staged rollouts contain blast radius.', metrics: { stakeholder: 12, morale: 10, budget: 10, time: 10 } },
          { id: 'B', text: 'Flip 100% of traffic on Friday at 5:00 PM and log off for the weekend.', pts: 0, xp: 15, quality: 'bad', feedback: 'Big-bang Friday deploys without monitoring invite weekend outages.', metrics: { stakeholder: -15, morale: -12, budget: -12, time: -10 } },
          { id: 'C', text: 'Delay launch another month just in case an unknown edge case exists.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Zero-risk perfectionism misses the commercial window.', metrics: { stakeholder: -10, morale: -4, budget: -10, time: -12 } }
        ]
      },
      {
        speaker: 'Sarah Chen', role: 'VP of Retail',
        text: 'Conversion is up 14% and payment errors dropped to 0.2%! What\'s your final step to close out the project cleanly?',
        choices: [
          { id: 'A', text: 'Share the launch metrics report, transition hypercare runbooks to support, and hold a team celebration + lessons-learned review.', pts: 25, xp: 80, quality: 'good', feedback: 'Complete PM execution—closing the loop on impact, operations, and team recognition!', metrics: { stakeholder: 15, morale: 15, budget: 10, time: 10 } },
          { id: 'B', text: 'Immediately move everyone to the next project without documenting anything.', pts: 10, xp: 30, quality: 'neutral', feedback: 'Skipping handoff leaves support unprepared.', metrics: { stakeholder: 2, morale: -8, budget: -2, time: 4 } },
          { id: 'C', text: 'Turn off monitoring alerts now that launch day succeeded.', pts: 5, xp: 15, quality: 'bad', feedback: 'Keep observability active—post-launch regressions often appear as traffic shifts.', metrics: { stakeholder: -10, morale: -4, budget: -8, time: 0 } }
        ]
      }
    ]
  }
];

const PM_LEVELS_QUICKPAY = [
  {
    id: 1, title: 'Regulatory Audit Scope', short: 'Compliance', characterId: 'sarah', zone: 'MEETING ROOM', xpReward: 130,
    guide: { objective: 'Balance mandatory banking compliance deadlines against growth features.', framework: 'Regulatory Risk Matrix & Critical Path', tips: ['Non-negotiable regulatory deadlines must be protected on the critical path.', 'De-risk audit dependencies early with written sign-offs.'] },
    steps: [
      {
        speaker: 'Sarah Chen', role: 'Chief Risk Officer (QuickPay)',
        text: 'Our central bank KYC audit is in 5 weeks. Growth wants a referral wallet live first, but Compliance says unverified payouts will trigger heavy fines. How do you sequence Sprint 4?',
        choices: [
          { id: 'A', text: 'Lock KYC audit requirements as P0 on the critical path, confirm exact audit pass criteria in writing, and defer the referral wallet to Sprint 5.', pts: 25, xp: 65, quality: 'good', feedback: 'Decisive FinTech PM leadership! Regulatory fines or license suspension outweigh short-term acquisition perks.', metrics: { stakeholder: 10, morale: 8, budget: 12, time: 10 } },
          { id: 'B', text: 'Split the team 50/50 so both KYC and referrals are half-finished before the audit.', pts: 5, xp: 15, quality: 'bad', feedback: 'Half-finished compliance fails an audit just like zero compliance.', metrics: { stakeholder: -10, morale: -10, budget: -12, time: -10 } },
          { id: 'C', text: 'Ship referrals first and ask auditors for an informal extension later.', pts: 0, xp: 10, quality: 'bad', feedback: 'Banking regulators rarely grant informal extensions for avoidable scope choices.', metrics: { stakeholder: -15, morale: -6, budget: -15, time: -8 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Live Fraud Spike Crisis', short: 'Fraud Spike', characterId: 'marcus', zone: 'DEV ZONE', xpReward: 140,
    guide: { objective: 'Coordinate an incident response without breaking legitimate customer transfers.', framework: 'Incident Command & False-Positive Trade-offs', tips: ['Measure both fraud loss and legitimate customer block rate.', 'Deploy targeted velocity rules before blanket shutdowns.'] },
    steps: [
      {
        speaker: 'Marcus Vance', role: 'Principal Security Engineer',
        text: 'Card-testing bots hit QuickPay 20 minutes ago—chargeback risk jumped 6x! We can either shut down all instant transfers globally or deploy a targeted velocity limit + step-up OTP on high-risk BINs in 45 minutes.',
        choices: [
          { id: 'A', text: 'Deploy targeted velocity caps + step-up OTP on flagged BINs immediately, open a war-room channel, and brief Risk & Support every 30 minutes.', pts: 25, xp: 70, quality: 'good', feedback: 'Surgical incident management! Containing fraud while keeping 98% of genuine transfers alive protects both revenue and trust.', metrics: { stakeholder: 12, morale: 10, budget: 12, time: 10 } },
          { id: 'B', text: 'Shut down all QuickPay transfers for 24 hours without notifying Customer Support.', pts: 5, xp: 15, quality: 'bad', feedback: 'Blanket outages without Support readiness cause massive customer panic and social backlash.', metrics: { stakeholder: -12, morale: -8, budget: -10, time: -6 } },
          { id: 'C', text: 'Wait until tomorrow morning\'s standup to discuss fraud trends.', pts: 0, xp: 10, quality: 'bad', feedback: 'Automated fraud drains funds in minutes—never defer active financial incidents.', metrics: { stakeholder: -15, morale: -10, budget: -15, time: -10 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'KYC Vendor Outage', short: 'Vendor Risk', characterId: 'elena', zone: 'QA LAB', xpReward: 140,
    guide: { objective: 'Mitigate third-party API dependency failure with graceful degradation.', framework: 'Vendor SLA Management & Fallback Design', tips: ['Never let a single third-party outage silently drop onboarding users.', 'Design async retry queues + transparent user messaging.'] },
    steps: [
      {
        speaker: 'Elena Brooks', role: 'QA & Compliance Lead',
        text: 'Our ID-verification vendor has 18% timeout errors during peak hours, causing new QuickPay users to get stuck on a blank spinner.',
        choices: [
          { id: 'A', text: 'Implement an async verification queue with clear "Verifying in background — we\'ll notify you" UX and trigger an SLA review with the vendor.', pts: 25, xp: 70, quality: 'good', feedback: 'Strong resilience engineering! Users don\'t abandon onboarding while you hold the vendor accountable to SLAs.', metrics: { stakeholder: 10, morale: 10, budget: 8, time: 10 } },
          { id: 'B', text: 'Bypass KYC verification whenever the vendor times out so signups stay fast.', pts: 0, xp: 10, quality: 'bad', feedback: 'Skipping mandatory KYC is a severe regulatory violation.', metrics: { stakeholder: -15, morale: -8, budget: -15, time: 0 } },
          { id: 'C', text: 'Tell Support to ask users to keep refreshing the page manually.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Manual workarounds inflate support tickets and lose impatient users.', metrics: { stakeholder: -4, morale: -4, budget: -6, time: -4 } }
        ]
      }
    ]
  },
  {
    id: 4, title: 'Zero-Loss Go-Live', short: 'Bank Launch', characterId: 'priya', zone: 'PO CORNER', xpReward: 150,
    guide: { objective: 'Execute a FinTech release with reconciliation checks and instant rollback.', framework: 'Financial Reconciliation & Dual Sign-Off', tips: ['Verify ledger balance reconciliation before scaling traffic.', 'Ensure Compliance, Ops, and Eng sign off on the Go/No-Go checklist.'] },
    steps: [
      {
        speaker: 'Priya Patel', role: 'Product Owner',
        text: 'QuickPay v3 is ready for release. What is the single most critical Go/No-Go gate before ramping from 5% to 100% traffic?',
        choices: [
          { id: 'A', text: 'Automated ledger reconciliation confirming zero penny discrepancies, sub-500ms fraud-check latency, and verified one-click rollback.', pts: 25, xp: 75, quality: 'good', feedback: 'Gold-standard FinTech release discipline! Ledger integrity is non-negotiable.', metrics: { stakeholder: 12, morale: 10, budget: 12, time: 10 } },
          { id: 'B', text: 'Verify the marketing blog post is published first.', pts: 5, xp: 15, quality: 'bad', feedback: 'Never let PR dictate engineering readiness on money-movement systems.', metrics: { stakeholder: -8, morale: -8, budget: -10, time: -4 } },
          { id: 'C', text: 'Skip staged rollout because QA passed in staging.', pts: 5, xp: 15, quality: 'bad', feedback: 'Staging rarely mirrors real bank settlement rails and production traffic spikes.', metrics: { stakeholder: -10, morale: -6, budget: -10, time: -6 } }
        ]
      }
    ]
  }
];

const PM_LEVELS_MEDICONNECT = [
  {
    id: 1, title: 'HIPAA Privacy Scope', short: 'HIPAA Scope', characterId: 'priya', zone: 'PO CORNER', xpReward: 130,
    guide: { objective: 'Protect patient PHI while delivering usable telemedicine workflows.', framework: 'Privacy-by-Design & Compliance Scoping', tips: ['Treat PHI encryption and audit logs as foundational MVP stories.', 'Never leak sensitive medical data in push notifications or URLs.'] },
    steps: [
      {
        speaker: 'Priya Patel', role: 'Clinical Product Owner',
        text: 'Doctors want SMS appointment reminders that include the patient\'s diagnosis and lab summary so patients show up prepared. Legal hasn\'t reviewed it yet.',
        choices: [
          { id: 'A', text: 'Send generic SMS reminders ("You have a MediConnect visit at 3 PM") linking into the authenticated, encrypted patient portal for clinical details.', pts: 25, xp: 65, quality: 'good', feedback: 'Textbook HIPAA Privacy-by-Design! You keep patients informed without exposing PHI over unencrypted SMS.', metrics: { stakeholder: 10, morale: 10, budget: 10, time: 8 } },
          { id: 'B', text: 'Include full lab results in SMS right away to improve doctor satisfaction.', pts: 0, xp: 10, quality: 'bad', feedback: 'Sending PHI via plain SMS is a direct HIPAA breach risk.', metrics: { stakeholder: -12, morale: -8, budget: -15, time: -6 } },
          { id: 'C', text: 'Cancel all appointment reminders completely.', pts: 10, xp: 25, quality: 'neutral', feedback: 'No-show rates will spike; compliant generic reminders solve both needs.', metrics: { stakeholder: -6, morale: 0, budget: -4, time: 2 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Legacy EHR Integration Risk', short: 'EHR Sync', characterId: 'marcus', zone: 'DEV ZONE', xpReward: 140,
    guide: { objective: 'De-risk a brittle hospital EHR integration using spikes and adapters.', framework: 'Technical Spikes & Risk Burn-Down', tips: ['Time-box an integration spike early when external APIs are poorly documented.', 'Build an adapter layer to isolate legacy quirks.'] },
    steps: [
      {
        speaker: 'Marcus Vance', role: 'Tech Lead',
        text: 'The hospital\'s 15-year-old EHR system uses undocumented HL7 payloads and goes offline nightly for 2 hours. Our entire Sprint 3 depends on syncing patient charts.',
        choices: [
          { id: 'A', text: 'Run a 2-day time-boxed technical spike to validate real payloads, build a resilient retry adapter for the 2-hour window, and flag schedule risk to the sponsor now.', pts: 25, xp: 70, quality: 'good', feedback: 'Proactive technical risk management! Time-boxed spikes turn unknowns into concrete delivery plans.', metrics: { stakeholder: 10, morale: 12, budget: 8, time: 12 } },
          { id: 'B', text: 'Assume the EHR works like modern REST APIs and discover issues during final week QA.', pts: 5, xp: 15, quality: 'bad', feedback: 'Deferring integration risk guarantees a late-stage slip.', metrics: { stakeholder: -12, morale: -10, budget: -10, time: -15 } },
          { id: 'C', text: 'Ask nurses to re-type patient charts manually forever.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Manual re-entry creates clinical error risk and clinician burnout.', metrics: { stakeholder: -8, morale: -4, budget: -6, time: 0 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'Clinical UAT Bottleneck', short: 'Clinical UAT', characterId: 'elena', zone: 'QA LAB', xpReward: 140,
    guide: { objective: 'Streamline User Acceptance Testing with busy doctors and nurses.', framework: 'Structured UAT & Pilot Cohorts', tips: ['Clinicians have 15-minute windows—prepare guided test scripts and pre-seeded test patients.', 'Run a pilot with 1 clinic before hospital-wide rollout.'] },
    steps: [
      {
        speaker: 'Elena Brooks', role: 'QA Lead',
        text: 'Six physicians were supposed to complete UAT this week, but zero logged in because they\'re swamped with patients and the staging setup takes 20 minutes.',
        choices: [
          { id: 'A', text: 'Pre-seed test patient accounts, book focused 15-minute facilitated shadowing sessions with 2 champion doctors, and log feedback live.', pts: 25, xp: 70, quality: 'good', feedback: 'Empathetic, high-leverage PM execution! Removing setup friction gets real clinical sign-off fast.', metrics: { stakeholder: 12, morale: 10, budget: 6, time: 12 } },
          { id: 'B', text: 'Escalate to the Hospital Director complaining that doctors are ignoring emails.', pts: 5, xp: 15, quality: 'bad', feedback: 'Escalating busy clinicians without making testing effortless builds resentment.', metrics: { stakeholder: -12, morale: -6, budget: 0, time: -6 } },
          { id: 'C', text: 'Skip Clinical UAT and launch directly to all 12 clinics.', pts: 0, xp: 10, quality: 'bad', feedback: 'Unvalidated clinical workflows cause immediate adoption failure.', metrics: { stakeholder: -15, morale: -10, budget: -10, time: -8 } }
        ]
      }
    ]
  },
  {
    id: 4, title: 'Zero-Downtime Hospital Launch', short: 'Clinic Rollout', characterId: 'sarah', zone: 'MEETING ROOM', xpReward: 150,
    guide: { objective: 'Roll out across clinics with phased adoption and floor support.', framework: 'Phased Rollout & Change Management', tips: ['Start with a single pilot clinic during off-peak hours.', 'Pair software launches with quick-reference guides and floor champions.'] },
    steps: [
      {
        speaker: 'Sarah Chen', role: 'VP of Clinical Operations',
        text: 'Pilot clinic UAT passed! Should we cut over all 12 hospitals on Monday morning at 8 AM?',
        choices: [
          { id: 'A', text: 'Roll out in waves (2 clinics Week 1 -> 5 clinics Week 2 -> remaining 5 Week 3) with on-call support and daily adoption check-ins.', pts: 25, xp: 75, quality: 'good', feedback: 'Safe, controlled healthcare rollout! Wave deployments contain support load and turn early clinics into internal advocates.', metrics: { stakeholder: 14, morale: 12, budget: 10, time: 10 } },
          { id: 'B', text: 'Flip all 12 hospitals simultaneously Monday at 8 AM peak check-in.', pts: 5, xp: 15, quality: 'bad', feedback: 'Big-bang hospital cutovers overwhelm IT support and disrupt patient care.', metrics: { stakeholder: -14, morale: -12, budget: -10, time: -10 } },
          { id: 'C', text: 'Keep it in pilot indefinitely without a rollout schedule.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Without wave exit criteria, pilots stall and never deliver ROI.', metrics: { stakeholder: -6, morale: -2, budget: -8, time: -8 } }
        ]
      }
    ]
  }
];

const PM_LEVELS_LEARNHUB = [
  {
    id: 1, title: 'Fixed Semester Deadline', short: 'Hard Date', characterId: 'sarah', zone: 'MEETING ROOM', xpReward: 130,
    guide: { objective: 'Manage an immovable academic calendar deadline via scope flexibility.', framework: 'Iron Triangle (Fixed Date -> Flexible Scope)', tips: ['When the date is immovable (Fall Finals), scope is your primary lever.', 'Agree on Must-Have exam features vs. post-semester polish.'] },
    steps: [
      {
        speaker: 'Sarah Chen', role: 'University Provost (Client)',
        text: 'Final exams for 50,000 students start November 1st—that date cannot move. Our engineering estimate shows the full feature wishlist needs 3 extra weeks.',
        choices: [
          { id: 'A', text: 'Lock November 1st and de-scope non-essential analytics/theming into a post-finals release so core timed exams and auto-grading ship rock-solid.', pts: 25, xp: 65, quality: 'good', feedback: 'Classic Iron Triangle mastery! When time is fixed, ruthlessly protecting core scope guarantees launch success.', metrics: { stakeholder: 12, morale: 10, budget: 8, time: 12 } },
          { id: 'B', text: 'Tell the Provost to move university final exams back by 3 weeks.', pts: 0, xp: 10, quality: 'bad', feedback: 'Academic calendars are immovable external constraints.', metrics: { stakeholder: -15, morale: 0, budget: -4, time: -8 } },
          { id: 'C', text: 'Skip performance testing to cram every wishlist item before Nov 1st.', pts: 5, xp: 15, quality: 'bad', feedback: 'Shipping untested code to 50,000 concurrent exam-takers guarantees a catastrophic crash.', metrics: { stakeholder: -10, morale: -12, budget: -10, time: -10 } }
        ]
      }
    ]
  },
  {
    id: 2, title: '50k Concurrent Load Test', short: 'Peak Scale', characterId: 'marcus', zone: 'DEV ZONE', xpReward: 140,
    guide: { objective: 'Prevent exam-day crashes by load testing realistic traffic spikes.', framework: 'Non-Functional Requirements & Chaos Testing', tips: ['Exam starts create thundering-herd spikes at 9:00:00 AM.', 'Test 2x expected peak concurrency with auto-save resilience.'] },
    steps: [
      {
        speaker: 'Marcus Vance', role: 'Tech Lead',
        text: 'Load testing at 50k simultaneous logins revealed database connection saturation at 32k users. Fixing it with Redis caching + read replicas takes 4 days.',
        choices: [
          { id: 'A', text: 'Immediately prioritize the 4-day scaling fix, add client-side answer auto-save to localStorage as backup, and re-run load tests at 75k users.', pts: 25, xp: 70, quality: 'good', feedback: 'Proactive NFR discipline! Testing at 1.5x peak plus local auto-save protects students from losing exam answers.', metrics: { stakeholder: 12, morale: 10, budget: 8, time: 12 } },
          { id: 'B', text: 'Hope not all 50k students click Start at the exact same minute.', pts: 0, xp: 10, quality: 'bad', feedback: 'Hope is not a scaling strategy—timed exams always spike at minute zero.', metrics: { stakeholder: -15, morale: -10, budget: -12, time: -10 } },
          { id: 'C', text: 'Limit exams to 10k students without telling the university.', pts: 0, xp: 10, quality: 'bad', feedback: 'Hidden capacity caps cause massive exam-day failures.', metrics: { stakeholder: -15, morale: -8, budget: -10, time: -6 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'WCAG AA Accessibility Pushback', short: 'Accessibility', characterId: 'elena', zone: 'QA LAB', xpReward: 140,
    guide: { objective: 'Champion accessibility compliance as a core quality & legal requirement.', framework: 'WCAG 2.1 AA Compliance & Inclusive Design', tips: ['Public universities legally require WCAG AA accessibility.', 'Keyboard navigation and screen-reader contrast help all students.'] },
    steps: [
      {
        speaker: 'Elena Brooks', role: 'QA Lead',
        text: 'Our accessibility audit flagged missing keyboard focus states and low contrast on the exam timer. One stakeholder says "only 2% of students use screen readers—fix it next year."',
        choices: [
          { id: 'A', text: 'Keep WCAG AA fixes in Sprint 5—cite ADA/university legal mandates and show the fixes take only 2 story points while improving usability for everyone.', pts: 25, xp: 70, quality: 'good', feedback: 'Principled, pragmatic PM leadership! Framing legal risk + low effort wins immediate alignment.', metrics: { stakeholder: 10, morale: 12, budget: 8, time: 8 } },
          { id: 'B', text: 'Defer accessibility to next year to save 2 story points.', pts: 5, xp: 15, quality: 'bad', feedback: 'Violates university procurement contracts and excludes disabled students.', metrics: { stakeholder: -10, morale: -10, budget: -10, time: 2 } },
          { id: 'C', text: 'Build a separate text-only website that lacks half the exam features.', pts: 5, xp: 15, quality: 'bad', feedback: 'Separate-but-unequal interfaces fail modern accessibility standards.', metrics: { stakeholder: -6, morale: -6, budget: -8, time: -8 } }
        ]
      }
    ]
  }
];

const PM_LEVELS_MAP = {
  novamart: PM_LEVELS_NOVAMART,
  quickpay: PM_LEVELS_QUICKPAY,
  mediconnect: PM_LEVELS_MEDICONNECT,
  learnhub: PM_LEVELS_LEARNHUB
};

// =========================================================================
// PdM LEVELS BY PROJECT
// =========================================================================
const PDM_LEVELS_FITPULSE = [
  {
    id: 1, title: 'Customer Discovery', short: 'Discovery', characterId: 'james', zone: 'RESEARCH LAB', xpReward: 120,
    guide: { objective: 'Uncover why FitPulse users churn after Week 2 using non-leading discovery interviews.', framework: 'Jobs-To-Be-Done (JTBD) & The Mom Test', tips: ['Ask about past behavior, never hypothetical future promises.', 'Look for emotional friction and habit triggers.'] },
    steps: [
      {
        speaker: 'James Park', role: 'UX Researcher',
        text: 'We\'re about to interview Mike, a FitPulse beta user who stopped logging workouts after 12 days. Which opening question will give us the most truthful insight?',
        choices: [
          { id: 'A', text: '"Walk me through the last time you planned to work out and ended up skipping—what happened right before?"', pts: 25, xp: 60, quality: 'good', feedback: 'Classic Mom Test question! Grounding in specific past behavior reveals real friction.', metrics: { userSat: 10, innovation: 8, marketFit: 10, growth: 6 } },
          { id: 'B', text: '"Would you use FitPulse daily if we added an AI voice coach?"', pts: 5, xp: 15, quality: 'bad', feedback: 'Leading hypothetical questions produce false positives.', metrics: { userSat: -4, innovation: -4, marketFit: -8, growth: -4 } },
          { id: 'C', text: '"Why didn\'t you like our workout calendar feature?"', pts: 10, xp: 25, quality: 'neutral', feedback: 'Assuming the calendar was the culprit narrows discovery too early.', metrics: { userSat: 2, innovation: 0, marketFit: 2, growth: 0 } }
        ]
      },
      {
        speaker: 'Mike Chen', role: 'End User (Beta Tester)',
        text: 'Honestly, when I miss one busy Tuesday, my streak resets to zero and the app suggests a 45-minute session. I feel guilty and stop opening it.',
        choices: [
          { id: 'A', text: 'Synthesize the core JTBD: users need guilt-free recovery ("10-minute bounce-back workouts") when schedules slip.', pts: 25, xp: 60, quality: 'good', feedback: 'Brilliant insight! You spotted the emotional drop-off trigger.', metrics: { userSat: 12, innovation: 10, marketFit: 12, growth: 8 } },
          { id: 'B', text: 'Send Mike 3 push notifications a day reminding him he broke his streak.', pts: 5, xp: 15, quality: 'bad', feedback: 'Amplifying guilt accelerates uninstalls.', metrics: { userSat: -12, innovation: -4, marketFit: -10, growth: -8 } },
          { id: 'C', text: 'Add 200 more advanced 60-minute HIIT videos to the library.', pts: 10, xp: 25, quality: 'bad', feedback: 'More content doesn\'t solve a time-and-motivation bottleneck.', metrics: { userSat: -4, innovation: 2, marketFit: -6, growth: -2 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Product Strategy', short: 'Strategy', characterId: 'elena_m', zone: 'WAR ROOM', xpReward: 120,
    guide: { objective: 'Define FitPulse\'s North Star Metric and quarterly OKRs.', framework: 'North Star Metric & OKRs', tips: ['A North Star Metric measures recurring user value, not vanity downloads.', 'Outcome-based Key Results beat output checklists.'] },
    steps: [
      {
        speaker: 'Elena Martinez', role: 'CEO',
        text: 'Investors love big numbers. Should our North Star Metric be "Total App Downloads" or "Weekly Active Users Completing >=2 Workouts"?',
        choices: [
          { id: 'A', text: 'Choose "Weekly Active Users Completing >=2 Workouts"—it reflects real habit value and predicts renewal.', pts: 25, xp: 60, quality: 'good', feedback: 'Strong strategic call! Downloads are a vanity metric if users churn in Week 2.', metrics: { userSat: 8, innovation: 8, marketFit: 12, growth: 10 } },
          { id: 'B', text: 'Choose "Total App Downloads" so our investor deck chart goes up.', pts: 5, xp: 15, quality: 'bad', feedback: 'Optimizing for downloads encourages leaky paid acquisition.', metrics: { userSat: -6, innovation: -4, marketFit: -10, growth: -6 } },
          { id: 'C', text: 'Track 18 different KPIs equally so every team has its own North Star.', pts: 10, xp: 25, quality: 'neutral', feedback: 'When everything is a North Star, teams pull in conflicting directions.', metrics: { userSat: 0, innovation: 0, marketFit: -4, growth: -2 } }
        ]
      },
      {
        speaker: 'Elena Martinez', role: 'CEO',
        text: 'How should we write our Q1 Key Result for onboarding?',
        choices: [
          { id: 'A', text: 'Increase Day-14 retention of new signups from 22% to 35% through personalized 10-minute starter plans.', pts: 25, xp: 60, quality: 'good', feedback: 'Outcome-driven KR! Gives the team a measurable user behavior target.', metrics: { userSat: 10, innovation: 8, marketFit: 10, growth: 10 } },
          { id: 'B', text: 'Ship 12 new onboarding screens and 4 animations by March 31.', pts: 10, xp: 25, quality: 'neutral', feedback: 'That\'s an output list, not an outcome Key Result.', metrics: { userSat: -2, innovation: 2, marketFit: -4, growth: -4 } },
          { id: 'C', text: 'Make FitPulse the #1 fitness app in the world.', pts: 5, xp: 15, quality: 'bad', feedback: 'Too vague and unmeasurable for a quarterly KR.', metrics: { userSat: 0, innovation: 0, marketFit: -6, growth: -4 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'Prioritization Lab', short: 'Prioritization', characterId: 'sofia', zone: 'DATA CAVE', xpReward: 130,
    guide: { objective: 'Rank competing roadmap bets objectively using RICE & Kano.', framework: 'RICE & Kano Model', tips: ['High-effort moonshots rarely beat high-confidence retention wins early on.', 'Try the Prioritization Lab tab hands-on!'] },
    steps: [
      {
        speaker: 'Sofia Rossi', role: 'Data Scientist',
        text: 'We have bandwidth for ONE Q1 initiative: (1) 10-Minute Bounce-Back Plans (high reach, 2w), (2) 3D Avatar Gym (low confidence, 10w), or (3) Corporate HR Portal (1 lead, 8w).',
        choices: [
          { id: 'A', text: 'Score all three with RICE—prioritize 10-Minute Bounce-Back Plans first because it solves Week-2 churn at low effort.', pts: 25, xp: 65, quality: 'good', feedback: 'RICE makes the trade-off crystal clear.', metrics: { userSat: 10, innovation: 6, marketFit: 12, growth: 10 } },
          { id: 'B', text: 'Build the 3D Avatar Gym because it looks impressive in press demos.', pts: 5, xp: 15, quality: 'bad', feedback: 'Shiny-object syndrome burns 10 weeks without fixing retention.', metrics: { userSat: -6, innovation: 6, marketFit: -10, growth: -8 } },
          { id: 'C', text: 'Build the Corporate HR Portal immediately for one unclosed prospect.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Pivoting for a single unvalidated prospect risks derailing core PMF.', metrics: { userSat: -4, innovation: 0, marketFit: -6, growth: -4 } }
        ]
      }
    ]
  },
  {
    id: 4, title: 'MVP & Experiments', short: 'MVP & Tests', characterId: 'sofia', zone: 'DATA CAVE', xpReward: 130,
    guide: { objective: 'Validate hypotheses with lean experiments before writing heavy code.', framework: 'Build-Measure-Learn & A/B Rigor', tips: ['Define statistical significance before launching.', 'Test demand cheaply before scaling.'] },
    steps: [
      {
        speaker: 'Sofia Rossi', role: 'Data Scientist',
        text: 'Our onboarding A/B test shows Variant B is +8% higher after just 24 hours with only 60 users. Elena wants to ship it right now.',
        choices: [
          { id: 'A', text: 'Explain statistical significance and novelty bias—let the test run to full pre-calculated sample size.', pts: 25, xp: 65, quality: 'good', feedback: 'Great statistical rigor! Peeking early causes false winners.', metrics: { userSat: 6, innovation: 8, marketFit: 10, growth: 8 } },
          { id: 'B', text: 'Ship Variant B immediately to announce a quick win.', pts: 5, xp: 15, quality: 'bad', feedback: 'Shipping underpowered results often degrades metrics at full scale.', metrics: { userSat: -6, innovation: -4, marketFit: -8, growth: -6 } },
          { id: 'C', text: 'Cancel the test because 8% isn\'t big enough.', pts: 5, xp: 15, quality: 'bad', feedback: 'An 8% retention lift is huge if statistically real.', metrics: { userSat: -4, innovation: -2, marketFit: -6, growth: -8 } }
        ]
      }
    ]
  },
  {
    id: 5, title: 'Go-to-Market', short: 'Go-to-Market', characterId: 'liam', zone: 'GROWTH HUB', xpReward: 140,
    guide: { objective: 'Align positioning and paywall timing for FitPulse Pro.', framework: 'Positioning & Value-Before-Paywall', tips: ['Lead with user transformation, not tech specs.', 'Trigger trial prompts right after an Aha Moment.'] },
    steps: [
      {
        speaker: 'Liam O\'Connor', role: 'Growth Lead',
        text: 'Should we lock all workouts behind a hard paywall on Screen 1 before users try a single session?',
        choices: [
          { id: 'A', text: 'Offer a freemium "Aha Moment" (free 10-min starter workouts) and trigger the Pro trial prompt right after their first completed session.', pts: 25, xp: 70, quality: 'good', feedback: 'Value-before-paywall! Asking right after a win maximizes trial conversion.', metrics: { userSat: 12, innovation: 8, marketFit: 10, growth: 12 } },
          { id: 'B', text: 'Require a credit card before they can even see the home screen.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Hard paywalls without brand trust typically crater activation.', metrics: { userSat: -8, innovation: 0, marketFit: -4, growth: -8 } },
          { id: 'C', text: 'Make everything free forever with zero monetization plan.', pts: 5, xp: 15, quality: 'bad', feedback: 'Without revenue, FitPulse cannot fund future product development.', metrics: { userSat: 6, innovation: 0, marketFit: -8, growth: -10 } }
        ]
      }
    ]
  },
  {
    id: 6, title: 'Growth & Retention', short: 'Growth', characterId: 'liam', zone: 'GROWTH HUB', xpReward: 140,
    guide: { objective: 'Fix leaky activation before scaling paid acquisition.', framework: 'AARRR Pirate Metrics', tips: ['Fix retention/activation leaks before doubling ad spend.', 'Build double-sided referral loops.'] },
    steps: [
      {
        speaker: 'Liam O\'Connor', role: 'Growth Lead',
        text: 'Our acquisition ads bring 5,000 signups/week, but 70% drop off before Workout #1. Where should we invest next?',
        choices: [
          { id: 'A', text: 'Pause scaling ad spend and fix Activation first—cut onboarding from 9 screens to 3 and launch a 5-min Day-1 workout.', pts: 25, xp: 70, quality: 'good', feedback: 'Smart growth sequencing! Fixing activation multiplies future ad ROI.', metrics: { userSat: 12, innovation: 8, marketFit: 10, growth: 14 } },
          { id: 'B', text: 'Double the paid ad budget to hit 10,000 signups/week.', pts: 5, xp: 15, quality: 'bad', feedback: 'Pouring water into a leaky bucket burns cash.', metrics: { userSat: -4, innovation: -4, marketFit: -8, growth: -12 } },
          { id: 'C', text: 'Add a 5-star review popup before Workout #1.', pts: 5, xp: 15, quality: 'bad', feedback: 'Interrupting unactivated users hurts conversion and ratings.', metrics: { userSat: -10, innovation: -4, marketFit: -6, growth: -8 } }
        ]
      }
    ]
  },
  {
    id: 7, title: 'Strategic Trade-offs', short: 'Trade-offs', characterId: 'elena_m', zone: 'WAR ROOM', xpReward: 150,
    guide: { objective: 'Balance core reliability against short-term sales requests.', framework: 'Opportunity Cost & Tech Debt Framing', tips: ['Translate crash rates into churn dollars.', 'Use prototypes creatively to unblock Sales.'] },
    steps: [
      {
        speaker: 'Elena Martinez', role: 'CEO',
        text: 'Engineering needs 2 weeks to fix a 3.5% crash rate in workout sync, but Sales wants a new B2B dashboard before a conference.',
        choices: [
          { id: 'A', text: 'Quantify the churn cost of a 3.5% crash rate, fix critical sync stability first, and give Sales a clickable prototype for the conference.', pts: 25, xp: 75, quality: 'good', feedback: 'Executive-level PM judgment! Protected core reliability while unblocking Sales.', metrics: { userSat: 12, innovation: 10, marketFit: 10, growth: 8 } },
          { id: 'B', text: 'Skip the crash fix completely and build the B2B dashboard.', pts: 5, xp: 15, quality: 'bad', feedback: 'Rising crash rates erode ratings and organic growth.', metrics: { userSat: -14, innovation: -2, marketFit: -10, growth: -8 } },
          { id: 'C', text: 'Tell Sales they get nothing and refuse to discuss it.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Great PMs find creative middle ground.', metrics: { userSat: 4, innovation: -4, marketFit: 0, growth: -6 } }
        ]
      }
    ]
  },
  {
    id: 8, title: 'Product-Market Fit', short: 'PMF', characterId: 'james', zone: 'RESEARCH LAB', xpReward: 160,
    guide: { objective: 'Segment Sean Ellis PMF results and scale a winning beachhead.', framework: 'Sean Ellis 40% Rule & Beachhead Strategy', tips: ['Always slice PMF scores by persona.', 'Win a passionate beachhead before expanding broadly.'] },
    steps: [
      {
        speaker: 'James Park', role: 'UX Researcher',
        text: 'Sean Ellis PMF survey: overall "Very Disappointed" is 31%, but among busy parents 28–42 using Bounce-Back Plans it\'s 52% with flat 90-day retention. Your call?',
        choices: [
          { id: 'A', text: 'Double down on our winning beachhead (busy parents 28–42), tailor messaging and features to them, then expand adjacently.', pts: 25, xp: 80, quality: 'good', feedback: 'Masterful PMF strategy! Winning a passionate segment cleanly beats diluting the product.', metrics: { userSat: 14, innovation: 10, marketFit: 15, growth: 14 } },
          { id: 'B', text: 'Shut down FitPulse because the blended average is below 40%.', pts: 5, xp: 15, quality: 'bad', feedback: 'Blended averages hide strong segment-level PMF.', metrics: { userSat: -10, innovation: -8, marketFit: -12, growth: -12 } },
          { id: 'C', text: 'Add extreme bodybuilding features to chase the low-scoring segment.', pts: 10, xp: 25, quality: 'bad', feedback: 'Chasing lukewarm detractors alienates your core lovers.', metrics: { userSat: -6, innovation: 0, marketFit: -8, growth: -6 } }
        ]
      }
    ]
  }
];

const PDM_LEVELS_FLOWSTATE = [
  {
    id: 1, title: 'PLG Paywall Friction', short: 'PLG Funnel', characterId: 'sofia', zone: 'DATA CAVE', xpReward: 130,
    guide: { objective: 'Diagnose why free FlowState teams aren\'t upgrading to Paid Teams.', framework: 'Product-Led Growth (PLG) & PQL Triggers', tips: ['Gate collaboration/scale value rather than crippling individual core utility.', 'Identify Product-Qualified Lead (PQL) thresholds.'] },
    steps: [
      {
        speaker: 'Sofia Rossi', role: 'Data Scientist',
        text: 'FlowState has 18,000 free individual users, but Free-to-Paid conversion is stuck at 1.1%. Users love focus timers, yet hit a paywall only after 500 tasks.',
        choices: [
          { id: 'A', text: 'Introduce team-level value gates (shared sprint calendars, Slack focus-sync, analytics history >14 days) while keeping core solo timers free to fuel word-of-mouth.', pts: 25, xp: 65, quality: 'good', feedback: 'Textbook PLG monetization! Keep individual adoption viral and monetize team collaboration.', metrics: { userSat: 10, innovation: 10, marketFit: 12, growth: 14 } },
          { id: 'B', text: 'Remove the free plan completely and force a 7-day credit card trial.', pts: 5, xp: 15, quality: 'bad', feedback: 'Killing the viral free tier dries up your bottom-up B2B acquisition engine.', metrics: { userSat: -10, innovation: -4, marketFit: -8, growth: -12 } },
          { id: 'C', text: 'Drop the price from $12/seat to $2/seat without changing packaging.', pts: 5, xp: 15, quality: 'bad', feedback: 'Slashing price won\'t fix a missing upgrade trigger.', metrics: { userSat: 2, innovation: -4, marketFit: -6, growth: -8 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Enterprise SSO vs. SMB', short: 'B2B Trade-off', characterId: 'elena_m', zone: 'WAR ROOM', xpReward: 140,
    guide: { objective: 'Balance one $120K enterprise deal against self-serve roadmap velocity.', framework: 'ICP Alignment & Strategic Deal Desk', tips: ['Check if enterprise features (SSO/SAML) unlock a whole segment vs. a one-off custom hack.', 'Protect self-serve velocity.'] },
    steps: [
      {
        speaker: 'Elena Martinez', role: 'CEO',
        text: 'A Fortune 500 prospect will sign a $120K contract if we build SAML SSO (2 weeks) plus a bespoke on-prem Oracle connector (8 weeks) that no other customer uses.',
        choices: [
          { id: 'A', text: 'Commit to SAML SSO (reusable across all future enterprise deals), decline the bespoke Oracle connector, and offer a standard REST webhook/CSV export instead.', pts: 25, xp: 70, quality: 'good', feedback: 'Masterful SaaS PM trade-off! Build horizontal platform capabilities, never one-off consulting debt.', metrics: { userSat: 8, innovation: 8, marketFit: 14, growth: 12 } },
          { id: 'B', text: 'Build the bespoke 8-week Oracle connector to grab the $120K check.', pts: 5, xp: 15, quality: 'bad', feedback: 'Becoming a custom dev shop for one logo stalls product-market momentum.', metrics: { userSat: -6, innovation: -8, marketFit: -10, growth: -8 } },
          { id: 'C', text: 'Refuse both SSO and the connector and walk away immediately.', pts: 10, xp: 25, quality: 'neutral', feedback: 'SAML SSO is table-stakes for moving upmarket—building reusable enterprise foundations pays dividends.', metrics: { userSat: 0, innovation: 0, marketFit: -4, growth: -6 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'SaaS Churn & NRR Turnaround', short: 'NRR & Churn', characterId: 'james', zone: 'RESEARCH LAB', xpReward: 140,
    guide: { objective: 'Diagnose involuntary vs. value-based SaaS logo churn.', framework: 'Cohort Churn Analysis & Champion Risk', tips: ['Interview churned accounts within 7 days of cancellation.', 'Track team seat utilization—low active seats predict renewal churn 60 days early.'] },
    steps: [
      {
        speaker: 'James Park', role: 'UX Researcher',
        text: 'Net Revenue Retention dipped from 112% to 94%. Exit interviews show mid-market teams churn right when their internal champion leaves the company.',
        choices: [
          { id: 'A', text: 'Build multi-stakeholder workspace templates, automated weekly manager digests, and an early-warning health alert when admin activity drops.', pts: 25, xp: 70, quality: 'good', feedback: 'Deep B2B retention thinking! Multi-threading value across the team eliminates single-champion fragility.', metrics: { userSat: 12, innovation: 10, marketFit: 12, growth: 12 } },
          { id: 'B', text: 'Hide the Cancel Subscription button behind a phone call to slow churn.', pts: 0, xp: 10, quality: 'bad', feedback: 'Cancel dark patterns cause chargebacks, awful G2 reviews, and regulatory scrutiny.', metrics: { userSat: -15, innovation: -6, marketFit: -12, growth: -10 } },
          { id: 'C', text: 'Offer a 10% discount only after they click cancel.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Discounts don\'t save accounts that aren\'t using the product.', metrics: { userSat: 0, innovation: -2, marketFit: -4, growth: -2 } }
        ]
      }
    ]
  }
];

const PDM_LEVELS_GREENTRACK = [
  {
    id: 1, title: '0-to-1 CFO Discovery', short: '0-to-1 Discovery', characterId: 'mike', zone: 'RESEARCH LAB', xpReward: 130,
    guide: { objective: 'Find a hair-on-fire buyer pain point in Climate Tech.', framework: 'Vitamin vs. Painkiller Positioning', tips: ['Sell compliance/cost savings to CFOs, not just feel-good sustainability.', 'Validate willingness to pay before building complex models.'] },
    steps: [
      {
        speaker: 'Mike Chen', role: 'Mid-Market CFO (Prospect)',
        text: 'Look, sustainability is nice, but I don\'t have budget for a "green dashboard." My real headache is spending $60K on consultants every year to compile EU CSRD carbon audit tables.',
        choices: [
          { id: 'A', text: 'Pivot GreenTrack\'s MVP from a general carbon dashboard to an automated, audit-ready CSRD Emissions Report generator that cuts consultant spend by 70%.', pts: 25, xp: 65, quality: 'good', feedback: 'You just turned a nice-to-have vitamin into a budgeted painkiller with unmistakable ROI!', metrics: { userSat: 12, innovation: 10, marketFit: 15, growth: 12 } },
          { id: 'B', text: 'Keep pitching the colorful employee eco-badge leaderboard.', pts: 5, xp: 15, quality: 'bad', feedback: 'Ignoring the buyer\'s budgeted pain point guarantees stalled enterprise sales cycles.', metrics: { userSat: -6, innovation: -2, marketFit: -10, growth: -8 } },
          { id: 'C', text: 'Tell the CFO he should care more about the planet.', pts: 0, xp: 10, quality: 'bad', feedback: 'Lecturing prospects never closes B2B contracts—align mission with business reality.', metrics: { userSat: -12, innovation: -4, marketFit: -12, growth: -10 } }
        ]
      }
    ]
  },
  {
    id: 2, title: 'Data Accuracy vs. Speed', short: 'Data Trust', characterId: 'sofia', zone: 'DATA CAVE', xpReward: 140,
    guide: { objective: 'Build auditable trust when underlying supply-chain data is messy.', framework: 'Trustworthy AI & Audit Lineage', tips: ['In regulated industries, explainability and source lineage beat black-box estimates.', 'Show confidence ranges transparently.'] },
    steps: [
      {
        speaker: 'Sofia Rossi', role: 'Data Scientist',
        text: 'Scope 3 supplier emissions data is 40% incomplete. We can either auto-fill gaps silently with industry averages or display explicit data-source lineage + confidence flags for auditors.',
        choices: [
          { id: 'A', text: 'Use industry emission factors as transparent fallbacks with clear "Estimated vs. Verified" badges and downloadable audit methodology.', pts: 25, xp: 70, quality: 'good', feedback: 'High-integrity product design! Auditors love transparent methodology and clear estimation flags.', metrics: { userSat: 12, innovation: 10, marketFit: 14, growth: 10 } },
          { id: 'B', text: 'Hide the missing data and present all estimates as 100% verified.', pts: 0, xp: 10, quality: 'bad', feedback: 'Greenwashing destroys legal credibility and customer trust instantly.', metrics: { userSat: -15, innovation: -8, marketFit: -15, growth: -12 } },
          { id: 'C', text: 'Refuse to show any report until 100% of suppliers respond manually.', pts: 10, xp: 25, quality: 'neutral', feedback: 'Users will stall forever waiting on slow suppliers—transparent estimates keep them moving.', metrics: { userSat: -4, innovation: -2, marketFit: -4, growth: -4 } }
        ]
      }
    ]
  },
  {
    id: 3, title: 'CSRD Deadline GTM', short: 'CSRD GTM', characterId: 'liam', zone: 'GROWTH HUB', xpReward: 140,
    guide: { objective: 'Design a high-intent B2B GTM motion around a regulatory forcing function.', framework: 'Partner-Led & Content-Led GTM', tips: ['Leverage compliance deadlines with free diagnostic tools.', 'Partner with accounting/audit firms who already advise CFOs.'] },
    steps: [
      {
        speaker: 'Liam O\'Connor', role: 'Growth Lead',
        text: 'EU CSRD reporting deadlines hit in 9 months. How should we acquire our first 50 paying mid-market accounts on a lean budget?',
        choices: [
          { id: 'A', text: 'Launch a free "5-Minute CSRD Readiness Calculator" lead magnet and partner with boutique ESG accounting firms for co-branded referrals.', pts: 25, xp: 70, quality: 'good', feedback: 'Capital-efficient B2B GTM! High-intent diagnostic tools + trusted accounting partners crush cold outreach.', metrics: { userSat: 10, innovation: 10, marketFit: 12, growth: 15 } },
          { id: 'B', text: 'Buy expensive airport billboards with generic climate slogans.', pts: 5, xp: 15, quality: 'bad', feedback: 'Broad brand billboards waste seed-stage runway for niche B2B buyers.', metrics: { userSat: 0, innovation: -4, marketFit: -6, growth: -12 } },
          { id: 'C', text: 'Wait for inbound SEO traffic to build organically over 2 years.', pts: 5, xp: 15, quality: 'bad', feedback: 'You will miss the regulatory buying window completely.', metrics: { userSat: 0, innovation: -2, marketFit: -6, growth: -10 } }
        ]
      }
    ]
  }
];

const PDM_LEVELS_MAP = {
  fitpulse: PDM_LEVELS_FITPULSE,
  flowstate: PDM_LEVELS_FLOWSTATE,
  greentrack: PDM_LEVELS_GREENTRACK
};

// =========================================================================
// KANBAN BOARDS BY PM PROJECT
// =========================================================================
const KANBAN_BY_PROJECT = {
  novamart: [
    { id: 'NM-101', title: 'Stripe / Card tokenization API integration', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a shopper, I want my credit card tokenized securely so I can pay without exposing raw card data.', criteria: ['Uses PCI-compliant client token', 'Handles 3DS challenge flow', 'Logs zero raw PAN numbers'] },
    { id: 'NM-102', title: 'Checkout shipping address validation', points: 5, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a shopper, I want real-time address validation so my order is not delayed by typos.', criteria: ['Validates postal code & state', 'Shows inline field errors', 'Supports international addresses'] },
    { id: 'NM-103', title: 'Order confirmation page & receipt email', points: 5, priority: 'High', assignee: 'Priya Patel', column: 'backlog', story: 'As a buyer, I want an instant confirmation screen and email receipt so I know my payment succeeded.', criteria: ['Displays unique Order ID', 'Sends HTML receipt within 30s', 'Includes itemized tax & shipping'] },
    { id: 'NM-104', title: 'Declined card & timeout error recovery UI', points: 5, priority: 'High', assignee: 'Elena Brooks', column: 'backlog', story: 'As a shopper, I want clear retry guidance if my card declines so I do not abandon my cart.', criteria: ['Human-readable decline reason', 'Preserves form inputs on retry', 'Prevents duplicate charges via idempotency key'] },
    { id: 'NM-105', title: 'Guest checkout flow (no account required)', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a first-time visitor, I want to check out as a guest so I can buy quickly without creating a password.', criteria: ['Email-only guest flow', 'Optional 1-click post-checkout signup', 'Zero forced login redirects'] },
    { id: 'NM-106', title: 'Apple Pay & Google Pay express button', points: 8, priority: 'Medium', assignee: 'Marcus Vance', column: 'backlog', story: 'As a mobile shopper, I want express wallet checkout so I can finish paying in two taps.', criteria: ['Detects supported devices automatically', 'Falls back cleanly on desktop', 'Passes shipping address from wallet'] },
    { id: 'NM-107', title: 'GDPR & Terms consent checkbox in checkout', points: 3, priority: 'High', assignee: 'Priya Patel', column: 'backlog', story: 'As Legal, we require explicit consent logging before order placement to comply with regulations.', criteria: ['Unchecked by default', 'Blocks submit if unchecked', 'Stores timestamped consent version'] },
    { id: 'NM-108', title: 'Cart summary dynamic tax calculation', points: 5, priority: 'Medium', assignee: 'Marcus Vance', column: 'backlog', story: 'As a shopper, I want accurate tax calculated before I click Pay so there are no surprise charges.', criteria: ['Updates on ZIP code change', 'Handles tax-exempt items', 'Displays tax line clearly'] },
    { id: 'NM-109', title: 'Promo code input & discount engine', points: 5, priority: 'Low', assignee: 'Priya Patel', column: 'backlog', story: 'As Marketing, we want shoppers to apply seasonal promo codes at checkout to boost conversion.', criteria: ['Validates expiry & min spend', 'Shows savings line item', 'Prevents stacking invalid codes'] },
    { id: 'NM-110', title: 'Automated E2E checkout regression suite', points: 8, priority: 'High', assignee: 'Elena Brooks', column: 'backlog', story: 'As QA, I want automated Playwright checkout tests running on every PR to catch payment regressions.', criteria: ['Covers success, decline & timeout', 'Runs in CI under 4 minutes', 'Blocks merge on failure'] },
    { id: 'NM-111', title: 'Mobile responsive sticky Pay CTA bar', points: 3, priority: 'Medium', assignee: 'Elena Brooks', column: 'backlog', story: 'As a mobile shopper, I want the order total and Pay button pinned at the bottom for easy thumb reach.', criteria: ['No overlap with keyboard', '44px minimum tap target', 'Shows live total amount'] },
    { id: 'NM-112', title: 'Payment telemetry & Sentry error alerting', points: 5, priority: 'High', assignee: 'David Kim', column: 'backlog', story: 'As Ops, we need real-time alerts if payment failure rate exceeds 1% during launch.', criteria: ['Tracks checkout funnel drop-off', 'Alerts Slack within 2 minutes', 'Masks PII in logs'] }
  ],
  quickpay: [
    { id: 'QP-201', title: 'Real-time BIN velocity fraud rule engine', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As Risk Ops, we need automated velocity caps on flagged BINs to halt card-testing attacks in under 500ms.', criteria: ['Evaluates rules < 500ms', 'Supports hot-reload without deploy', 'Logs full risk score audit trail'] },
    { id: 'QP-202', title: 'Step-up OTP challenge for anomalous transfers', points: 5, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a customer, I want step-up verification on unusual transfers so my balance stays protected.', criteria: ['Triggers above dynamic risk threshold', 'Expires OTP after 3 minutes', 'Rate-limits resend attempts'] },
    { id: 'QP-203', title: 'Async KYC verification queue & retry UI', points: 8, priority: 'High', assignee: 'Priya Patel', column: 'backlog', story: 'As a new user, I want my ID check queued gracefully if the vendor times out so I do not lose progress.', criteria: ['Background exponential backoff', 'Clear pending status banner', 'Sends push/email on approval'] },
    { id: 'QP-204', title: 'Automated ledger balance reconciliation job', points: 8, priority: 'High', assignee: 'Elena Brooks', column: 'backlog', story: 'As Finance, we require hourly ledger reconciliation confirming zero penny discrepancies.', criteria: ['Compares settlement vs internal ledger', 'Pages on-call if delta != 0', 'Exports CSV audit snapshot'] },
    { id: 'QP-205', title: 'Regulatory audit log immutability export', points: 5, priority: 'Medium', assignee: 'David Kim', column: 'backlog', story: 'As Compliance, we need tamper-evident KYC audit logs ready for central bank inspection.', criteria: ['Append-only storage', 'Filterable by date & user ID', 'Encrypted at rest'] },
    { id: 'QP-206', title: 'Referral wallet bonus banner (Deferred P2)', points: 5, priority: 'Low', assignee: 'Priya Patel', column: 'backlog', story: 'As Growth, we want a referral bonus widget once KYC audit deliverables are signed off.', criteria: ['Feature-flagged off until Sprint 5', 'Respects KYC-verified eligibility'] }
  ],
  mediconnect: [
    { id: 'MC-301', title: 'HIPAA-safe generic SMS appointment reminders', points: 3, priority: 'High', assignee: 'Priya Patel', column: 'backlog', story: 'As Compliance, SMS reminders must omit diagnosis/PHI and link into the authenticated portal.', criteria: ['Zero PHI in SMS payload', 'Includes secure login deep link', 'Logs opt-in consent'] },
    { id: 'MC-302', title: 'Legacy HL7 EHR chart sync retry adapter', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a clinician, patient charts must sync reliably even when the hospital EHR has nightly downtime.', criteria: ['Queues writes during 2h maintenance', 'Dead-letter alert on schema mismatch', 'Idempotent chart upserts'] },
    { id: 'MC-303', title: 'Encrypted WebRTC video consult room', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a patient, I want private encrypted video visits with my doctor on mobile or desktop.', criteria: ['End-to-end encrypted stream', 'Audio-only fallback on weak 3G', 'Zero recordings without explicit consent'] },
    { id: 'MC-304', title: 'Pre-seeded Clinical UAT sandbox accounts', points: 3, priority: 'Medium', assignee: 'Elena Brooks', column: 'backlog', story: 'As QA, doctors need 1-click sandbox logins with realistic dummy patients for 15-min UAT.', criteria: ['Synthetic non-PHI patient records', 'Zero setup steps for clinicians', 'Resets cleanly nightly'] },
    { id: 'MC-305', title: 'Wave-1 Pilot Clinic hypercare runbook', points: 5, priority: 'Medium', assignee: 'David Kim', column: 'backlog', story: 'As Ops, we need clear escalation paths before launching MediConnect in our first 2 clinics.', criteria: ['15-min SLA on P1 triage', 'Clinic floor champion contact sheet', 'Daily adoption metrics dashboard'] }
  ],
  learnhub: [
    { id: 'LH-401', title: 'Redis session cache & DB read-replica scaling', points: 8, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As Ops, LearnHub must sustain 75k concurrent exam logins without DB saturation.', criteria: ['Passes 75k virtual user load test', 'P95 API latency < 300ms', 'Zero dropped auth sessions'] },
    { id: 'LH-402', title: 'Offline localStorage exam answer auto-save', points: 5, priority: 'High', assignee: 'Marcus Vance', column: 'backlog', story: 'As a student, my typed exam answers must auto-save locally if campus Wi-Fi flickers.', criteria: ['Saves every 5 seconds locally', 'Auto-syncs on reconnect', 'Shows clear "Saved" indicator'] },
    { id: 'LH-403', title: 'WCAG 2.1 AA keyboard focus & timer contrast', points: 3, priority: 'High', assignee: 'Elena Brooks', column: 'backlog', story: 'As an accessibility auditor, every exam control must be keyboard-navigable with >=4.5:1 contrast.', criteria: ['Visible focus rings on all inputs', 'ARIA live region for time warnings', 'Passes Lighthouse Accessibility 100'] },
    { id: 'LH-404', title: 'Instructor bulk grade CSV export', points: 5, priority: 'Medium', assignee: 'Priya Patel', column: 'backlog', story: 'As a professor, I want to export exam scores into the university registrar format.', criteria: ['Matches registrar CSV schema', 'Handles 5,000+ rows smoothly', 'Sanitizes CSV formula injection'] },
    { id: 'LH-405', title: 'Custom campus color themes (Deferred)', points: 5, priority: 'Low', assignee: 'Priya Patel', column: 'backlog', story: 'As Marketing, custom department themes can ship after Fall Finals conclude.', criteria: ['De-scoped from Nov 1 critical path'] }
  ]
};

const KANBAN_COLUMNS = [
  { id: 'backlog', title: 'Product Backlog', max: null, accent: 'bg-slate-400' },
  { id: 'todo', title: 'To Do', max: 8, accent: 'bg-indigo-500' },
  { id: 'inprogress', title: 'In Progress', max: 5, accent: 'bg-amber-500' },
  { id: 'inreview', title: 'In Review', max: 3, accent: 'bg-purple-500' },
  { id: 'done', title: 'Done', max: null, accent: 'bg-emerald-500' }
];

// =========================================================================
// RICE LAB FEATURES BY PdM PROJECT
// =========================================================================
const RICE_BY_PROJECT = {
  fitpulse: [
    { id: 'r1', name: '10-Min Bounce-Back Workouts', desc: 'Guilt-free short sessions triggered when a user misses a scheduled day.', reach: 85, impact: 3, confidence: 90, effort: 2, strategic: true },
    { id: 'r2', name: '3-Step Fast Onboarding', desc: 'Cut signup from 9 screens to 3 and launch Day-1 workout in 60 seconds.', reach: 95, impact: 3, confidence: 85, effort: 2, strategic: true },
    { id: 'r3', name: 'Accountability Duo Challenges', desc: 'Invite 1 friend for a 14-day streak challenge with shared badges.', reach: 65, impact: 2, confidence: 75, effort: 3, strategic: true },
    { id: 'r4', name: 'AI Computer-Vision Form Coach', desc: 'Real-time camera pose estimation during squats and push-ups.', reach: 45, impact: 3, confidence: 50, effort: 8, strategic: false },
    { id: 'r5', name: 'Custom 3D Virtual Gym Avatars', desc: 'Unlockable skins and virtual locker rooms for beta users.', reach: 30, impact: 1, confidence: 40, effort: 7, strategic: false },
    { id: 'r6', name: 'Enterprise HR Wellness Portal', desc: 'Admin billing & reporting dashboard for one early corporate prospect.', reach: 15, impact: 2, confidence: 55, effort: 6, strategic: false }
  ],
  flowstate: [
    { id: 'f1', name: 'Team Slack Focus-Sync & Shared Calendars', desc: 'High-intent team collaboration upgrade trigger for Pro seats.', reach: 80, impact: 3, confidence: 85, effort: 2, strategic: true },
    { id: 'f2', name: 'SAML SSO & Admin Seat Controls', desc: 'Reusable enterprise security foundation unlocking mid-market deals.', reach: 60, impact: 3, confidence: 90, effort: 2, strategic: true },
    { id: 'f3', name: 'Automated Manager Weekly Digests', desc: 'Multi-threads value across team leads to prevent single-champion churn.', reach: 75, impact: 2.5, confidence: 80, effort: 2, strategic: true },
    { id: 'f4', name: 'Bespoke On-Prem Oracle Connector', desc: 'One-off custom integration requested by a single prospect.', reach: 10, impact: 2, confidence: 50, effort: 8, strategic: false },
    { id: 'f5', name: 'AI Ambient Lo-Fi Music Generator', desc: 'Fun creative feature with unclear impact on paid B2B conversion.', reach: 40, impact: 1, confidence: 45, effort: 5, strategic: false },
    { id: 'f6', name: 'Custom Desktop Theme Marketplace', desc: 'Cosmetic UI customization requested by free power users.', reach: 50, impact: 1, confidence: 60, effort: 6, strategic: false }
  ],
  greentrack: [
    { id: 'g1', name: 'Audit-Ready EU CSRD Report Generator', desc: 'Automated compliance export saving $40K+ in annual consultant fees.', reach: 90, impact: 3, confidence: 90, effort: 3, strategic: true },
    { id: 'g2', name: 'Transparent Emission Lineage & Confidence Flags', desc: 'Shows Verified vs. Estimated source methodology for external auditors.', reach: 85, impact: 3, confidence: 85, effort: 2, strategic: true },
    { id: 'g3', name: '5-Min CSRD Readiness Calculator', desc: 'Self-serve diagnostic lead magnet for mid-market CFOs.', reach: 75, impact: 2.5, confidence: 80, effort: 2, strategic: true },
    { id: 'g4', name: 'Employee Eco-Badge Leaderboard', desc: 'Gamified consumer-style widget not tied to CFO compliance budget.', reach: 35, impact: 1, confidence: 45, effort: 5, strategic: false },
    { id: 'g5', name: 'Blockchain Carbon Credit Minting', desc: 'Complex speculative infrastructure with low near-term buyer demand.', reach: 15, impact: 1.5, confidence: 30, effort: 9, strategic: false },
    { id: 'g6', name: 'Custom Satellite Forest Imagery Feed', desc: 'Expensive data pipeline unrequested by core mid-market buyers.', reach: 20, impact: 2, confidence: 40, effort: 8, strategic: false }
  ]
};

// =========================================================================
// STAKEHOLDER ARENA — REAL-WORLD MULTI-TURN NEGOTIATIONS + STAR INTERVIEW PREP
// =========================================================================
const STAKEHOLDER_SCENARIOS = [
  {
    id: 'ceo_scope',
    category: 'Executive Pushback',
    difficulty: 'Senior',
    interviewQuestion: '"Tell me about a time you had to push back on a CEO or senior executive requesting an unrealistic deadline."',
    stakeholder: 'Elena Martinez (CEO)',
    context: 'Two weeks before a board meeting, the CEO messages Slack demanding a full AI Analytics module in 5 days—your Tech Lead estimated 4 weeks.',
    turns: [
      {
        prompt: '"The board loves AI right now. I need the full AI Analytics dashboard live by Friday so I can demo it. Make it happen!"',
        choices: [
          { id: 'A', label: 'Frame Trade-Offs + Offer Thin Slice', text: 'Acknowledge the board goal, share the 4-week engineering estimate clearly, and propose shipping a real-data interactive prototype or single high-impact KPI summary by Friday without breaking Sprint commitments.', score: 25, pushback: '"I appreciate the speed idea, but won\'t the board think a single KPI widget looks unfinished? Why can\'t the team just pull late nights for 4 days?"', quality: 'good' },
          { id: 'B', label: 'Flat Refusal', text: '"No, that\'s impossible. Engineering said 4 weeks and our Sprint is locked."', score: 8, pushback: '"You\'re not being a strategic partner here. I\'m asking how we win the board meeting, not for an excuse."', quality: 'neutral' },
          { id: 'C', label: 'Blind Agreement', text: '"Got it! I\'ll tell engineering to drop everything and work all weekend."', score: 0, pushback: '"Great—I\'m putting the full live demo on the board agenda right now." (High burnout & crash risk!)', quality: 'bad' }
        ]
      },
      {
        prompt: 'How do you handle the CEO\'s pushback and close the alignment?',
        choices: [
          { id: 'A', label: 'Quantify Risk + Co-Own the Narrative', text: 'Show the concrete risk of rushing untested AI queries (wrong board numbers + delaying our Q1 revenue release by 2 weeks), and offer to co-script a crisp 3-minute live demo of the validated MVP widget plus the 4-week roadmap.', score: 25, feedback: 'Executive-grade negotiation! You stayed aligned on the CEO\'s actual goal (impressing the board) while protecting product integrity and team health.', quality: 'good' },
          { id: 'B', label: 'Cave Under Pressure', text: 'Agree to mandate weekend overtime anyway so you don\'t disappoint her.', score: 5, feedback: 'Caving leads to buggy demos, missed Q1 commitments, and eroded engineering trust.', quality: 'bad' },
          { id: 'C', label: 'Escalate to CTO', text: 'Forward the thread to the CTO and let them argue with the CEO.', score: 10, feedback: 'Passing the buck abdicates core PM ownership over scope trade-offs.', quality: 'neutral' }
        ]
      }
    ],
    star: {
      situation: 'Two weeks before a board meeting, the CEO requested a 4-week AI Analytics module in 5 days.',
      task: 'Align on a credible board demo without derailing Q1 revenue commitments or burning out engineering.',
      action: 'I validated the underlying goal (showing AI momentum to the board), quantified the risk of rushing unverified metrics, and pitched a high-polish, real-data MVP KPI slice for Friday paired with a transparent 4-week rollout plan.',
      result: 'The CEO delivered a crash-free board demo, Q1 core milestones stayed on track, and leadership adopted a formal trade-off checklist for urgent requests.',
      lookFor: ['Empathy for executive intent before saying no', 'Data-backed trade-off framing (Option A vs. Option B)', 'Creative scope slicing instead of binary yes/no'],
      redFlags: ['Blindly saying yes and burning out engineers', 'Rigidly quoting Agile rules without solving the business need']
    }
  },
  {
    id: 'eng_techdebt',
    category: 'Eng-PM Alignment',
    difficulty: 'Mid-Senior',
    interviewQuestion: '"Tell me about a time you disagreed with Engineering over prioritizing technical debt vs. new features."',
    stakeholder: 'Marcus Vance (Tech Lead)',
    context: 'Your Tech Lead refuses to start the #1 Q2 revenue feature, insisting the team needs a 3-week database refactor first.',
    turns: [
      {
        prompt: '"If we add another feature on top of this legacy billing table, deployments will take 2 hours and outages will double. I\'m blocking feature work for 3 weeks."',
        choices: [
          { id: 'A', label: 'Translate Debt into Business Metrics', text: 'Ask Marcus to quantify the exact failure rate and velocity drag, then co-design a phased approach: tackle the highest-risk bottleneck in 4 days now and allocate 20% ongoing capacity each sprint.', score: 25, pushback: '"Four days only fixes the billing locks, not the whole schema. How do I know Product won\'t quietly cancel the 20% debt allocation next sprint?"', quality: 'good' },
          { id: 'B', label: 'Pull Rank', text: '"Product owns the roadmap—start the revenue feature Monday and we\'ll think about tech debt next quarter."', score: 5, pushback: '"Fine, I\'ll note in writing that we warned you when billing goes down."', quality: 'bad' },
          { id: 'C', label: 'Freeze All Features for 3 Weeks', text: '"Okay, pause all product features for 3 weeks and do the full rewrite."', score: 10, pushback: '"Sales is going to be furious when they hear zero features ship this month."', quality: 'neutral' }
        ]
      },
      {
        prompt: 'How do you lock in mutual trust with Marcus?',
        choices: [
          { id: 'A', label: 'Make Debt Visible on the Roadmap', text: 'Put the 20% tech-debt budget directly on the shared quarterly roadmap as a tracked OKR (e.g., cut deploy time from 2h to 20m) so both Product and Eng co-own reliability.', score: 25, feedback: 'Outstanding PM-Eng partnership! Making reliability a shared metric builds lasting engineering trust.', quality: 'good' },
          { id: 'B', label: 'Give a Verbal Promise Only', text: 'Tell him "trust me, we\'ll fit it in whenever we have spare time."', score: 8, feedback: 'Verbal promises evaporate under deadline pressure—"spare time" never arrives.', quality: 'neutral' },
          { id: 'C', label: 'Complain to the VP of Engineering', text: 'Escalate Marcus as uncooperative.', score: 0, feedback: 'Escalating before collaborating destroys team psychological safety.', quality: 'bad' }
        ]
      }
    ],
    star: {
      situation: 'The Tech Lead wanted a 3-week feature freeze to refactor legacy billing tables right before a key revenue milestone.',
      task: 'Protect platform stability without stalling commercial delivery for a full month.',
      action: 'I partnered with Engineering to isolate the #1 outage driver (4-day targeted fix) and institutionalized a visible 20% per-sprint reliability allocation tied to deployment-time KPIs.',
      result: 'Zero billing outages during the Q2 launch, deployment time dropped 70% over two sprints, and PM-Eng trust reached an all-time high.',
      lookFor: ['Treating tech debt as a business risk, not an annoyance', 'Incrementally de-risking instead of all-or-nothing rewrites', 'Shared accountability on the roadmap'],
      redFlags: ['Treating engineers as order-takers', 'Approving multi-week rewrites without quantifying business impact']
    }
  },
  {
    id: 'p1_bug_launch',
    category: 'Release Crisis',
    difficulty: 'Senior',
    interviewQuestion: '"Tell me about a time a critical bug surfaced right before a major launch. How did you decide Go vs. No-Go?"',
    stakeholder: 'Elena Brooks (QA) & Liam (Marketing)',
    context: 'Two hours before a press-announced launch, QA discovers a P1 bug affecting 12% of Safari mobile users during checkout.',
    turns: [
      {
        prompt: 'Marketing says press emails go out in 2 hours and cannot be stopped. QA says 12% of Safari mobile users hit a frozen Pay button. What\'s your immediate move?',
        choices: [
          { id: 'A', label: 'Assess Blast Radius + Time-Box Hotfix', text: 'Pull Eng, QA, and Marketing into a 10-minute triage: confirm whether a Safari hotfix or feature-flagged fallback (redirect Safari to Apple Pay/hosted checkout) can ship in 90 minutes, and set a hard Go/No-Go cutoff.', score: 25, pushback: '"Eng says a clean fix needs 4 hours, not 90 minutes. Marketing is begging to launch anyway and patch tonight."', quality: 'good' },
          { id: 'B', label: 'Launch Blindly', text: '"Press is already scheduled—launch now and hope Safari users retry on Chrome."', score: 0, pushback: '"12% of our launch traffic will hit a broken checkout and tweet screenshots!"', quality: 'bad' },
          { id: 'C', label: 'Cancel Launch Immediately Without Triage', text: '"Abort everything and push launch back 2 weeks."', score: 10, pushback: '"Wait—we didn\'t even check if a 4-hour delay or fallback works!"', quality: 'neutral' }
        ]
      },
      {
        prompt: 'With a 4-hour clean fix needed, what is your final Go/No-Go decision?',
        choices: [
          { id: 'A', label: 'Hold Launch 4 Hours + Align Comms', text: 'Call a 4-hour launch hold (same-day afternoon release), have Marketing shift the email blast window by 4 hours, verify the Safari fix in staging with QA sign-off, and ship cleanly at 100% reliability.', score: 25, feedback: 'Calm, decisive release leadership! A 4-hour delay is forgotten by tomorrow; a broken launch-day checkout burns PR spend permanently.', quality: 'good' },
          { id: 'B', label: 'Ship Broken & Apologize Later', text: 'Launch with the broken Safari button and tell Support to brace for tickets.', score: 0, feedback: 'Wasting peak PR traffic on a known P1 checkout bug destroys conversion and brand trust.', quality: 'bad' },
          { id: 'C', label: 'Let Marketing & QA Vote', text: 'Step back and let Marketing and QA fight it out.', score: 5, feedback: 'In a launch crisis, the PM owns the Go/No-Go recommendation.', quality: 'bad' }
        ]
      }
    ],
    star: {
      situation: 'Two hours before a press-backed launch, QA found a P1 checkout freeze impacting 12% of mobile Safari users.',
      task: 'Make a fast, objective Go/No-Go call balancing PR commitments against conversion loss.',
      action: 'I ran a 10-minute cross-functional triage, quantified the revenue/reputation impact of 12% broken launch traffic, and secured a 4-hour fix + email-send shift rather than launching broken or delaying weeks.',
      result: 'We launched the same afternoon with 99.8% checkout success, zero P1 escalations, and full PR coverage intact.',
      lookFor: ['Structured triage under pressure (blast radius, fix ETA, workarounds)', 'Clear ownership of the Go/No-Go decision', 'Proactive stakeholder communication'],
      redFlags: ['Shipping known P1 payment bugs for vanity press dates', 'Indecisiveness or blaming QA for finding a bug late']
    }
  },
  {
    id: 'metric_drop',
    category: 'Product Sense & Root Cause',
    difficulty: 'Senior',
    interviewQuestion: '"Our core conversion / North Star metric dropped 18% this week. Walk me through how you investigate and respond."',
    stakeholder: 'Elena Martinez (CEO) & Sofia (Data)',
    context: 'Monday 9 AM executive review: Weekly Active Conversion dropped 18% over the weekend, and leadership wants an answer fast.',
    turns: [
      {
        prompt: '"Why did conversion tank 18% this weekend? Was it our Friday release, a competitor promo, or broken tracking? Should we roll back Friday\'s code right now?"',
        choices: [
          { id: 'A', label: 'Structured Isolation Before Acting', text: 'First verify telemetry/logging integrity (rule out tracking bug), then slice the drop by platform (iOS/Android/Web), geo, funnel step, and cohort, and check Friday\'s release diff before deciding on a rollback.', score: 25, pushback: '"Telemetry is valid! Slicing shows Web & iOS are flat, but Android checkout dropped 52% right after Friday\'s v4.2 release."', quality: 'good' },
          { id: 'B', label: 'Guess Competitor Pricing', text: '"It\'s probably our competitor\'s weekend sale—let\'s launch a 20% discount coupon right now."', score: 0, pushback: '"Wait—we haven\'t even checked if our own app is broken!"', quality: 'bad' },
          { id: 'C', label: 'Roll Back Every Service Blindly', text: '"Roll back every backend and frontend deploy from the last 2 weeks immediately."', score: 10, pushback: '"Rolling back unrelated services could break active migrations."', quality: 'neutral' }
        ]
      },
      {
        prompt: 'Data confirms Android v4.2 caused a 52% drop at the shipping step. What next?',
        choices: [
          { id: 'A', label: 'Targeted Rollback + Post-Mortem Guardrail', text: 'Roll back Android v4.2 (or toggle off its feature flag) immediately, confirm conversion recovers within 1 hour, brief executives, and add an automated Android funnel alert to prevent recurrence.', score: 25, feedback: 'Textbook root-cause analysis! You avoided panic guessing, isolated the exact segment in minutes, and closed the systemic gap.', quality: 'good' },
          { id: 'B', text: 'Wait until next Friday\'s scheduled release to fix Android.', label: 'Wait for Next Sprint', score: 0, feedback: 'Leaving a 52% Android conversion drop live for 5 days bleeds huge revenue.', quality: 'bad' },
          { id: 'C', label: 'Blame the Android Engineer', text: 'Call out the Android developer publicly in the executive meeting.', score: 0, feedback: 'Blame culture hides bugs; fix the release guardrail instead.', quality: 'bad' }
        ]
      }
    ],
    star: {
      situation: 'Weekly conversion dropped 18% over a weekend right before Monday\'s executive review.',
      task: 'Isolate the true root cause quickly without making knee-jerk pricing or engineering mistakes.',
      action: 'I verified analytics integrity first, segmented by platform/funnel/release, isolated a 52% Android-only drop tied to v4.2, triggered a targeted rollback, and added automated platform-level funnel alerts.',
      result: 'Conversion rebounded to baseline within 90 minutes and future platform regressions were caught in staging.',
      lookFor: ['Validating data/logging before hypothesizing', 'MECE segmentation (platform, geo, funnel step, internal vs. external)', 'Closing the loop with monitoring guardrails'],
      redFlags: ['Jumping straight to solutions (discounts, redesigns) before diagnosing', 'Not checking internal deploys or tracking bugs first']
    }
  }
];


// =========================================================================
// EXIT COMPETENCY ASSESSMENT (10 PM + 10 PdM REAL-WORLD SCENARIOS)
// =========================================================================
const PM_EXIT_EXAM = [
  {
    id: 'pmq1',
    domain: 'Scope Bargaining',
    scenario: 'Two weeks before an immovable regulatory launch date, the Executive Sponsor demands adding a custom reporting module estimated at 3 weeks of engineering.',
    options: [
      { id: 'A', text: 'Present the exact 3-week impact transparently, protect the regulatory MVP for launch day, and offer a CSV export workaround now with the full reporting module slated for Sprint +1.', correct: true },
      { id: 'B', text: 'Accept the scope quietly and ask engineering to work nights and weekends to absorb it.', correct: false },
      { id: 'C', text: 'Reject the request via email citing Scrum rules without proposing an alternative.', correct: false },
      { id: 'D', text: 'Cut automated QA and regression testing to make room for the reporting module.', correct: false }
    ],
    rationale: 'When a date is immovable, scope is your primary lever. Offering a lean workaround (CSV export) solves the immediate business need without risking regulatory failure or burnout.'
  },
  {
    id: 'pmq2',
    domain: 'Executive Communication',
    scenario: 'A critical payment vendor slipped their API delivery by 10 days, making your launch date likely to slip by 1 week. Your weekly Steering Committee is tomorrow.',
    options: [
      { id: 'A', text: 'Keep the status "Green" this week and hope the team catches up before the next meeting.', correct: false },
      { id: 'B', text: 'Flag status "Amber/Red" proactively tomorrow, explain the exact vendor root cause, and present two concrete recovery options (1-week slip vs. launching with fallback gateway).', correct: true },
      { id: 'C', text: 'Blame the vendor publicly and ask the CEO to figure out what to do next.', correct: false },
      { id: 'D', text: 'Cancel tomorrow\'s Steering Committee until the vendor gives a firmer date.', correct: false }
    ],
    rationale: 'Avoiding "watermelon reporting" (green outside, red inside) builds executive trust. Always pair bad news with root cause and actionable options.'
  },
  {
    id: 'pmq3',
    domain: 'Cross-Team Dependencies',
    scenario: 'An upstream Platform team owns an auth service your checkout squad needs, but they just reprioritized their backlog and pushed your dependency out by 3 weeks.',
    options: [
      { id: 'A', text: 'Wait passively for 3 weeks while your engineers work on unrelated low-priority tickets.', correct: false },
      { id: 'B', text: 'Align both PMs/EMs immediately on business impact, agree on an interface contract so your team builds against mocks now, and escalate jointly if the shared launch date is at risk.', correct: true },
      { id: 'C', text: 'Have your engineers fork the Platform team\'s codebase secretly without telling them.', correct: false },
      { id: 'D', text: 'Send an angry Slack message to the Platform VP demanding they drop their own OKRs.', correct: false }
    ],
    rationale: 'Unblocking dependencies requires contract-first parallel work (mocks) plus calm, impact-based cross-team alignment.'
  },
  {
    id: 'pmq4',
    domain: 'Agile Flow & WIP',
    scenario: 'Mid-sprint, 7 tickets are piled up in "In Review / QA" (WIP limit: 3), while developers keep pulling brand-new tickets from "To Do."',
    options: [
      { id: 'A', text: 'Increase the WIP limit to 10 so nobody feels blocked.', correct: false },
      { id: 'B', text: 'Pause pulling new work and have developers swarm with QA to review PRs, fix defects, and clear the "In Review" bottleneck first.', correct: true },
      { id: 'C', text: 'Tell QA to skip edge-case testing so tickets move to Done faster.', correct: false },
      { id: 'D', text: 'Wait until the Sprint Retrospective next week to mention the bottleneck.', correct: false }
    ],
    rationale: '"Stop starting, start finishing." Swarming on an active bottleneck reduces cycle time and prevents end-of-sprint spillover.'
  },
  {
    id: 'pmq5',
    domain: 'Hierarchy & Team Conflict',
    scenario: 'Your Senior Architect and QA Lead clash sharply in standup—the Architect insists on merging a huge 2,000-line PR today, while QA refuses to sign off without 2 days of testing.',
    options: [
      { id: 'A', text: 'Side with the Senior Architect because they have higher seniority.', correct: false },
      { id: 'B', text: 'Take the discussion offline right after standup, review actual release risk together, split or feature-flag the merge safely, and uphold the agreed Definition of Done.', correct: true },
      { id: 'C', text: 'Let them argue for 30 minutes during daily standup until someone gives in.', correct: false },
      { id: 'D', text: 'Override QA and deploy directly to production yourself.', correct: false }
    ],
    rationale: 'Protecting standup focus, de-escalating offline, and anchoring on shared Definition of Done prevents both hierarchy bias and production outages.'
  },
  {
    id: 'pmq6',
    domain: 'Budget & Resource Cuts',
    scenario: 'Halfway through a 6-month project, Finance cuts contractor budget by 25%, removing one senior backend engineer starting next month.',
    options: [
      { id: 'A', text: 'Keep the exact same scope and deadline and expect the smaller team to work 25% faster.', correct: false },
      { id: 'B', text: 'Recalculate velocity immediately, facilitate a knowledge-transfer plan before the contractor exits, and re-baseline scope/timeline with the Sponsor in writing.', correct: true },
      { id: 'C', text: 'Stop documenting code to save engineering hours.', correct: false },
      { id: 'D', text: 'Hide the impact until Month 5 so Finance doesn\'t panic.', correct: false }
    ],
    rationale: 'Resource cuts directly alter capacity. Proactive knowledge transfer + immediate scope/schedule re-baselining prevents silent project failure.'
  },
  {
    id: 'pmq7',
    domain: 'Release Crisis & Go/No-Go',
    scenario: 'Three hours before a major launch, QA discovers a P1 bug where 10% of users on older iOS versions experience duplicate payment charges.',
    options: [
      { id: 'A', text: 'Launch anyway because 90% of users are unaffected and marketing emails are scheduled.', correct: false },
      { id: 'B', text: 'Call a No-Go hold immediately, triage fix vs. targeted iOS version block/rollback, and only launch once duplicate-charge risk is eliminated.', correct: true },
      { id: 'C', text: 'Hide the bug report and tell Support to issue manual refunds if customers complain.', correct: false },
      { id: 'D', text: 'Cancel the entire project permanently.', correct: false }
    ],
    rationale: 'Duplicate charges are a severe financial and trust defect. Protecting customer integrity beats hitting a marketing clock.'
  },
  {
    id: 'pmq8',
    domain: 'Client Bargaining',
    scenario: 'A fixed-price external client keeps adding "tiny UI tweaks" via informal Slack DMs that have now accumulated to 12 extra days of unplanned engineering work.',
    options: [
      { id: 'A', text: 'Keep doing them for free to maintain goodwill, even though the project is now losing money.', correct: false },
      { id: 'B', text: 'Document all informal requests in a formal Change Log, show their 12-day cumulative impact, and offer a clear choice: formal Change Request (cost/time) or swap equal scope out.', correct: true },
      { id: 'C', text: 'Ignore the client\'s Slack messages completely.', correct: false },
      { id: 'D', text: 'Bill them retroactively at the end of the project without prior notice.', correct: false }
    ],
    rationale: 'Death by a thousand "small tweaks" kills fixed-bid margins. Transparent change control preserves both client respect and project economics.'
  },
  {
    id: 'pmq9',
    domain: 'Risk & Failure Prevention',
    scenario: 'Your team is integrating with a legacy hospital API that nobody has tested yet, yet it sits unestimated at the end of Sprint 4.',
    options: [
      { id: 'A', text: 'Leave it in Sprint 4 so the team can finish easy UI screens first and show high early velocity.', correct: false },
      { id: 'B', text: 'Pull a time-boxed technical spike into Sprint 1 immediately to validate real payloads and burn down the highest technical risk early.', correct: true },
      { id: 'C', text: 'Add a 2-day buffer at the end of Sprint 4 and hope for the best.', correct: false },
      { id: 'D', text: 'Mark the risk as "Low" because the vendor\'s sales brochure says it is easy.', correct: false }
    ],
    rationale: 'Front-loading high-uncertainty integration spikes is one of the strongest predictors of on-time delivery.'
  },
  {
    id: 'pmq10',
    domain: 'Post-Launch Governance',
    scenario: 'Launch day succeeded! Two days later, checkout conversion quietly dips 6% on Android while everyone has already moved to the next project.',
    options: [
      { id: 'A', text: 'Ignore it—the project is officially closed in Jira.', correct: false },
      { id: 'B', text: 'Activate hypercare triage immediately, inspect Android release telemetry/errors, isolate the regression, and fix or roll back before closing hypercare.', correct: true },
      { id: 'C', text: 'Turn off alerting thresholds so the dashboard looks green again.', correct: false },
      { id: 'D', text: 'Wait until next quarter\'s roadmap planning to investigate.', correct: false }
    ],
    rationale: 'Shipping code is not project success—sustained post-launch outcome health during hypercare is.'
  }
];

const PDM_EXIT_EXAM = [
  {
    id: 'pdmq1',
    domain: 'Executive vs. User Trade-Off',
    scenario: 'Your CEO returns from a conference excited about adding a crypto wallet to your B2B productivity app, while user research shows 60% of churn stems from slow onboarding.',
    options: [
      { id: 'A', text: 'Build the crypto wallet immediately because the CEO requested it.', correct: false },
      { id: 'B', text: 'Validate the CEO\'s strategic goal, present onboarding churn data alongside opportunity cost, and propose fixing onboarding first while running a tiny 3-day demand test if crypto remains a hypothesis.', correct: true },
      { id: 'C', text: 'Tell the CEO their idea makes no sense in front of the entire all-hands meeting.', correct: false },
      { id: 'D', text: 'Secretly ignore the request and hope the CEO forgets about it.', correct: false }
    ],
    rationale: 'Great PdMs manage upward with evidence, empathy, and low-cost validation rather than blind compliance or public confrontation.'
  },
  {
    id: 'pdmq2',
    domain: 'Discovery & Evidence',
    scenario: 'Your single largest enterprise customer threatens to churn unless you build a custom workflow that zero other customers have requested (6 weeks of engineering).',
    options: [
      { id: 'A', text: 'Dig beneath the feature request to uncover the underlying job-to-be-done, see if a generalizable config/webhook solves it, and evaluate ARR at risk vs. platform roadmap cost.', correct: true },
      { id: 'B', text: 'Hard-code their exact bespoke workflow immediately without questioning it.', correct: false },
      { id: 'C', text: 'Refuse automatically without understanding how much revenue is at stake.', correct: false },
      { id: 'D', text: 'Promise to build it in 2 weeks even though engineering hasn\'t scoped it.', correct: false }
    ],
    rationale: 'Uncovering the root JTBD often reveals a reusable platform capability that retains the key account without turning your product into custom consulting.'
  },
  {
    id: 'pdmq3',
    domain: 'Prioritization & Opportunity Cost',
    scenario: 'You have 4 weeks of Q2 capacity. Option A: High-reach activation fix (RICE 120, 2w). Option B: Flashy AI feature with unproven demand (RICE 28, 4w). Marketing prefers Option B for a press release.',
    options: [
      { id: 'A', text: 'Build Option B solely for press coverage.', correct: false },
      { id: 'B', text: 'Prioritize Option A to fix core retention/activation economics first, align Marketing on customer-value messaging, and validate Option B via a lightweight prototype before committing 4 weeks.', correct: true },
      { id: 'C', text: 'Try to squeeze both Option A and Option B into 4 weeks without cutting scope.', correct: false },
      { id: 'D', text: 'Let Marketing and Engineering vote by show of hands.', correct: false }
    ],
    rationale: 'Opportunity cost is the heart of Product Management: compounding retention wins beat unvalidated PR bets.'
  },
  {
    id: 'pdmq4',
    domain: 'Pricing & Bargaining',
    scenario: 'Sales complains that prospects say your SaaS Pro tier is "too expensive" and demands an immediate 40% permanent price cut across the board.',
    options: [
      { id: 'A', text: 'Slash prices 40% tomorrow to boost close rates.', correct: false },
      { id: 'B', text: 'Audit win/loss notes and usage data first to test whether price, missing value proof, or wrong packaging/tiering is the true blocker before touching list price.', correct: true },
      { id: 'C', text: 'Ignore Sales feedback because Product doesn\'t care about pricing.', correct: false },
      { id: 'D', text: 'Give every sales rep unlimited authority to invent custom prices.', correct: false }
    ],
    rationale: '"Too expensive" is frequently a value-communication or tier-packaging problem, not a pure price problem. Diagnose before eroding margins.'
  },
  {
    id: 'pdmq5',
    domain: 'Experimentation Rigor',
    scenario: 'An A/B test on a new paywall shows +14% trial starts after 18 hours (n = 45 users). Leadership wants to ship it to 100% tonight.',
    options: [
      { id: 'A', text: 'Ship it immediately—14% is a clear winner!', correct: false },
      { id: 'B', text: 'Hold the experiment until it reaches pre-calculated statistical significance and covers a full weekly cycle, while also checking downstream paid conversion & refund rates.', correct: true },
      { id: 'C', text: 'Stop the test and assume paywalls don\'t matter.', correct: false },
      { id: 'D', text: 'Ship it to 100% and delete the control metrics.', correct: false }
    ],
    rationale: 'Early peeking on tiny samples causes false positives, and optimizing trial starts without checking paid conversion can actually hurt net revenue.'
  },
  {
    id: 'pdmq6',
    domain: 'Pivot vs. Persevere',
    scenario: 'Your consumer app gets 10,000 downloads/month from ads, but Day-30 retention has stayed flat at 6% for 4 straight months despite 3 UI redesigns.',
    options: [
      { id: 'A', text: 'Double ad spend to reach 20,000 downloads/month.', correct: false },
      { id: 'B', text: 'Pause scaling paid acquisition, interview churned vs. retained power users to find if any niche segment has strong PMF, and pivot the core value loop rather than polishing UI.', correct: true },
      { id: 'C', text: 'Launch a 4th visual redesign with new brand colors.', correct: false },
      { id: 'D', text: 'Add pop-up notifications every 2 hours to force users back.', correct: false }
    ],
    rationale: 'Flat 6% D30 retention is a Product-Market Fit problem, not an acquisition or UI paint problem.'
  },
  {
    id: 'pdmq7',
    domain: 'Eng-Product Alignment',
    scenario: 'Engineering warns that crash rates hit 4% and will worsen without a 2-week stability sprint, right as Sales wants a new dashboard for a trade show.',
    options: [
      { id: 'A', text: 'Quantify churn/rating impact of 4% crashes, protect the stability fix first, and equip Sales with a high-fidelity interactive prototype for the trade show.', correct: true },
      { id: 'B', text: 'Force Engineering to skip crash fixes and build the dashboard.', correct: false },
      { id: 'C', text: 'Tell Sales to skip the trade show.', correct: false },
      { id: 'D', text: 'Promise both in 1 week.', correct: false }
    ],
    rationale: 'Creative cross-functional trade-offs protect core product quality while still unblocking commercial moments.'
  },
  {
    id: 'pdmq8',
    domain: 'Ethical & Trust Trade-Offs',
    scenario: 'To hit a quarterly Net Revenue Retention target, a stakeholder suggests removing the online Cancel button and forcing users to call a phone line open 2 hours/day.',
    options: [
      { id: 'A', text: 'Implement it immediately to boost Q4 NRR.', correct: false },
      { id: 'B', text: 'Push back firmly—dark patterns trigger chargebacks, regulatory risk, and brand damage; instead implement an ethical cancel flow with pause options and exit-reason diagnostics.', correct: true },
      { id: 'C', text: 'Implement it silently for new users only.', correct: false },
      { id: 'D', text: 'Let Legal decide whether it\'s good UX.', correct: false }
    ],
    rationale: 'Short-term metric gaming via dark patterns destroys long-term brand equity and invites regulatory penalties.'
  },
  {
    id: 'pdmq9',
    domain: 'GTM & Launch Alignment',
    scenario: 'Marketing wants to announce a new AI feature as "General Availability" next Monday, but beta telemetry shows 22% accuracy failures on real customer inputs.',
    options: [
      { id: 'A', text: 'Launch as GA anyway and call it "fast iteration."', correct: false },
      { id: 'B', text: 'Align Marketing on an "Opt-In Beta / Early Access" framing with clear guardrails and accuracy exit criteria before full GA promotion.', correct: true },
      { id: 'C', text: 'Hide the accuracy numbers from Marketing.', correct: false },
      { id: 'D', text: 'Scrap the entire AI roadmap forever.', correct: false }
    ],
    rationale: 'Setting honest user expectations via Opt-In Beta captures real-world learning without burning brand trust.'
  },
  {
    id: 'pdmq10',
    domain: 'Beachhead PMF Scaling',
    scenario: 'Your Sean Ellis PMF survey is 29% overall, but 54% among mid-market CFOs using your compliance export (who renew at 120% NRR).',
    options: [
      { id: 'A', text: 'Double down on mid-market CFOs as your core beachhead—focus roadmap, positioning, and GTM on winning them before expanding adjacently.', correct: true },
      { id: 'B', text: 'Shut down the product because overall PMF is under 40%.', correct: false },
      { id: 'C', text: 'Build consumer features to raise scores among non-core segments.', correct: false },
      { id: 'D', text: 'Stop measuring PMF now that one segment is happy.', correct: false }
    ],
    rationale: 'Blended averages mask segment PMF. Dominating a passionate beachhead builds the foundation for sustainable scaling.'
  }
];


// =========================================================================
// END-OF-MODULE ASSESSMENT ENGINE (v2.4 — 16 Topics, Adaptive, Branching)
// =========================================================================
const ASSESSMENT_TOPICS = {
  pm: [
    { id: 'pm_agile', name: 'Agile and Scrum', icon: 'repeat', desc: 'Sprint discipline, WIP limits, backlog refinement, and empirical delivery.' },
    { id: 'pm_planning', name: 'Project Planning and Execution', icon: 'calendar-range', desc: 'Critical path, milestones, dependencies, and realistic scheduling.' },
    { id: 'pm_risk', name: 'Risk and Issue Management', icon: 'shield-alert', desc: 'Risk scoring, contingency triggers, mitigation, and crisis triage.' },
    { id: 'pm_stakeholder', name: 'Stakeholder Management', icon: 'users', desc: 'Executive alignment, upward communication, and expectation management.' },
    { id: 'pm_budget', name: 'Budget and Resource Management', icon: 'wallet', desc: 'Burn rate, staffing bottlenecks, trade-offs, and vendor constraints.' },
    { id: 'pm_governance', name: 'Project Governance', icon: 'scale', desc: 'Stage gates, compliance sign-off, escalation paths, and decision rights.' },
    { id: 'pm_change', name: 'Change Management', icon: 'git-pull-request', desc: 'Scope control, change requests, impact analysis, and adoption.' },
    { id: 'pm_delivery', name: 'Project Delivery', icon: 'rocket', desc: 'Go/No-Go readiness, release quality, cutover plans, and handoff.' }
  ],
  pdm: [
    { id: 'pdm_strategy', name: 'Product Strategy', icon: 'compass', desc: 'Positioning, competitive moats, pricing trade-offs, and North Star focus.' },
    { id: 'pdm_discovery', name: 'Product Discovery', icon: 'search', desc: 'Problem validation, opportunity sizing, and assumption testing.' },
    { id: 'pdm_roadmap', name: 'Product Roadmapping', icon: 'map', desc: 'Outcome-based roadmaps, sequencing bets, and horizon planning.' },
    { id: 'pdm_prioritization', name: 'Feature Prioritization', icon: 'sliders', desc: 'RICE trade-offs, opportunity cost, and saying no with evidence.' },
    { id: 'pdm_research', name: 'User Research', icon: 'message-square-text', desc: 'Interview rigor, avoiding bias, behavioral signals vs. opinions.' },
    { id: 'pdm_analytics', name: 'Product Analytics', icon: 'bar-chart-3', desc: 'Retention cohorts, funnel diagnostics, guardrails, and A/B rigor.' },
    { id: 'pdm_launch', name: 'Product Launch', icon: 'megaphone', desc: 'GTM readiness, phased rollouts, enablement, and launch risk.' },
    { id: 'pdm_lifecycle', name: 'Product Lifecycle Management', icon: 'refresh-cw', desc: 'Maturity optimization, sunsetting, migration ethics, and renewal.' }
  ]
};

const COMPETENCY_META = [
  { key: 'practical', label: 'Practical Knowledge', color: 'bg-indigo-500' },
  { key: 'decision', label: 'Decision-Making', color: 'bg-emerald-500' },
  { key: 'risk', label: 'Risk Management', color: 'bg-amber-500' },
  { key: 'stakeholder', label: 'Stakeholder Management', color: 'bg-sky-500' },
  { key: 'strategic', label: 'Strategic Thinking', color: 'bg-violet-500' }
];

function inferTopicForLevel(trackKey, levelObj) {
  if (!levelObj) return trackKey === 'pm' ? 'pm_agile' : 'pdm_strategy';
  const txt = `${levelObj.title || ''} ${levelObj.subtitle || ''} ${levelObj.category || ''}`.toLowerCase();
  if (trackKey === 'pm') {
    if (txt.includes('risk') || txt.includes('outage') || txt.includes('security') || txt.includes('incident') || txt.includes('bug')) return 'pm_risk';
    if (txt.includes('stakeholder') || txt.includes('ceo') || txt.includes('exec') || txt.includes('conflict') || txt.includes('client')) return 'pm_stakeholder';
    if (txt.includes('budget') || txt.includes('cost') || txt.includes('resource') || txt.includes('staff') || txt.includes('capacity')) return 'pm_budget';
    if (txt.includes('compliance') || txt.includes('hipaa') || txt.includes('audit') || txt.includes('gov') || txt.includes('pci') || txt.includes('legal')) return 'pm_governance';
    if (txt.includes('scope') || txt.includes('change') || txt.includes('creep') || txt.includes('pivot')) return 'pm_change';
    if (txt.includes('launch') || txt.includes('release') || txt.includes('delivery') || txt.includes('go/no') || txt.includes('deploy')) return 'pm_delivery';
    if (txt.includes('plan') || txt.includes('roadmap') || txt.includes('kickoff') || txt.includes('charter') || txt.includes('timeline')) return 'pm_planning';
    return 'pm_agile';
  } else {
    if (txt.includes('discover') || txt.includes('problem') || txt.includes('opportunity') || txt.includes('mvp')) return 'pdm_discovery';
    if (txt.includes('roadmap') || txt.includes('quarter') || txt.includes('horizon') || txt.includes('sequence')) return 'pdm_roadmap';
    if (txt.includes('rice') || txt.includes('priorit') || txt.includes('backlog') || txt.includes('trade')) return 'pdm_prioritization';
    if (txt.includes('research') || txt.includes('interview') || txt.includes('user') || txt.includes('persona') || txt.includes('feedback')) return 'pdm_research';
    if (txt.includes('analytic') || txt.includes('metric') || txt.includes('funnel') || txt.includes('churn') || txt.includes('a/b') || txt.includes('retention')) return 'pdm_analytics';
    if (txt.includes('launch') || txt.includes('gtm') || txt.includes('beta') || txt.includes('rollout')) return 'pdm_launch';
    if (txt.includes('sunset') || txt.includes('lifecycle') || txt.includes('migrate') || txt.includes('scale') || txt.includes('pricing')) return 'pdm_lifecycle';
    return 'pdm_strategy';
  }
}

function getTopicMeta(trackKey, topicId) {
  const list = ASSESSMENT_TOPICS[trackKey] || [];
  return list.find(t => t.id === topicId) || { id: topicId, name: trackKey === 'pm' ? 'Full PM Quest Track' : 'Full PdM Quest Track', icon: 'graduation-cap', desc: 'Comprehensive cross-domain assessment.' };
}

// Helper to keep question objects compact and rich (4 weighted options each)
function mkQ(id, track, topicId, difficulty, format, competency, scenario, moduleLink, options) {
  return { id, track, topicId, difficulty, format, competency, scenario, moduleLink, options };
}
function mkO(id, text, pts, tier, why, consequence, betterApproach) {
  return { id, text, pts, tier, why, consequence, betterApproach };
}

const TOPIC_ASSESSMENT_BANK = [
  // ==================== PM QUEST: AGILE AND SCRUM ====================
  mkQ('pma_1', 'pm', 'pm_agile', 'beginner', 'Situational Judgment', 'practical',
    'Mid-sprint, two engineers pull new backlog tickets before finishing their in-progress stories because QA review is slightly backed up. Your WIP limit of 3 is now at 5.',
    'Agile and Scrum — WIP Limits & Flow Efficiency', [
    mkO('A', 'Pause new pulls, swarm with QA to clear the review bottleneck, and restore the WIP limit of 3.', 100, 'Optimal',
      'Swarming resolves the actual constraint instead of hiding it behind more unfinished work.',
      'Cycle time stabilizes and committed sprint stories finish cleanly.', ''),
    mkO('B', 'Let them finish coding the new items today, then schedule a dedicated QA catch-up block tomorrow morning.', 70, 'Defensible Alternative',
      'Avoids immediate context-switch friction, though it temporarily allows inventory to pile up.',
      'Creates mild merge-conflict risk and delays feedback by 24 hours.', 'Address the bottleneck immediately by swarming rather than deferring QA.'),
    mkO('C', 'Raise the team WIP limit from 3 to 6 so the board stays green during the sprint.', 25, 'Suboptimal',
      'Changing the rule to hide a bottleneck destroys the diagnostic value of WIP limits.',
      'Unfinished carryover stories accumulate and velocity drops next sprint.', 'Keep the WIP limit intact and swarm on the blocked column.'),
    mkO('D', 'Reassign QA tickets to the Product Owner to test while engineers keep coding.', 15, 'High Risk',
      'Bypasses engineering quality ownership and overloads the Product Owner.',
      'Defects slip into release and team role boundaries break down.', 'Have engineers pair on test automation or peer verification to clear QA.')
  ]),
  mkQ('pma_2', 'pm', 'pm_agile', 'intermediate', 'Trade-Off Analysis', 'decision',
    'With 3 days left in a 2-week sprint, your team realizes a complex payment story is 40% larger than estimated and will miss the sprint goal if forced through.',
    'Agile and Scrum — Vertical Slicing & Sprint Commitments', [
    mkO('A', 'Collaborate with the PO and engineers to split a shippable vertical slice for the sprint goal and move edge cases to the next sprint.', 100, 'Optimal',
      'Preserves a potentially shippable increment while protecting quality and transparency.',
      'Core user value ships on time without hidden technical debt.', ''),
    mkO('B', 'De-scope a lower-priority unstarted story to free an engineer to pair on the payment story, then re-evaluate in 24 hours.', 80, 'Defensible Alternative',
      'Protects the primary sprint goal using explicit capacity trade-offs.',
      'Slightly increases coordination overhead but keeps focus on the highest value item.', 'Combine pairing with vertical slicing so you guarantee a shippable increment.'),
    mkO('C', 'Extend the sprint by 3 extra days so the original commitment is 100% completed.', 20, 'Suboptimal',
      'Breaks sprint cadence and masks estimation signals needed for future planning.',
      'Downstream release schedules and stakeholder trust in sprint dates erode.', 'Keep sprint timeboxes fixed and adjust scope transparently.'),
    mkO('D', 'Ask the team to skip automated unit tests for this story so it lands before Friday.', 10, 'High Risk',
      'Cutting quality on a payment flow creates severe production and compliance exposure.',
      'High likelihood of payment bugs and costly hotfixes in production.', 'Protect the Definition of Done and negotiate scope instead of quality.')
  ]),
  mkQ('pma_3', 'pm', 'pm_agile', 'advanced', 'Consequence-Based Question', 'strategic',
    'Leadership mandates using Story Points to rank individual developer productivity across squads. Velocity numbers immediately spike 40% while actual customer releases stagnate.',
    'Agile and Scrum — Anti-Patterns & Empirical Metrics', [
    mkO('A', 'Present data showing point inflation vs. flat cycle time, and propose outcome metrics (lead time, deployment frequency, defect rate) at the team level.', 100, 'Optimal',
      'Addresses Goodhart\'s Law with objective flow data rather than pushing back emotionally.',
      'Restores honest estimation and aligns leadership on real delivery outcomes.', ''),
    mkO('B', 'Standardize a cross-squad reference story scale first, then review with leadership after two sprints.', 65, 'Defensible Alternative',
      'Buys time and reduces cross-team noise, though it still leaves individual-ranking incentives intact.',
      'Gaming slows temporarily but resumes unless individual rankings are removed.', 'Directly decouple story points from individual performance reviews.'),
    mkO('C', 'Coach your team privately to keep estimates honest while other teams inflate theirs.', 25, 'Suboptimal',
      'Penalizes your own team unfairly in leadership comparisons without fixing the broken incentive.',
      'Team morale drops and engineers feel unprotected.', 'Escalate the systemic measurement flaw to leadership with flow metrics.'),
    mkO('D', 'Adopt the individual leaderboard to stay aligned with executive directives.', 5, 'High Risk',
      'Destroys psychological safety, pair programming, and code review collaboration.',
      'Senior engineers stop helping juniors and quality collapses.', 'Replace velocity leaderboards with team-level delivery and quality outcomes.')
  ]),

  // ==================== PM QUEST: PROJECT PLANNING & EXECUTION ====================
  mkQ('pmp_1', 'pm', 'pm_planning', 'beginner', 'Decision-Making Scenario', 'practical',
    'During project kickoff, the sponsor asks for a firm launch date before engineering has reviewed the third-party API documentation or integration dependencies.',
    'Project Planning and Execution — Progressive Elaboration', [
    mkO('A', 'Provide a target range tied to assumptions and schedule a 5-day technical discovery spike to lock a realistic baseline date.', 100, 'Optimal',
      'Balances executive need for visibility with engineering reality before committing.',
      'Avoids a false promise and surfaces API constraints early.', ''),
    mkO('B', 'Give a conservative padded date (2x gut estimate) with a note that it will be refined after discovery.', 75, 'Defensible Alternative',
      'Protects against optimism bias, though arbitrary padding can erode credibility if challenged.',
      'Keeps buffer intact but may trigger pushback on why it takes so long.', 'Anchor the range to explicit discovery milestones rather than arbitrary padding.'),
    mkO('C', 'Commit to the sponsor\'s preferred date to show confidence and plan to figure out the API later.', 15, 'High Risk',
      'Locks the team into an unvalidated deadline before knowing technical feasibility.',
      'Leads to crunch, missed dates, and broken trust.', 'Separate target dates from committed baselines until discovery completes.'),
    mkO('D', 'Refuse to give any date estimate until every single ticket is written and sized.', 35, 'Suboptimal',
      'Over-indexes on waterfall certainty and frustrates business planning.',
      'Sponsor loses confidence in project predictability.', 'Share a confidence-bounded range immediately and narrow it after a short spike.')
  ]),
  mkQ('pmp_2', 'pm', 'pm_planning', 'intermediate', 'Risk-Based Decision', 'risk',
    'A critical-path dependency on the Data Platform team slips by 10 days, threatening your Q3 launch milestone. Non-critical UI polish tasks are ahead of schedule.',
    'Project Planning and Execution — Critical Path & Dependency Management', [
    mkO('A', 'Build a mocked API contract to unblock your team in parallel, escalate the critical-path slip with mitigation options, and re-sequence integration testing.', 100, 'Optimal',
      'Decouples workstreams using contract mocking while transparently managing the critical path.',
      'Recovers most of the 10-day slip without burning out the team.', ''),
    mkO('B', 'Negotiate a temporary loan of one backend engineer to help the Data Platform team clear their blocker faster.', 80, 'Defensible Alternative',
      'Directly attacks the critical path constraint if onboarding ramp-up is fast.',
      'Accelerates the upstream dependency while slightly slowing internal tasks.', 'Combine contract mocking with targeted upstream support for maximum recovery.'),
    mkO('C', 'Keep your team busy polishing UI animations until the Data Platform team finishes.', 30, 'Suboptimal',
      'Spends capacity on non-critical polish while the true launch risk compounds.',
      'Integration bugs surface too late and the launch date still slips.', 'Focus all recovery energy on decoupling or accelerating the critical path.'),
    mkO('D', 'Hold off mentioning the slip in the weekly status report in case the Data Platform catches up.', 10, 'High Risk',
      'Hiding a critical-path slip removes leadership\'s window to help.',
      'Causes a surprise miss at launch and severe credibility loss.', 'Flag critical-path variances early with concrete recovery options.')
  ]),
  mkQ('pmp_3', 'pm', 'pm_planning', 'advanced', 'Trade-Off Analysis', 'strategic',
    'Three interdependent workstreams (Mobile, Payments, Legal) have conflicting schedules. Legal needs 3 weeks of review, Payments needs live sandbox data, and Marketing booked a non-refundable launch event.',
    'Project Planning and Execution — Integrated Master Scheduling', [
    mkO('A', 'Run an integrated dependency mapping session, start Legal review early on wireframes/draft terms, and define a gated soft-launch fallback if Payments certification lags.', 100, 'Optimal',
      'Fast-tracks Legal in parallel and builds a credible contingency around the fixed marketing event.',
      'Protects both compliance and the public launch moment.', ''),
    mkO('B', 'Recommend postponing the Marketing event immediately to absorb the worst-case sequential timeline.', 70, 'Defensible Alternative',
      'Eliminates schedule pressure completely, though it forfeits sunk marketing spend without testing parallelization.',
      'Delivers safely but incurs avoidable financial loss.', 'Exhaust fast-tracking and phased-launch options before cancelling fixed commitments.'),
    mkO('C', 'Let each lead manage their own timeline and sync at the weekly all-hands.', 20, 'Suboptimal',
      'Siloed schedules guarantee handoff collisions on tightly coupled deliverables.',
      'Legal rejects final copy days before launch.', 'Establish shared cross-functional milestones and early parallel reviews.'),
    mkO('D', 'Proceed with the public launch using placeholder terms and complete Legal review afterward.', 5, 'High Risk',
      'Creates severe regulatory and contractual liability.',
      'Potential legal injunction, fines, and forced rollback.', 'Never bypass mandatory legal/compliance gates; parallelize them instead.')
  ]),

  // ==================== PM QUEST: RISK & ISSUE MANAGEMENT ====================
  mkQ('pmr_1', 'pm', 'pm_risk', 'beginner', 'Risk-Based Decision', 'risk',
    'A single senior engineer holds all tribal knowledge of your legacy billing service. They have a 2-week vacation planned right before go-live.',
    'Risk and Issue Management — Single Point of Failure Mitigation', [
    mkO('A', 'Log the key-person risk now, schedule pair-programming and runbook documentation 4 weeks ahead, and have a backup engineer execute a dry-run deploy.', 100, 'Optimal',
      'Turns a high-impact single point of failure into a verified shared capability before the leave.',
      'Go-live stays resilient and the engineer takes a stress-free vacation.', ''),
    mkO('B', 'Ask the engineer to record walkthrough videos and document known issues before leaving.', 70, 'Defensible Alternative',
      'Captures useful knowledge quickly, though passive videos don\'t prove a backup can execute under pressure.',
      'Backup engineer may still stumble during an actual incident.', 'Add a hands-on dry-run by the backup engineer to validate readiness.'),
    mkO('C', 'Ask the engineer to stay on-call via laptop during their vacation just in case.', 25, 'Suboptimal',
      'Fails to fix the underlying risk and damages morale and retention.',
      'Burnout rises and coverage is still unreliable.', 'Build real team redundancy well before scheduled absences.'),
    mkO('D', 'Wait to see if any billing bugs actually occur during those two weeks.', 10, 'High Risk',
      'Passive acceptance of an avoidable high-impact operational risk.',
      'A minor billing issue turns into a multi-day outage.', 'Mitigate known single points of failure proactively.')
  ]),
  mkQ('pmr_2', 'pm', 'pm_risk', 'intermediate', 'Situational Judgment', 'decision',
    'A vendor SDK you rely on announces an unscheduled breaking deprecation 3 weeks before release. Your team is split between patching the old SDK or migrating to v2.',
    'Risk and Issue Management — Technical Risk Triage', [
    mkO('A', 'Timebox a 1-day impact spike on both options, score migration risk vs. support expiry, and present a recommendation with rollback criteria to stakeholders.', 100, 'Optimal',
      'Replaces guesswork with evidence and establishes clear decision criteria.',
      'Team aligns rapidly on the lowest-risk path with a defined fallback.', ''),
    mkO('B', 'Freeze on the current SDK if the vendor offers a 90-day grace window, and schedule the v2 migration for Sprint +1.', 80, 'Defensible Alternative',
      'Protects launch stability if the grace window is contractually confirmed.',
      'Avoids late-stage churn while scheduling debt paydown promptly.', 'Verify vendor SLA in writing and run a quick compatibility check.'),
    mkO('C', 'Immediately start migrating to v2 without checking downstream QA impact.', 25, 'Suboptimal',
      'Introduces massive unverified change right before release.',
      'Regression bugs multiply and derail launch readiness.', 'Evaluate migration blast radius before committing late in the cycle.'),
    mkO('D', 'Ignore the deprecation notice until after launch since it works in staging today.', 10, 'High Risk',
      'Risks sudden production breakage if the vendor cuts off endpoints.',
      'Unplanned outage right after customer rollout.', 'Verify exact cutoff dates and build an explicit contingency plan.')
  ]),
  mkQ('pmr_3', 'pm', 'pm_risk', 'advanced', 'Consequence-Based Question', 'risk',
    'Two days before a regulated healthcare launch, QA uncovers an intermittent race condition affecting 2% of patient record syncs. Reproducing it reliably has taken 12 hours with no root cause yet.',
    'Risk and Issue Management — Crisis Containment & Ethical Escalation', [
    mkO('A', 'Trigger a No-Go hold on the affected sync module, isolate root cause with a dedicated war room, and communicate transparent status plus a revised safe launch window to leadership.', 100, 'Optimal',
      'Protects patient data integrity and prevents silent corruption in a regulated domain.',
      'Short delay preserves clinical safety, regulatory compliance, and long-term trust.', ''),
    mkO('B', 'Propose launching read-only portal features on time while feature-flagging off the affected record-sync module until fixed.', 85, 'Defensible Alternative',
      'Contains patient safety risk while preserving partial launch value if dependencies allow.',
      'Stakeholders see progress without exposing users to data corruption.', 'Confirm with Clinical/Compliance that partial launch meets contract terms.'),
    mkO('C', 'Launch on schedule and plan to run a manual reconciliation script overnight for the 2% affected.', 20, 'Suboptimal',
      'Manual clean-up on clinical data is error-prone and misses real-time care decisions.',
      'High risk of clinical errors and audit violations.', 'Never ship unresolved data-integrity defects in regulated systems.'),
    mkO('D', 'Downplay the bug as a minor edge case since 98% of syncs succeed.', 5, 'High Risk',
      'Conceals a critical integrity defect with severe safety and legal consequences.',
      'Catastrophic patient safety failure and loss of regulatory certification.', 'Escalate data-integrity defects immediately as P0 launch blockers.')
  ]),

  // ==================== PM QUEST: STAKEHOLDER MANAGEMENT ====================
  mkQ('pms_1', 'pm', 'pm_stakeholder', 'beginner', 'Stakeholder Communication', 'stakeholder',
    'An executive sponsor sends an urgent Slack DM asking your team to add a custom dashboard export for a board meeting in 4 days, bypassing the agreed sprint backlog.',
    'Stakeholder Management — Managing Executive Requests', [
    mkO('A', 'Acknowledge the board goal, show the current sprint impact, and offer two concrete options: a fast CSV export now or swapping an equal-sized sprint item.', 100, 'Optimal',
      'Respects executive urgency while making trade-offs visible and protecting team focus.',
      'Sponsor feels supported and chooses the leanest path without derailing the sprint.', ''),
    mkO('B', 'Schedule a 15-minute alignment call with the sponsor and Product Owner to prioritize the request against sprint commitments.', 80, 'Defensible Alternative',
      'Brings the right decision-makers together cleanly before committing capacity.',
      'Prevents side-channel scope creep while maintaining rapport.', 'Come to the call prepared with a lightweight MVP option like CSV export.'),
    mkO('C', 'Quietly tell an engineer to build it over the weekend so the sponsor stays happy.', 20, 'Suboptimal',
      'Rewards side-channel bypasses and burns out your team.',
      'Sets an unsustainable precedent for future ad-hoc requests.', 'Make every unplanned addition an explicit scope or priority trade-off.'),
    mkO('D', 'Reply that Agile rules forbid mid-sprint changes and close the conversation.', 25, 'Suboptimal',
      'Sounds rigid and dismissive of a real business event.',
      'Executive views the PM as a blocker and routes around you next time.', 'Frame pushback around business trade-offs and lean alternatives, not dogma.')
  ]),
  mkQ('pms_2', 'pm', 'pm_stakeholder', 'intermediate', 'Situational Judgment', 'stakeholder',
    'Two senior VPs (Sales and Engineering) openly disagree in a steering committee over whether to prioritize enterprise SSO or platform reliability first. The meeting is stalling.',
    'Stakeholder Management — Resolving Executive Conflict', [
    mkO('A', 'Reframe around shared business outcomes (revenue at risk from outages vs. pipeline blocked by SSO), propose a timeboxed split or sequenced milestone, and align on a single decision owner.', 100, 'Optimal',
      'Converts a turf battle into a quantified business trade-off with clear ownership.',
      'Both VPs see their core concern addressed and commit to the sequenced plan.', ''),
    mkO('B', 'Table the debate for 48 hours and conduct 1:1 pre-alignment sessions with each VP using customer impact data before reconvening.', 80, 'Defensible Alternative',
      'De-escalates public tension and lets each leader save face.',
      'Slightly delays the decision by 2 days but increases buy-in.', 'Anchor the 1:1s on a shared decision matrix so the next meeting closes cleanly.'),
    mkO('C', 'Take a vote in the room and go with whichever side has more attendees.', 20, 'Suboptimal',
      'Majority voting in unbalanced rooms alienates the losing executive.',
      'Passive resistance slows execution after the meeting.', 'Use quantified criteria and explicit decision rights rather than headcount votes.'),
    mkO('D', 'Commit to delivering both in the same sprint to end the argument quickly.', 10, 'High Risk',
      'Creates an impossible promise that guarantees both initiatives fail.',
      'Missed deadlines trigger an even bigger conflict next month.', 'Never resolve executive disagreement by overcommitting team capacity.')
  ]),
  mkQ('pms_3', 'pm', 'pm_stakeholder', 'advanced', 'Stakeholder Communication', 'stakeholder',
    'Your biggest enterprise client threatens to cancel their renewal unless you deliver a bespoke feature that contradicts your multi-tenant architecture and delays 4 other clients.',
    'Stakeholder Management — Difficult Client Negotiation', [
    mkO('A', 'Uncover the client\'s underlying business workflow, propose a configurable workaround or phased roadmap commitment with exec sponsorship, and quantify the multi-client cost of bespoke forks.', 100, 'Optimal',
      'Separates the client\'s real need from their prescribed solution while protecting platform health.',
      'Retains the client without poisoning the codebase or breaking commitments to other accounts.', ''),
    mkO('B', 'Propose a paid Professional Services extension built outside the core codebase so core delivery stays on track.', 75, 'Defensible Alternative',
      'Isolates architectural risk and monetizes bespoke work if support boundaries are clear.',
      'Creates a long-term maintenance boundary you must govern carefully.', 'Always validate whether a native configurable solution solves 80% of the need first.'),
    mkO('C', 'Agree to the bespoke build immediately to save the renewal and push other clients back silently.', 15, 'High Risk',
      'Trades one account\'s short-term happiness for multi-client churn and permanent tech debt.',
      'Other clients escalate and engineering maintenance costs soar.', 'Involve executive leadership to evaluate total portfolio impact before agreeing.'),
    mkO('D', 'Send a blunt email declining the request because it is not on the roadmap.', 25, 'Suboptimal',
      'Abrupt refusal without empathy or alternatives escalates churn risk.',
      'Client escalates directly to your CEO.', 'Lead with discovery of their root problem and offer structured options.')
  ]),

  // ==================== PM QUEST: BUDGET & RESOURCE MANAGEMENT ====================
  mkQ('pmb_1', 'pm', 'pm_budget', 'beginner', 'Trade-Off Analysis', 'practical',
    'At the midpoint of a 6-month project, you have spent 62% of the budget while completing only 45% of planned scope (CPI = 0.73).',
    'Budget and Resource Management — Earned Value & Burn Rate Control', [
    mkO('A', 'Audit the root cost drivers immediately, forecast Estimate at Completion (EAC), and present scope-trimming or phasing options to the sponsor now.', 100, 'Optimal',
      'Early variance diagnosis preserves maximum leverage to course-correct before funds run dry.',
      'Sponsor can make informed scope vs. funding trade-offs with 3 months left.', ''),
    mkO('B', 'Pause non-essential contractor spend for 2 weeks while reviewing remaining backlog priorities with the Product Owner.', 75, 'Defensible Alternative',
      'Slows burn immediately while creating space to reprioritize.',
      'May temporarily slow velocity if contractors hold key tasks.', 'Pair spend controls with a formal EAC forecast for the sponsor.'),
    mkO('C', 'Wait until month 5 to see if the team speeds up and balances the budget naturally.', 15, 'High Risk',
      'Cost overruns rarely self-correct without structural intervention.',
      'Project runs out of money before core deliverables are finished.', 'Act as soon as CPI trends below 0.85.'),
    mkO('D', 'Cut QA and documentation hours to bring the remaining budget back to 100%.', 20, 'Suboptimal',
      'Shifts visible budget savings into hidden rework and production failures.',
      'Post-launch defects cost far more than the saved QA budget.', 'Reduce lower-value scope rather than cutting quality controls.')
  ]),
  mkQ('pmb_2', 'pm', 'pm_budget', 'intermediate', 'Decision-Making Scenario', 'decision',
    'Finance enforces an immediate 20% budget cut across Q4 projects. You must preserve the regulatory compliance launch while absorbing the reduction.',
    'Budget and Resource Management — Constrained Re-Baselining', [
    mkO('A', 'Ring-fence the mandatory compliance scope, defer nice-to-have enhancements to Phase 2, and re-baseline the schedule and KPIs with sponsor sign-off.', 100, 'Optimal',
      'Protects non-negotiable business value while transparently resetting expectations.',
      'Compliance launches on budget and Phase 2 stays cleanly scoped for next year.', ''),
    mkO('B', 'Renegotiate vendor licensing tiers and shift part of the UI work to internal shared services to absorb the cut.', 80, 'Defensible Alternative',
      'Reduces direct cash outlay without cutting scope, assuming internal capacity is genuinely free.',
      'Requires tight dependency management with shared services.', 'Combine vendor optimization with explicit Phase 2 scope boundaries.'),
    mkO('C', 'Spread a 20% cut evenly across every workstream and keep the original scope unchanged.', 20, 'Suboptimal',
      'Peanut-butter cuts underfund critical compliance work equally with low-value features.',
      'Everything slips and compliance misses its statutory deadline.', 'Prioritize ruthlessly rather than applying uniform cuts.'),
    mkO('D', 'Ask salaried staff to work unpaid overtime for two months to make up for cut contractors.', 10, 'High Risk',
      'Causes severe burnout, attrition, and quality degradation.',
      'Key engineers quit mid-quarter, worsening delivery capacity.', 'Adjust scope or timeline whenever funding is materially reduced.')
  ]),
  mkQ('pmb_3', 'pm', 'pm_budget', 'advanced', 'Consequence-Based Question', 'strategic',
    'Your project is 3 weeks behind schedule. The sponsor offers budget to add 4 brand-new contractors to a 5-person team with 4 weeks left until launch.',
    'Budget and Resource Management — Brooks\'s Law & Ramp-Up Economics', [
    mkO('A', 'Decline adding 4 generalists to core code (Brooks\'s Law); instead use budget to offload isolated, low-coupling tasks (test data, docs, migration scripts) or trim non-essential scope.', 100, 'Optimal',
      'Recognizes onboarding drag on late software projects and targets external help only where coupling is low.',
      'Core engineers stay focused on critical code and launch recovery improves.', ''),
    mkO('B', 'Accept only 1 senior specialist who already knows the stack to pair on the specific bottleneck.', 80, 'Defensible Alternative',
      'Minimizes communication overhead while adding targeted leverage.',
      'Helps if ramp-up is under 3 days; otherwise still carries slight drag.', 'Pair targeted help with scope de-risking so you don\'t rely solely on staffing.'),
    mkO('C', 'Accept all 4 contractors immediately so you can report higher headcount to leadership.', 15, 'High Risk',
      'Onboarding 4 new people pulls core engineers off delivery for 1–2 weeks.',
      'Project slips even further behind schedule while burning extra budget.', 'Apply Brooks\'s Law: adding manpower to a late software project makes it later.'),
    mkO('D', 'Decline the budget outright without proposing an alternative recovery plan.', 35, 'Suboptimal',
      'Correctly avoids onboarding drag but leaves the sponsor without a path to recover.',
      'Sponsor loses confidence and may impose a worse intervention.', 'Always pair a "no" on staffing with a concrete scope or decoupling plan.')
  ]),

  // ==================== PM QUEST: PROJECT GOVERNANCE ====================
  mkQ('pmg_1', 'pm', 'pm_governance', 'beginner', 'Situational Judgment', 'practical',
    'Two teams are building overlapping notification services because neither knew who had final architectural approval authority.',
    'Project Governance — Decision Rights & RACI Clarity', [
    mkO('A', 'Establish a lightweight RACI/DACI matrix naming one Accountable owner, convene both leads to consolidate on one service, and document the decision log.', 100, 'Optimal',
      'Fixes the root governance gap (unclear decision rights) and eliminates duplicated effort.',
      'Teams align quickly and future overlaps are prevented.', ''),
    mkO('B', 'Ask the Engineering Director to pick one service in this week\'s sync and pause the other.', 75, 'Defensible Alternative',
      'Resolves the immediate duplication quickly via hierarchy.',
      'Fixes today\'s symptom but may recur unless decision rights are documented.', 'Follow up by publishing clear decision ownership for shared services.'),
    mkO('C', 'Let both teams finish their versions and see which one performs better in production.', 20, 'Suboptimal',
      'Wastes engineering capacity and creates maintenance fragmentation.',
      'Double the cost and confused internal consumers.', 'Resolve architectural overlap before building duplicate systems.'),
    mkO('D', 'Send an email reminding everyone to read each other\'s Slack channels more carefully.', 15, 'High Risk',
      'Relies on passive awareness instead of clear governance.',
      'Duplication continues unchecked across teams.', 'Define explicit Accountable owners and lightweight architecture review gates.')
  ]),
  mkQ('pmg_2', 'pm', 'pm_governance', 'intermediate', 'Risk-Based Decision', 'risk',
    'A fast-moving product lead asks to skip the Security & Privacy stage gate for a beta launch because "only 50 pilot customers will use it."',
    'Project Governance — Compliance Gates & Risk-Based Exceptions', [
    mkO('A', 'Hold the security gate intact, offer a fast-track targeted review scoped to the pilot\'s data flow, and require written executive risk acceptance for any non-critical waiver.', 100, 'Optimal',
      'Balances delivery speed with non-negotiable security governance and auditability.',
      'Pilot launches safely without creating an undocumented compliance breach.', ''),
    mkO('B', 'Require full standard security review before any external customer touches the build, even if beta slips 1 week.', 80, 'Defensible Alternative',
      'Strongly protects compliance posture, though a scoped fast-track could save time.',
      'Zero security shortcuts, minor schedule pushback from product.', 'Check if Security can run a streamlined pilot-scoped review to avoid unnecessary delay.'),
    mkO('C', 'Allow the bypass for 50 users as long as they promise to run the security review before GA.', 15, 'High Risk',
      '50 real customer records still create full breach and regulatory liability.',
      'A data leak during beta triggers legal and reputational damage.', 'Never bypass security gates when real customer data is involved.'),
    mkO('D', 'Approve the bypass verbally so it doesn\'t slow down paperwork.', 5, 'High Risk',
      'Creates an unrecorded governance violation with personal and organizational liability.',
      'Audit failure and severe accountability fallout.', 'All governance exceptions must be risk-assessed and formally documented.')
  ]),
  mkQ('pmg_3', 'pm', 'pm_governance', 'advanced', 'Scenario-Based Multiple Choice', 'strategic',
    'During an enterprise program audit, you discover a partner team has been reporting "Green" status for 6 weeks while hiding a 4-week testing backlog to avoid executive scrutiny.',
    'Project Governance — Transparent Reporting & Psychological Safety', [
    mkO('A', 'Meet privately with the partner lead to verify facts, update the program dashboard to Red/Amber with a concrete recovery plan, and establish objective milestone criteria going forward.', 100, 'Optimal',
      'Restores governance integrity while replacing fear-based reporting with objective evidence.',
      'Leadership gets truthful visibility and can allocate real help before launch fails.', ''),
    mkO('B', 'Escalate the discrepancy immediately to the Program Sponsor with audit evidence so they intervene directly.', 70, 'Defensible Alternative',
      'Protects governance honesty rapidly, though bypassing a 1:1 check can damage cross-team trust.',
      'Fixes reporting fast but may make the partner team defensive.', 'Verify facts with the lead first so you bring both truth and a joint recovery plan.'),
    mkO('C', 'Give the partner team 2 more weeks to catch up quietly before changing the status color.', 15, 'High Risk',
      'Makes you complicit in "watermelon reporting" (green outside, red inside).',
      'Audit exposure worsens and recovery window vanishes.', 'Never conceal verified schedule slips in executive status reports.'),
    mkO('D', 'Keep reporting Green at the program level and note the testing delay only in a footnote.', 20, 'Suboptimal',
      'Buries a critical risk where executives will miss it.',
      'Stakeholders are blindsided at Go/No-Go.', 'Tie RAG status directly to objective milestone and defect thresholds.')
  ]),

  // ==================== PM QUEST: CHANGE MANAGEMENT ====================
  mkQ('pmc_1', 'pm', 'pm_change', 'beginner', 'Situational Judgment', 'practical',
    'A client casually mentions three "small tweaks" during a demo and assumes they will be included in next week\'s release at no extra cost.',
    'Change Management — Informal Scope Creep Control', [
    mkO('A', 'Capture the three items in the Change Log, run a quick effort/timeline impact estimate with the team, and review trade-offs with the client before committing.', 100, 'Optimal',
      'Keeps the relationship collaborative while ensuring every scope addition is consciously approved.',
      'Prevents silent scope creep and protects release predictability.', ''),
    mkO('B', 'Include the smallest 1-hour tweak as goodwill and formally log the other two as change requests.', 75, 'Defensible Alternative',
      'Builds rapport while protecting against larger scope creep, if boundaries are stated clearly.',
      'Works well only if the client understands it is a one-time exception.', 'Log all three visibly so even small goodwill items are accounted for.'),
    mkO('C', 'Absorb all three tweaks quietly to look responsive and keep the demo upbeat.', 15, 'High Risk',
      '"Small tweaks" routinely hide edge cases that blow up sprint commitments.',
      'Release slips and the client expects unlimited free changes.', 'Always assess impact before accepting new requirements.'),
    mkO('D', 'Tell the client during the demo that the contract is locked and no changes are allowed.', 30, 'Suboptimal',
      'Creates an adversarial tone when a structured change process exists for this exact purpose.',
      'Client feels unheard and relationship sours.', 'Welcome feedback warmly and route it through a transparent change request.')
  ]),
  mkQ('pmc_2', 'pm', 'pm_change', 'intermediate', 'Decision-Making Scenario', 'stakeholder',
    'Your new internal CRM rollout is technically ready, but regional sales reps are resisting the change and continuing to track leads in legacy spreadsheets.',
    'Change Management — Organizational Adoption & Resistance', [
    mkO('A', 'Interview resistant reps to uncover workflow friction, recruit respected regional champions, simplify top pain points, and tie leadership coaching to CRM usage.', 100, 'Optimal',
      'Treats resistance as a signal of workflow friction and builds peer-led adoption.',
      'Adoption climbs organically and data quality improves.', ''),
    mkO('B', 'Run a mandatory refresher training workshop and publish a quick-reference cheat sheet.', 65, 'Defensible Alternative',
      'Helps if resistance is purely a knowledge gap, though it misses incentive or workflow barriers.',
      'Temporary bump in logins followed by reversion to spreadsheets.', 'Diagnose root workflow friction and involve peer champions alongside training.'),
    mkO('C', 'Lock access to the legacy spreadsheets on Monday morning to force everyone onto the CRM.', 25, 'Suboptimal',
      'Forcing cutover before fixing usability friction triggers workarounds and anger.',
      'Reps keep offline notes and executive pipeline data becomes inaccurate.', 'Resolve key workflow pain points and build buy-in before sunsetting legacy tools.'),
    mkO('D', 'Declare the project complete since the software was delivered on time and on budget.', 10, 'High Risk',
      'Confuses technical deployment with realized business value.',
      'Project fails its ROI targets despite "green" delivery.', 'Measure change success by actual user adoption, not just go-live.')
  ]),
  mkQ('pmc_3', 'pm', 'pm_change', 'advanced', 'Trade-Off Analysis', 'decision',
    'Halfway through an ERP migration, a new tax regulation changes invoicing requirements. Adopting it adds 4 weeks; skipping it means launching non-compliant in 2 key regions.',
    'Change Management — Regulatory Change Control', [
    mkO('A', 'Submit a formal Change Request comparing two options: (1) phased regional rollout launching unaffected regions on time while adding tax compliance for the 2 regions, or (2) a 4-week full delay.', 100, 'Optimal',
      'Gives the Change Control Board structured, compliant business choices rather than a binary crisis.',
      'Preserves momentum in unaffected markets while guaranteeing full regulatory compliance.', ''),
    mkO('B', 'Freeze current scope to hit the original date and schedule a mandatory compliance patch for the week after launch.', 25, 'Suboptimal',
      'Operating even one week non-compliant in regulated tax regions carries legal penalties.',
      'Exposes the company to fines and retroactive invoice re-issuance.', 'Never launch non-compliant in regulated jurisdictions; use phased regional rollout.'),
    mkO('C', 'Recommend an immediate 4-week global delay so every region launches together cleanly.', 75, 'Defensible Alternative',
      'Guarantees compliance and single cutover simplicity, though it forfeits early value in unaffected regions.',
      'Safe delivery with a clear 4-week delay.', 'Evaluate whether unaffected regions can safely go live earlier to capture value.'),
    mkO('D', 'Ask engineers to squeeze the tax changes into the existing timeline without changing the date.', 10, 'High Risk',
      'Rushing complex tax logic without testing creates severe billing errors.',
      'Widespread invoicing bugs and compliance audit failures.', 'Re-baseline schedule or phase regions whenever mandatory regulatory scope expands.')
  ]),

  // ==================== PM QUEST: PROJECT DELIVERY ====================
  mkQ('pmd_1', 'pm', 'pm_delivery', 'beginner', 'Scenario-Based Multiple Choice', 'practical',
    'At your Go/No-Go meeting, all features pass functional QA, but the rollback plan has not been tested and support teams haven\'t seen the troubleshooting guide.',
    'Project Delivery — Operational Readiness & Cutover', [
    mkO('A', 'Hold Go for 24–48 hours to run a quick rollback rehearsal and brief Support on top failure modes before flipping production traffic.', 100, 'Optimal',
      'Operational readiness and safe rollback are mandatory parts of a responsible release.',
      'Launch proceeds smoothly and Support can handle early tickets confidently.', ''),
    mkO('B', 'Launch to 5% internal/canary users only while completing Support briefing and rollback verification before 100% rollout.', 80, 'Defensible Alternative',
      'Limits blast radius dramatically while completing operational readiness.',
      'Provides real telemetry safely if canary rollback is already automated.', 'Verify the rollback switch works even for a 5% canary.'),
    mkO('C', 'Approve Go since functional QA is green and Support can figure out tickets as they arrive.', 15, 'High Risk',
      'Unprepared support and untested rollback turn minor bugs into major outages.',
      'Support queue explodes and recovery takes hours instead of minutes.', 'Treat rollback testing and support enablement as non-negotiable launch gates.'),
    mkO('D', 'Delay the launch by 2 full weeks for a complete documentation rewrite.', 35, 'Suboptimal',
      'Disproportionate delay for a gap that can be closed in 1–2 days.',
      'Unnecessary schedule slip frustrates business stakeholders.', 'Focus on a lean, actionable runbook and tested rollback procedure.')
  ]),
  mkQ('pmd_2', 'pm', 'pm_delivery', 'intermediate', 'Consequence-Based Question', 'risk',
    'Ten minutes after launching a major checkout upgrade, error rates climb from 0.2% to 4.8%. Engineering thinks they can patch it live in 30 minutes.',
    'Project Delivery — Incident Response & Rollback Discipline', [
    mkO('A', 'Trigger the tested rollback immediately to stop customer revenue loss, then diagnose and fix the defect cleanly in staging.', 100, 'Optimal',
      'Prioritizes mean-time-to-recovery (MTTR) and protects live checkout revenue over optimistic live patching.',
      'Error rate drops back to 0.2% within minutes and root cause is fixed safely.', ''),
    mkO('B', 'Route 90% of traffic back to the legacy checkout while leaving 10% on the new build for 10 minutes to capture live logs.', 75, 'Defensible Alternative',
      'Contains most revenue loss while gathering diagnostic evidence if staging cannot reproduce it.',
      'Still impacts 10% of shoppers briefly; requires strict 10-minute cutoff.', 'Default to full rollback first unless live logs are strictly unavailable in staging.'),
    mkO('C', 'Give engineering 30 minutes to push a live hotfix directly to production.', 20, 'Suboptimal',
      'Live hotfixes under pressure frequently take longer and introduce secondary regressions.',
      '4.8% checkout failure bleeds revenue and customer trust for an hour or more.', 'Roll back first to restore stability, then patch calmly.'),
    mkO('D', 'Keep monitoring for another hour to see if the error rate settles down on its own.', 5, 'High Risk',
      'Passive inaction during an active 24x error-rate spike.',
      'Major revenue loss and executive escalation.', 'Pre-define automated rollback thresholds and execute them decisively.')
  ]),
  mkQ('pmd_3', 'pm', 'pm_delivery', 'advanced', 'Stakeholder Communication', 'stakeholder',
    'A flagship delivery finishes 2 weeks late due to an unexpected vendor outage and mid-project scope additions. The sponsor wants to skip the post-mortem and "move on."',
    'Project Delivery — Blameless Post-Mortems & Continuous Learning', [
    mkO('A', 'Advocate for a concise 45-minute blameless retrospective focused on 3 systemic improvements (vendor SLA checks, change-control gates, buffer triggers) so the next program ships on time.', 100, 'Optimal',
      'Frames the post-mortem as forward-looking ROI rather than backward-looking blame.',
      'Captures institutional learning and prevents repeating the same failure modes.', ''),
    mkO('B', 'Circulate a brief 1-page written lessons-learned summary asynchronously and ask leads to add action items.', 75, 'Defensible Alternative',
      'Respects calendar fatigue while still documenting key systemic takeaways.',
      'Lower cross-team discussion depth, but preserves core lessons.', 'Assign explicit owners and dates to the top 3 action items so they actually happen.'),
    mkO('C', 'Agree to skip the retrospective so you don\'t annoy the sponsor.', 20, 'Suboptimal',
      'Guarantees the organization repeats the exact same vendor and scope mistakes.',
      'Chronic late deliveries become normalized.', 'Keep post-mortems short, blameless, and action-oriented rather than skipping them.'),
    mkO('D', 'Write a detailed report naming which vendor rep and stakeholder caused each day of delay.', 10, 'High Risk',
      'Blame-focused reports destroy psychological safety and cause people to hide risks next time.',
      'Cross-functional collaboration breaks down.', 'Focus strictly on process and system gaps, never personal blame.')
  ]),

  // ==================== PDM QUEST: PRODUCT STRATEGY ====================
  mkQ('pdms_1', 'pdm', 'pdm_strategy', 'beginner', 'Trade-Off Analysis', 'strategic',
    'A well-funded competitor launches a flashy AI feature that gets social media buzz. Your CEO asks you to copy it immediately, even though your user interviews show onboarding friction is your #1 churn driver.',
    'Product Strategy — Focus vs. Competitor Feature Parity', [
    mkO('A', 'Present retention data showing onboarding fixes drive 3x higher LTV than copying the feature, and propose a small discovery spike to see if AI solves an actual user pain point.', 100, 'Optimal',
      'Anchors strategy in customer retention data while staying curious about genuine market shifts.',
      'Protects roadmap focus and earns executive respect through evidence.', ''),
    mkO('B', 'Propose a 2-week hackathon prototype of the AI feature while keeping 85% of engineering on onboarding fixes.', 75, 'Defensible Alternative',
      'Satisfies executive curiosity cheaply without hijacking the core retention roadmap.',
      'Slight focus split, but protects the main metric.', 'Define clear success criteria so the prototype doesn\'t quietly turn into unvalidated scope.'),
    mkO('C', 'Pivot the entire squad to clone the competitor\'s feature immediately.', 15, 'High Risk',
      'Reactive feature chasing leaves your core leaky bucket (onboarding churn) unfixed.',
      'Users still churn during onboarding and the cloned feature feels bolted on.', 'Solve proven core retention leaks before chasing competitor headlines.'),
    mkO('D', 'Dismiss the competitor\'s launch as hype without analyzing how it affects positioning.', 30, 'Suboptimal',
      'Ignores competitive intelligence that leadership cares about.',
      'CEO feels dismissed and may override your roadmap.', 'Pair data-backed pushback with a structured competitive assessment.')
  ]),
  mkQ('pdms_2', 'pdm', 'pdm_strategy', 'intermediate', 'Decision-Making Scenario', 'strategic',
    'Your B2B SaaS product has strong SMB adoption (self-serve) and growing enterprise inbound interest. Serving both simultaneously is stretching your 2-squad team thin.',
    'Product Strategy — ICP Focus & Strategic Sequencing', [
    mkO('A', 'Analyze LTV/CAC, expansion potential, and platform gaps for both segments; align leadership on one primary ICP for the next 2 quarters with clear criteria for expanding later.', 100, 'Optimal',
      'Replaces trying to please everyone with a quantified strategic choice.',
      'Product cohesion sharpens and win rates rise in the chosen segment.', ''),
    mkO('B', 'Keep SMB on a self-serve maintenance track while dedicating 70% capacity to top enterprise blockers (SSO, audit logs) for one quarter to test enterprise conversion.', 80, 'Defensible Alternative',
      'Uses a timeboxed strategic bet to validate enterprise willingness to pay.',
      'Carries some SMB churn risk if maintenance is neglected too long.', 'Set explicit exit criteria (e.g., 5 closed enterprise logos) to validate the bet.'),
    mkO('C', 'Split every sprint 50/50 between SMB polish and enterprise requests so neither side complains.', 20, 'Suboptimal',
      'Spreads thin capacity too wide, making the product mediocre for both segments.',
      'Enterprise deals stall on missing table-stakes and SMB UX stagnates.', 'Strategy requires explicit trade-offs; choose a primary horizon.'),
    mkO('D', 'Build custom one-off enterprise features on separate code branches to close deals fast.', 10, 'High Risk',
      'Forking the product destroys engineering velocity and SaaS margins.',
      'Maintenance nightmare halts innovation.', 'Never fork core SaaS architecture for bespoke deals.')
  ]),
  mkQ('pdms_3', 'pdm', 'pdm_strategy', 'advanced', 'Consequence-Based Question', 'strategic',
    'Raising subscription prices 20% could boost ARR by $1.8M, but Finance warns it may increase SMB churn by 6–8%. Leadership asks for your go-forward recommendation.',
    'Product Strategy — Pricing Architecture & Value Metric Alignment', [
    mkO('A', 'Propose value-aligned tiering (grandfather existing loyal cohorts temporarily, add clear Pro value, and A/B test new pricing on new signups first) with churn guardrails.', 100, 'Optimal',
      'Captures willingness-to-pay without triggering a trust backlash among existing customers.',
      'Tests elasticity safely and grows ARR with controlled churn.', ''),
    mkO('B', 'Roll out the 20% increase across all plans with 60 days\' notice and an annual lock-in discount option.', 75, 'Defensible Alternative',
      'Captures revenue faster and uses annual lock-in to soften churn shock.',
      'Higher immediate churn risk among price-sensitive monthly SMBs.', 'Test new pricing on acquisition cohorts first to validate elasticity.'),
    mkO('C', 'Apply the 20% increase silently on the next billing cycle to avoid noisy customer feedback.', 5, 'High Risk',
      'Surprise price hikes violate customer trust and trigger chargebacks and public backlash.',
      'Viral negative sentiment and severe brand damage.', 'Always communicate pricing changes transparently with clear notice and value.'),
    mkO('D', 'Reject any price increase indefinitely because churn might rise.', 30, 'Suboptimal',
      'Leaves significant revenue and margin on the table without testing value elasticity.',
      'Underfunds product investment compared to competitors.', 'Use controlled pricing experiments and packaging tiers instead of avoiding pricing.')
  ]),

  // ==================== PDM QUEST: PRODUCT DISCOVERY ====================
  mkQ('pdmd_1', 'pdm', 'pdm_discovery', 'beginner', 'Situational Judgment', 'practical',
    'Sales says 12 prospects asked for a "PDF Report Builder." Engineering estimates it will take 8 weeks to build.',
    'Product Discovery — Solution Requests vs. Underlying Problems', [
    mkO('A', 'Interview 5–6 of those prospects to uncover what decisions they make with the report, then test a lightweight prototype or CSV/template export before committing 8 weeks.', 100, 'Optimal',
      'Validates the underlying job-to-be-done before investing two months of engineering.',
      'Often reveals a 1-week solution that solves 90% of the real need.', ''),
    mkO('B', 'Build a quick clickable Figma mockup of the report builder and run usability checks with Sales and 3 prospects this week.', 80, 'Defensible Alternative',
      'Fast, cheap validation before writing code, though it assumes a report builder is the right solution.',
      'Prevents major UX misses while saving engineering time.', 'Start interviews with the problem workflow before showing the mockup.'),
    mkO('C', 'Put the 8-week PDF Report Builder straight into the next sprint because 12 prospects asked for it.', 20, 'Suboptimal',
      'Customers describe familiar solutions, not always the root workflow problem.',
      'High risk of spending 8 weeks building a feature with low actual usage.', 'Always run rapid problem discovery before large builds.'),
    mkO('D', 'Ignore Sales feedback because prospects aren\'t paying customers yet.', 25, 'Suboptimal',
      'Throws away valuable market signal on acquisition friction.',
      'Sales-Product trust erodes and pipeline blockers persist.', 'Treat Sales requests as discovery leads to investigate, not orders to execute blindly.')
  ]),
  mkQ('pdmd_2', 'pdm', 'pdm_discovery', 'intermediate', 'Decision-Making Scenario', 'decision',
    'Your discovery team has 3 competing product ideas for reducing checkout abandonment. Engineering only has bandwidth to build one this quarter.',
    'Product Discovery — Assumption Mapping & Rapid Experiments', [
    mkO('A', 'Identify the riskiest assumption for each idea and run 1-week low-cost tests (painted door, funnel replay, prototype test) to pick the winner with evidence.', 100, 'Optimal',
      'De-risks all three concepts cheaply before committing a full quarter of engineering.',
      'Highest-impact solution gets built with strong confidence.', ''),
    mkO('B', 'Pick the idea with the highest RICE score based on team estimates and start building immediately.', 65, 'Defensible Alternative',
      'Structured and fast, but relies on unvalidated assumptions for Reach and Impact.',
      'Moderate risk of picking the wrong bet if assumptions are off.', 'Validate the riskiest assumption with a quick 3–5 day experiment first.'),
    mkO('C', 'Build miniature versions of all 3 ideas simultaneously and ship them all.', 25, 'Suboptimal',
      'Dilutes quality and muddies measurement of what actually reduced abandonment.',
      'Three half-baked features fail to move the conversion needle.', 'Test fast, then focus engineering cleanly on the validated winner.'),
    mkO('D', 'Ask the most senior designer which idea feels best and commit to it.', 15, 'High Risk',
      'Relies on HiPPO/opinion rather than user behavior.',
      'High chance of building an aesthetically pleasing solution to the wrong bottleneck.', 'Ground selection in funnel data and user validation.')
  ]),
  mkQ('pdmd_3', 'pdm', 'pdm_discovery', 'advanced', 'Risk-Based Decision', 'risk',
    'A shiny new B2B marketplace concept passed user interviews enthusiastically ("I\'d totally use this!"), yet a pre-order landing page test got only 0.4% signup conversion.',
    'Product Discovery — Behavioral Evidence vs. Stated Intent', [
    mkO('A', 'Trust the behavioral signal over polite interview praise; diagnose whether the value prop, pricing, or targeting failed before investing any engineering.', 100, 'Optimal',
      'Recognizes that stated intent in interviews often suffers from courtesy bias, while real signups test true demand.',
      'Prevents building a costly product nobody actually adopts.', ''),
    mkO('B', 'Iterate the landing page messaging and run one more targeted traffic test with 200 qualified buyers before making a kill/pivot call.', 80, 'Defensible Alternative',
      'Rules out weak copy or wrong audience targeting before killing the idea.',
      'Cheap 1-week check that yields decisive evidence.', 'Set an explicit conversion threshold (e.g., >=5%) in advance to avoid moving goalposts.'),
    mkO('C', 'Proceed to build the full MVP anyway because interview quotes were glowing.', 15, 'High Risk',
      'Ignores hard behavioral disconfirmation in favor of confirmation bias.',
      'Months of engineering wasted on a zero-traction launch.', 'Weight behavioral commitment far higher than hypothetical interview compliments.'),
    mkO('D', 'Kill the idea immediately without checking why conversion was low.', 40, 'Suboptimal',
      'Avoids waste, but may discard a good problem that simply had poor messaging or wrong traffic.',
      'Missed learning on whether the problem itself was real.', 'Spend 2 days diagnosing why visitors bounced before closing the loop.')
  ]),

  // ==================== PDM QUEST: PRODUCT ROADMAPPING ====================
  mkQ('pdmrm_1', 'pdm', 'pdm_roadmap', 'beginner', 'Stakeholder Communication', 'stakeholder',
    'Executives treat your 12-month roadmap like a fixed delivery contract and get angry whenever Q4 features shift after Q1 learning.',
    'Product Roadmapping — Now / Next / Later & Outcome Roadmaps', [
    mkO('A', 'Shift to an outcome-based Now / Next / Later roadmap: firm commitments for Now, validated themes for Next, and exploratory problems for Later.', 100, 'Optimal',
      'Communicates appropriate levels of certainty across time horizons.',
      'Executives get visibility without treating 9-month hypotheses as rigid promises.', ''),
    mkO('B', 'Keep the quarterly Gantt chart but add a disclaimer footnote saying Q3–Q4 dates are subject to change.', 65, 'Defensible Alternative',
      'Easy transition, though visual timelines still subconsciously anchor people to exact dates.',
      'Still triggers friction when Q4 boxes move.', 'Replace distant feature dates with outcome themes and confidence bands.'),
    mkO('C', 'Stop sharing any roadmap beyond the current 2-week sprint.', 25, 'Suboptimal',
      'Leaves Sales, Marketing, and Leadership blind to strategic direction.',
      'Trust erodes and stakeholders feel excluded.', 'Share strategic direction clearly while distinguishing commitments from bets.'),
    mkO('D', 'Lock all 12 months of features upfront and refuse to adapt to user feedback.', 10, 'High Risk',
      'Turns the product org into a rigid feature factory.',
      'Ships outdated features while competitors adapt.', 'Keep long-term roadmaps anchored to outcomes, not rigid feature dates.')
  ]),
  mkQ('pdmrm_2', 'pdm', 'pdm_roadmap', 'intermediate', 'Trade-Off Analysis', 'decision',
    'Engineering warns that 30% of Q2 capacity is needed to fix database scaling debt, or checkout latency will double by Q4. Marketing wants 100% of Q2 on new referral features.',
    'Product Roadmapping — Balancing Platform Health & Growth', [
    mkO('A', 'Translate scaling debt into business risk (conversion drop from latency), allocate explicit platform capacity (~25–30%), and sequence the highest-ROI referral MVP alongside it.', 100, 'Optimal',
      'Connects technical health directly to revenue outcomes so stakeholders support balanced allocation.',
      'Both growth and platform reliability stay healthy through Q4.', ''),
    mkO('B', 'Dedicate Q2 to the referral launch and promise Engineering a full "tech debt sprint" in Q3.', 55, 'Defensible Alternative',
      'Works only if scaling risk truly won\'t trigger before Q3 and Q3 debt time is protected.',
      'High risk that Q3 priorities crowd out the promised debt work.', 'Embed continuous platform allocation every quarter rather than deferring it.'),
    mkO('C', 'Give 100% of Q2 to Marketing so referral numbers look great this quarter.', 15, 'High Risk',
      'Drives more referral traffic into a checkout system about to slow down and fail.',
      'Q4 peak season suffers severe latency and conversion collapse.', 'Never starve foundational scaling work ahead of growth surges.'),
    mkO('D', 'Give 100% of Q2 to Engineering refactoring and freeze all customer features.', 30, 'Suboptimal',
      'Over-corrects and stalls commercial momentum unnecessarily.',
      'Business stakeholders lose faith in product responsiveness.', 'Balance platform investment with focused, high-leverage customer value.')
  ]),
  mkQ('pdmrm_3', 'pdm', 'pdm_roadmap', 'advanced', 'Scenario-Based Multiple Choice', 'strategic',
    'Mid-quarter, a major platform partner announces an API shutdown in 60 days that affects 35% of your active users. Your current roadmap is fully allocated.',
    'Product Roadmapping — Forced Re-Prioritization & Communication', [
    mkO('A', 'Immediately re-prioritize the migration to P0, explicitly identify which lower-leverage roadmap bets are paused, and publish a clear stakeholder update explaining the trade-off.', 100, 'Optimal',
      'Protects 35% of active users while keeping capacity realistic through explicit de-scoping.',
      'Zero surprise user disruption and clear stakeholder alignment.', ''),
    mkO('B', 'Add the migration to the current sprint while trying to keep all existing roadmap commitments by trimming polish.', 45, 'Suboptimal',
      'Quietly overloads the team and degrades quality across both initiatives.',
      'Burnout rises and key features ship half-finished.', 'Make explicit stop-doing decisions whenever an urgent P0 enters the quarter.'),
    mkO('C', 'Assign one junior engineer to handle the migration on the side so the main roadmap stays untouched.', 20, 'Suboptimal',
      'Under-resources an existential risk affecting a third of active users.',
      'Migration misses the 60-day cutoff and breaks 35% of users.', 'Staff critical continuity risks appropriately and re-sequence lower-priority bets.'),
    mkO('D', 'Wait 30 days to see if the partner extends their deprecation deadline.', 10, 'High Risk',
      'Gambles 35% of user retention on hope.',
      'Catastrophic outage if the partner holds firm.', 'Start mitigation immediately while monitoring for any deadline extension.')
  ]),

  // ==================== PDM QUEST: FEATURE PRIORITIZATION ====================
  mkQ('pdmp_1', 'pdm', 'pdm_prioritization', 'beginner', 'Trade-Off Analysis', 'practical',
    'Feature A reaches 10,000 users with moderate impact (1.5), 80% confidence, and 2 person-months effort (RICE = 6,000). Feature B is an executive pet idea reaching 400 users with high impact (3), 50% confidence, and 4 person-months effort (RICE = 150).',
    'Feature Prioritization — RICE Discipline & Opportunity Cost', [
    mkO('A', 'Prioritize Feature A using the transparent RICE comparison, and explain the opportunity cost to the executive while offering a small validation check for Feature B later.', 100, 'Optimal',
      'Uses objective reach-and-effort math to defend high-leverage work constructively.',
      'Delivers 40x higher expected return per unit of effort.', ''),
    mkO('B', 'Build Feature A first, and carve out a 2-day discovery spike on Feature B to see if its reach or confidence is higher than assumed.', 80, 'Defensible Alternative',
      'Protects delivery of Feature A while respectfully stress-testing the executive\'s hypothesis.',
      'Builds trust and either strengthens or cleanly retires Feature B.', 'Ensure the spike stays strictly timeboxed.'),
    mkO('C', 'Build Feature B first because executives have higher organizational authority.', 15, 'High Risk',
      'Surrenders product rigor to HiPPO decision-making at massive opportunity cost.',
      '4 months of engineering yield minimal business impact.', 'Use transparent scoring and opportunity-cost framing to align executives.'),
    mkO('D', 'Inflate Feature B\'s reach estimate so the spreadsheet matches what the executive wants.', 5, 'High Risk',
      'Corrupts the prioritization framework and destroys team credibility.',
      'Nobody trusts product metrics or scoring anymore.', 'Keep prioritization inputs honest and evidence-backed.')
  ]),
  mkQ('pdmp_2', 'pdm', 'pdm_prioritization', 'intermediate', 'Situational Judgment', 'decision',
    'Customer Support reports 400 tickets/month about a confusing password reset flow (2-day fix). Meanwhile, Growth wants a new gamified streak badge (3-week build).',
    'Feature Prioritization — Quick Wins & Friction Removal', [
    mkO('A', 'Ship the 2-day password reset fix immediately to eliminate 400 monthly support tickets and login drop-off, then start the streak experiment.', 100, 'Optimal',
      'Captures immediate, high-confidence ROI and reduces operational drag for just 2 days of effort.',
      'Support load drops sharply and user retention improves before Growth starts.', ''),
    mkO('B', 'Assign one engineer to the 2-day fix while the rest of the squad starts discovery/design for the streak badge in parallel.', 90, 'Defensible Alternative',
      'Captures the quick win without delaying Growth kickoff at all.',
      'Maximizes parallel momentum across both goals.', 'Verify the quick win doesn\'t block critical shared dependencies.'),
    mkO('C', 'Defer the password reset fix to next quarter because it isn\'t a flashy growth feature.', 20, 'Suboptimal',
      'Leaves 1,200 preventable support tickets and frustrated users bleeding over the quarter.',
      'Support costs stay high and acquisition leaks at login.', 'Prioritize high-leverage friction fixes with tiny effort immediately.'),
    mkO('D', 'Cancel the streak badge permanently and only work on support tickets.', 35, 'Suboptimal',
      'Over-rotates into reactive maintenance at the expense of proactive growth.',
      'Product growth stalls.', 'Knock out high-ROI quick wins fast, then return to strategic growth bets.')
  ]),
  mkQ('pdmp_3', 'pdm', 'pdm_prioritization', 'advanced', 'Consequence-Based Question', 'strategic',
    'You have capacity for one Q3 bet: (1) Fixing a silent billing bug costing $15K/month in failed renewals, or (2) Launching a new enterprise analytics tier projected to add $25K/month in 6 months (50% confidence).',
    'Feature Prioritization — Risk-Adjusted Expected Value', [
    mkO('A', 'Fix the billing bug first (100% confidence, immediate $180K/yr cash recovery & trust protection), then invest in the analytics tier with validated enterprise demand.', 100, 'Optimal',
      'Prioritizes guaranteed, immediate revenue recovery and customer trust over uncertain delayed upside.',
      'Stops immediate revenue leakage and funds future growth cleanly.', ''),
    mkO('B', 'Scope the billing fix to a 1-week stabilization patch and start lightweight enterprise analytics discovery in parallel.', 85, 'Defensible Alternative',
      'Stops cash leakage quickly while keeping enterprise momentum alive.',
      'Strong balance if the billing fix is genuinely isolated.', 'Confirm the billing root cause is permanently resolved, not just band-aided.'),
    mkO('C', 'Prioritize the analytics tier because $25K/month sounds bigger than $15K/month.', 25, 'Suboptimal',
      'Ignores confidence weighting (50% x $25K = $12.5K expected value) and 6-month delay.',
      'Loses $90K in guaranteed renewals over 6 months while betting on an uncertain launch.', 'Always compare risk-adjusted, time-discounted expected value.'),
    mkO('D', 'Ask Finance to absorb the $15K/month billing loss so Product can focus purely on new features.', 10, 'High Risk',
      'Ignores broken core monetization and damages customer billing trust.',
      'Failed renewals compound and leadership loses faith in product stewardship.', 'Protect core revenue integrity before chasing speculative expansion.')
  ]),

  // ==================== PDM QUEST: USER RESEARCH ====================
  mkQ('pdmres_1', 'pdm', 'pdm_research', 'beginner', 'Situational Judgment', 'practical',
    'During a user interview for a new budgeting tool, your teammate asks: "Wouldn\'t you love an automated AI savings coach that helps you save more every week?"',
    'User Research — Eliminating Leading Questions', [
    mkO('A', 'Steer back to non-leading, past-behavior questions: "Walk me through the last time you tried to set aside savings—what worked and where did it break down?"', 100, 'Optimal',
      'Replaces hypothetical leading praise with concrete past behavioral evidence.',
      'Uncovers real user habits and actual pain points.', ''),
    mkO('B', 'Let the user answer, then immediately follow up by asking if they have ever paid for a savings tool before.', 75, 'Defensible Alternative',
      'Recovers some behavioral grounding after a leading prompt.',
      'Initial answer is still slightly biased, though follow-up adds reality.', 'Coach the team before interviews to avoid leading hypotheticals altogether.'),
    mkO('C', 'Record the user\'s "Yes, that sounds awesome!" as strong validation for building the AI coach.', 10, 'High Risk',
      'Classic false positive caused by courtesy bias and leading phrasing.',
      'Team builds a feature based on polite agreement rather than real need.', 'Never treat answers to leading hypotheticals as product validation.'),
    mkO('D', 'End the interview early because the question biased the rest of the session.', 30, 'Suboptimal',
      'Wastes a valuable participant slot when you can easily pivot to past-behavior questions.',
      'Loses rich context you could still gather.', 'Pivot smoothly to concrete stories from the user\'s recent past.')
  ]),
  mkQ('pdmres_2', 'pdm', 'pdm_research', 'intermediate', 'Risk-Based Decision', 'risk',
    'Your research sample for a major redesign consisted exclusively of 10 power users from your community Slack. They loved the dense, shortcut-heavy interface.',
    'User Research — Sampling Bias & Representative Cohorts', [
    mkO('A', 'Recognize power-user survivorship bias and test the redesign with 6–8 new or churned users before shipping broadly.', 100, 'Optimal',
      'Protects onboarding and mainstream usability from power-user blind spots.',
      'Reveals cognitive overload issues before they hurt new-user activation.', ''),
    mkO('B', 'Ship the dense layout as an optional "Pro Mode" toggle while keeping the default interface clean for new users.', 85, 'Defensible Alternative',
      'Delights power users without harming mainstream onboarding.',
      'Adds slight UI maintenance overhead for two modes, but protects both segments.', 'Still validate the default mode with newer users.'),
    mkO('C', 'Roll out the dense interface to 100% of users immediately since all 10 testers loved it.', 15, 'High Risk',
      'Power users represent a tiny fraction of acquisition; new users will feel overwhelmed.',
      'Day-1 activation drops sharply after launch.', 'Always sample across user tenure and skill levels.'),
    mkO('D', 'Discard the power-user feedback entirely and redesign from scratch.', 30, 'Suboptimal',
      'Throws away legitimate insights from your most engaged cohort.',
      'Misses opportunities to improve retention for advanced workflows.', 'Segment insights by persona rather than discarding one group.')
  ]),
  mkQ('pdmres_3', 'pdm', 'pdm_research', 'advanced', 'Decision-Making Scenario', 'decision',
    'Quantitative analytics show 60% of users abandon step 3 of onboarding, yet in-app surveys say users "love the clean design." Leadership is confused by the contradiction.',
    'User Research — Triangulating Quant & Qual Signals', [
    mkO('A', 'Run moderated task-completion sessions and session replays specifically on step 3 to observe where users actually get stuck (friction, trust, or missing info).', 100, 'Optimal',
      'Bridges the gap between "what" (funnel drop) and "why" (observed friction) without relying on broad survey sentiment.',
      'Pinpoints the exact step-3 blocker (e.g., unexpected credit card or confusing permission) within days.', ''),
    mkO('B', 'Trigger a 1-question contextual exit micro-survey right on step 3 asking what stopped them from continuing.', 75, 'Defensible Alternative',
      'Fast and scalable way to gather contextual reasons at the exact point of friction.',
      'Response rates can be low, and users may still under-report usability confusion.', 'Pair contextual micro-surveys with 5 live usability sessions or session replays.'),
    mkO('C', 'Trust the survey sentiment and assume the 60% drop is just low-intent traffic.', 15, 'High Risk',
      'Rationalizes away a massive funnel leak without investigating.',
      'Acquisition spend continues to bleed at step 3.', 'Always investigate sharp single-step funnel cliffs.'),
    mkO('D', 'Redesign the entire visual branding of onboarding to make it look even cleaner.', 20, 'Suboptimal',
      'Changes aesthetics when users already praised the visual design.',
      'Wastes design/dev cycles without fixing the functional blocker.', 'Diagnose the behavioral friction before redesigning.')
  ]),

  // ==================== PDM QUEST: PRODUCT ANALYTICS ====================
  mkQ('pdma_1', 'pdm', 'pdm_analytics', 'beginner', 'Scenario-Based Multiple Choice', 'practical',
    'Total registered users grew 35% this quarter after a viral campaign, but 30-day retention fell from 42% to 21% and weekly active users are flat.',
    'Product Analytics — Vanity Metrics vs. Retention Health', [
    mkO('A', 'Flag that signups are a vanity metric here; segment retention by acquisition channel to diagnose whether traffic quality or onboarding fit caused the drop.', 100, 'Optimal',
      'Distinguishes top-of-funnel spikes from durable product-market fit.',
      'Focuses the team on fixing activation or refining acquisition targeting.', ''),
    mkO('B', 'Recommend pausing the viral campaign immediately until 30-day retention recovers to 40%.', 70, 'Defensible Alternative',
      'Stops low-quality spend quickly, though you should verify if any sub-cohort from the campaign actually retains well.',
      'Protects CAC while you investigate.', 'Run channel-level cohort analysis first so you only cut underperforming segments.'),
    mkO('C', 'Celebrate the 35% user growth in the board deck and omit the retention slide.', 10, 'High Risk',
      'Misleads leadership with a vanity metric while core product health erodes.',
      'Credibility collapses when revenue misses forecast next quarter.', 'Always pair acquisition metrics with cohort retention and activation.'),
    mkO('D', 'Increase ad spend further to offset the churn with more top-of-funnel volume.', 5, 'High Risk',
      'Pours cash into a leaky bucket, destroying unit economics.',
      'CAC explodes and payback period becomes unsustainable.', 'Fix cohort retention before scaling paid acquisition.')
  ]),
  mkQ('pdma_2', 'pdm', 'pdm_analytics', 'intermediate', 'Risk-Based Decision', 'risk',
    'After 48 hours of an A/B test on a new checkout layout, Variant B shows a +6% conversion lift at 78% statistical significance. Marketing wants to ship it right now.',
    'Product Analytics — Experimentation Rigor & Peeking Bias', [
    mkO('A', 'Hold the experiment until it reaches pre-calculated sample size, 95% statistical significance, and at least one full 7-day weekly cycle while monitoring guardrail metrics.', 100, 'Optimal',
      'Avoids early-peeking false positives and weekday/weekend seasonality distortion.',
      'Ensures you only ship genuine conversion improvements.', ''),
    mkO('B', 'Explain the peeking risk to Marketing and set a fixed review date 5 days out once full weekly volume is reached.', 85, 'Defensible Alternative',
      'Communicates clearly and aligns stakeholders on a concrete decision date.',
      'Prevents premature shipping while maintaining collaborative rapport.', 'Confirm guardrail metrics (refund rate, AOV) are also tracked before the review.'),
    mkO('C', 'Ship Variant B immediately so you don\'t miss out on the +6% lift this week.', 20, 'Suboptimal',
      'At 78% significance after 48 hours, there is a high chance the lift is random noise.',
      'Risks shipping a neutral or negative change that hurts long-term conversion.', 'Respect minimum sample size and full-week test duration.'),
    mkO('D', 'Increase Variant B traffic to 90% right now to speed up the remaining test.', 25, 'Suboptimal',
      'Changing traffic allocation mid-test breaks randomization (Simpson\'s Paradox).',
      'Corrupts the experiment data and invalidates the result.', 'Never alter traffic splits mid-experiment without restarting cleanly.')
  ]),
  mkQ('pdma_3', 'pdm', 'pdm_analytics', 'advanced', 'Consequence-Based Question', 'strategic',
    'A push-notification experiment increases Day-7 opens by +18%, but your guardrail dashboard shows app uninstalls rose +9% and notification opt-outs spiked +22%.',
    'Product Analytics — Guardrail Metrics & Long-Term Trust', [
    mkO('A', 'Reject the aggressive variant due to guardrail breaches; iterate with frequency caps and personalized relevance triggers to capture opens without triggering uninstalls.', 100, 'Optimal',
      'Protects long-term user trust and LTV over a short-term engagement spike.',
      'Prevents permanent audience erosion while guiding a smarter v2 test.', ''),
    mkO('B', 'Roll out the notifications only to the high-engagement cohort that showed zero increase in uninstalls.', 80, 'Defensible Alternative',
      'Captures positive lift safely in a receptive segment if cohort data is statistically solid.',
      'Requires ongoing guardrail monitoring to ensure fatigue doesn\'t appear in weeks 3–4.', 'Add strict frequency caps even for engaged cohorts.'),
    mkO('C', 'Ship to 100% of users because your team\'s OKR is Day-7 opens.', 10, 'High Risk',
      'Optimizes a local OKR while actively harming core retention and brand equity.',
      'Net active user base shrinks over the next quarter.', 'Guardrail metrics must veto primary-metric wins when user trust is harmed.'),
    mkO('D', 'Turn off all push notifications permanently across the product.', 30, 'Suboptimal',
      'Overreacts instead of tuning notification relevance and cadence.',
      'Forfeits a legitimate retention channel when used respectfully.', 'Iterate on value-driven, frequency-capped notifications.')
  ]),

  // ==================== PDM QUEST: PRODUCT LAUNCH ====================
  mkQ('pdml_1', 'pdm', 'pdm_launch', 'beginner', 'Situational Judgment', 'practical',
    'One week before launching a major self-serve billing portal, you realize Customer Support and Sales have not been trained on the new workflows or pricing FAQs.',
    'Product Launch — Cross-Functional GTM Readiness', [
    mkO('A', 'Run an immediate 30-minute enablement walkthrough with Sales & Support, share a 1-page FAQ/escalation playbook, and start with a phased 10% rollout.', 100, 'Optimal',
      'Closes the GTM readiness gap quickly while using phased rollout to limit early ticket volume.',
      'Launch goes smoothly and frontline teams feel empowered.', ''),
    mkO('B', 'Record a 5-minute Loom walkthrough and drop the FAQ doc in Slack before launching to 100% of users.', 65, 'Defensible Alternative',
      'Faster to execute, though async videos alone leave edge-case questions unanswered for a 100% launch.',
      'Higher chance of early support confusion on billing edge cases.', 'Pair async docs with a live Q&A and a staged rollout.'),
    mkO('C', 'Launch to 100% on schedule; the UI is intuitive enough that Support won\'t get many tickets.', 15, 'High Risk',
      'Billing changes always generate high-stakes user questions.',
      'Support queue spikes and customers receive inconsistent answers.', 'Never launch billing or core workflow changes without frontline enablement.'),
    mkO('D', 'Delay the product launch by a full month to build a formal certification academy.', 30, 'Suboptimal',
      'Over-engineers enablement when a focused playbook and walkthrough suffice.',
      'Unnecessary revenue delay.', 'Match enablement depth to launch risk.')
  ]),
  mkQ('pdml_2', 'pdm', 'pdm_launch', 'intermediate', 'Decision-Making Scenario', 'risk',
    'Your flagship redesign is ready to ship to 500K users. Engineering supports feature flags, but Marketing wants a single "Big Bang" launch day for press impact.',
    'Product Launch — Phased Rollout vs. Big Bang Risk', [
    mkO('A', 'Use a dark/phased rollout (5% -> 25% -> 100% over 5 days) ahead of the press embargo so the software is battle-tested before the public Marketing announcement.', 100, 'Optimal',
      'Separates technical deployment from marketing launch—giving Marketing a flawless Big Bang moment with zero technical gamble.',
      'Bugs are caught at 5% and the press launch lands cleanly.', ''),
    mkO('B', 'Launch to 100% on press day with an all-hands engineering war room and instant rollback switch ready.', 70, 'Defensible Alternative',
      'Preserves secrecy until press day, though any bug hits press reviewers and peak traffic simultaneously.',
      'Higher stress and reputational exposure if a P1 bug appears.', 'De-risk with a silent beta/canary cohort before the press date.'),
    mkO('C', 'Tell Marketing they cannot do a press launch because Agile teams only do silent rollouts.', 25, 'Suboptimal',
      'Ignores legitimate go-to-market acquisition momentum.',
      'Cross-functional friction with Marketing.', 'Decouple code release from marketing announcement so both teams win.'),
    mkO('D', 'Ship to 100% without feature flags to keep the codebase simpler.', 10, 'High Risk',
      'Removes your safety net on a 500K-user launch.',
      'Any critical issue forces a slow emergency revert.', 'Always use feature flags and staged rollouts for major launches.')
  ]),
  mkQ('pdml_3', 'pdm', 'pdm_launch', 'advanced', 'Consequence-Based Question', 'stakeholder',
    'Two weeks after a heavily promoted AI launch, adoption is only 4% of eligible users—far below the 25% target. The CEO asks what happened.',
    'Product Launch — Post-Launch Diagnosis & Iteration', [
    mkO('A', 'Break down the adoption funnel (awareness -> first try -> repeat use), interview 5 non-adopters, and present a clear diagnosis with a 2-week activation fix plan.', 100, 'Optimal',
      'Replaces defensiveness with crisp funnel diagnosis and rapid iteration.',
      'Identifies whether the gap is discoverability, trust, or value—and recovers adoption.', ''),
    mkO('B', 'Launch an aggressive in-app banner and email blast immediately to push awareness.', 60, 'Defensible Alternative',
      'Helps if awareness is the only gap, but wastes user attention if first-run value is broken.',
      'Temporary click bump that fades if repeat usage is weak.', 'Check first-try-to-repeat conversion before blasting everyone.'),
    mkO('C', 'Blame Marketing for insufficient launch promotion in the executive review.', 15, 'High Risk',
      'Finger-pointing destroys cross-functional trust and ignores product onboarding gaps.',
      'Silos harden and the underlying adoption issue stays unsolved.', 'Own end-to-end product outcomes collaboratively with Marketing.'),
    mkO('D', 'Quietly sunset the feature after 2 weeks since it missed its initial target.', 25, 'Suboptimal',
      'Pulls the plug before diagnosing whether a small UX or positioning tweak unlocks demand.',
      'Wastes the entire build investment without learning.', 'Diagnose funnel drop-off and run at least one focused iteration first.')
  ]),

  // ==================== PDM QUEST: PRODUCT LIFECYCLE MANAGEMENT ====================
  mkQ('pdmlc_1', 'pdm', 'pdm_lifecycle', 'beginner', 'Situational Judgment', 'practical',
    'A legacy reporting module is used by only 1.8% of customers, yet consumes 20% of engineering maintenance time and blocks a major security upgrade.',
    'Product Lifecycle Management — Responsible Feature Sunsetting', [
    mkO('A', 'Audit how that 1.8% uses the module, build a clean migration path/export to the modern replacement, and run a 90-day sunset plan with proactive customer outreach.', 100, 'Optimal',
      'Reclaims 20% engineering capacity while treating affected customers with respect and zero data loss.',
      'Smooth transition, higher velocity, and intact customer trust.', ''),
    mkO('B', 'Announce a 60-day deprecation via email and offer a one-click CSV archive of historical reports.', 75, 'Defensible Alternative',
      'Clean and structured, though high-value accounts in that 1.8% may need direct outreach.',
      'Works well for SMBs; could frustrate enterprise accounts if automated.', 'Check ARR concentration inside that 1.8% before choosing self-serve vs. white-glove migration.'),
    mkO('C', 'Shut it down next Friday since 98.2% of users won\'t notice.', 10, 'High Risk',
      'Abrupt shutdowns break critical workflows—especially if those 1.8% include top enterprise accounts.',
      'Angry escalations, contract breaches, and churn.', 'Always check revenue impact and provide adequate notice plus migration tools.'),
    mkO('D', 'Keep maintaining the legacy module indefinitely so no single customer is ever inconvenienced.', 25, 'Suboptimal',
      'Lets 1.8% usage tax 20% of engineering and block security upgrades for 100% of users.',
      'Product stagnates under accumulating legacy drag.', 'Sunset low-adoption legacy modules thoughtfully to keep the platform healthy.')
  ]),
  mkQ('pdmlc_2', 'pdm', 'pdm_lifecycle', 'intermediate', 'Trade-Off Analysis', 'strategic',
    'Your core product has entered maturity: new-user growth is slowing, acquisition costs are rising, and competitors are matching your base features.',
    'Product Lifecycle Management — Maturity Strategy & Expansion', [
    mkO('A', 'Shift focus to retention, expansion revenue (workflow depth / adjacent modules for existing ICP), and ecosystem integrations that deepen switching moats.', 100, 'Optimal',
      'Plays to a mature product\'s strongest asset—its installed base and workflow stickiness.',
      'Improves Net Revenue Retention (NRR) and insulates against commoditization.', ''),
    mkO('B', 'Slash prices 30% across the board to win back top-of-funnel acquisition volume.', 30, 'Suboptimal',
      'Triggers a race-to-the-bottom price war that destroys margins without fixing differentiation.',
      'Lower ARPU and compressed R&D budget.', 'Compete on workflow depth and expansion value rather than discounting.'),
    mkO('C', 'Spin up a small dedicated team to validate a Horizon-2 adjacent product while optimizing core NRR.', 85, 'Defensible Alternative',
      'Balances core monetization with future S-curve growth.',
      'Strong portfolio strategy if core maintenance remains well-funded.', 'Keep Horizon-2 bets disciplined with clear discovery stage gates.'),
    mkO('D', 'Stop investing in the core product completely and move 100% of engineers to a brand-new unrelated app.', 15, 'High Risk',
      'Abandons the cash-cow customer base before the new bet is validated.',
      'Core churn accelerates and starves the company of revenue.', 'Protect core customer value while funding validated adjacent growth.')
  ]),
  mkQ('pdmlc_3', 'pdm', 'pdm_lifecycle', 'advanced', 'Decision-Making Scenario', 'stakeholder',
    'You are migrating 40,000 paid accounts from v1 to v2. V2 is faster and more secure, but lacks 2 niche customization hooks used by 15 high-ARR enterprise accounts.',
    'Product Lifecycle Management — Enterprise Migration & Ethics', [
    mkO('A', 'Migrate self-serve cohorts in waves first, partner with the 15 enterprise accounts to build a clean webhook/extension equivalent (or bounded bridge), and only retire v1 after their verified cutover.', 100, 'Optimal',
      'Sequences migration by complexity, protects top ARR, and prevents forced regressions.',
      'High-value accounts upgrade happily and v1 retires cleanly on schedule.', ''),
    mkO('B', 'Offer the 15 accounts a 6-month extended support contract on v1 while you decide whether to build the hooks in v2.', 75, 'Defensible Alternative',
      'Buys time and avoids churn, though extending v1 maintenance has real engineering cost.',
      'Delays full v1 retirement by 6 months.', 'Use the bridge window to deliver a clean extensible replacement, not open-ended delay.'),
    mkO('C', 'Force-migrate all 40,000 accounts on the same date and tell the 15 accounts to adjust their workflows.', 15, 'High Risk',
      'Breaks mission-critical enterprise integrations without warning or alternative.',
      'Immediate high-ARR churn and reputational damage.', 'Never break contracted enterprise workflows during a platform migration.'),
    mkO('D', 'Cancel the v2 migration entirely because 15 accounts aren\'t ready.', 20, 'Suboptimal',
      'Holds 39,985 accounts hostage to 2 niche hooks.',
      'Security and performance benefits stall indefinitely.', 'Use phased cohort migration so the majority benefits immediately while enterprise bridges finish.')
  ])
];

// =========================================================================
// ADVANCED 5-STAGE INTERCONNECTED DECISION SIMULATIONS (Branching)
// =========================================================================
const ADVANCED_SIMULATIONS = {
  pm: {
    id: 'sim_pm_cascade',
    track: 'pm',
    title: 'Advanced Crisis Simulation: The Launch Cascade',
    subtitle: '5 interconnected decisions — your choices reshape the next stage and final evaluation.',
    moduleLink: 'Project Planning, Risk, Stakeholder & Delivery Integration',
    initialKpis: { delivery: 70, trust: 70, morale: 70, value: 70 },
    stages: [
      {
        stage: 1,
        label: 'Stage 1 of 5 • Immediate Priority',
        competency: 'decision',
        format: 'Consequence-Based Question',
        baseScenario: '5 days before a critical enterprise launch milestone, two shocks hit at once: your Lead Architect takes emergency medical leave for 2 weeks, and the enterprise client demands an unbudgeted compliance export feature before sign-off.',
        question: 'What should you address first in the next 2 hours?',
        options: [
          {
            id: 'A',
            text: 'Run a 30-minute technical triage with the senior engineers to assess launch-critical architecture gaps left by the architect before replying to the client.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +12, trust: +6, morale: +8, value: +5 },
            nextContext: 'Because you triaged technical reality first, your engineers confirmed 1 core auth deployment step only the architect knew—and you now have hard facts before facing the client.',
            why: 'You cannot negotiate scope or dates credibly until you know your true delivery capacity and technical exposure.',
            consequence: 'Team feels grounded instead of panicked, and your client conversation is backed by facts.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Call the enterprise client immediately to push back on the unbudgeted compliance feature before talking to engineering.',
            pts: 65, tier: 'Defensible Alternative',
            impact: { delivery: -4, trust: -5, morale: +2, value: +4 },
            nextContext: 'You pushed back on the client immediately, which made them defensive and asked "Are you even on track for the core launch?"—and you haven\'t verified the architect gap yet.',
            why: 'Protecting scope is good instinct, but pushing back without verified technical facts weakens your negotiating posture.',
            consequence: 'Client senses uncertainty and escalates scrutiny on your core timeline.',
            betterApproach: 'Run a rapid 30-minute internal triage first so you enter the client call with verified capacity and options.'
          },
          {
            id: 'C',
            text: 'Tell the team to start building the compliance export right away while emailing the architect to check if they can log in from leave.',
            pts: 10, tier: 'High Risk',
            impact: { delivery: -15, trust: -8, morale: -20, value: -10 },
            nextContext: 'Engineers are frustrated that you contacted an ill teammate and added unestimated scope mid-crisis. Morale dipped sharply and core QA stalled.',
            why: 'Violating medical leave destroys psychological safety, and accepting unestimated scope worsens an already fragile launch.',
            consequence: 'Team morale plunges and core launch readiness deteriorates.',
            betterApproach: 'Respect medical leave completely, triage internal coverage first, and evaluate scope formally.'
          }
        ]
      },
      {
        stage: 2,
        label: 'Stage 2 of 5 • Risk Evaluation',
        competency: 'risk',
        format: 'Risk-Based Decision',
        baseScenario: 'You now face two compounding risks: (1) an untested auth cutover script previously owned by the architect, and (2) the client\'s threat to withhold sign-off without the compliance export.',
        question: 'How should you evaluate and prioritize these risks?',
        options: [
          {
            id: 'A',
            text: 'Score both by likelihood x blast radius: classify the auth cutover as a P0 launch blocker requiring an immediate dry-run in staging, and treat the compliance export as a negotiable commercial/phased risk.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +10, trust: +8, morale: +6, value: +8 },
            nextContext: 'Your staging dry-run caught a missing environment key in the auth script—preventing a live outage—and gave you clear data to separate core launch stability from the new export.',
            why: 'Separating existential technical failure from commercial negotiation risk prevents catastrophic launch errors.',
            consequence: 'Staging verification neutralizes the biggest technical threat within 24 hours.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Treat both as equal P0s and split the engineering team 50/50 to work on auth testing and the compliance export simultaneously.',
            pts: 45, tier: 'Suboptimal',
            impact: { delivery: -10, trust: 0, morale: -8, value: +2 },
            nextContext: 'Splitting the already short-handed team stretched senior engineers across both fronts; auth verification is only half-done and the export is rough.',
            why: 'Treating everything as P0 dilutes focus on the single point of failure that could break production.',
            consequence: 'Both workstreams carry elevated defect risk heading into launch.',
            betterApproach: 'Lock down P0 technical stability first before diverting scarce senior capacity to unplanned scope.'
          },
          {
            id: 'C',
            text: 'Assume the auth script works since it passed 2 weeks ago and focus 100% on the client\'s compliance export.',
            pts: 10, tier: 'High Risk',
            impact: { delivery: -18, trust: -10, morale: -6, value: -12 },
            nextContext: 'Skipping auth verification left a hidden configuration drift unaddressed, putting the entire production cutover in jeopardy.',
            why: 'Unverified critical-path cutovers with an absent owner are a classic root cause of launch failures.',
            consequence: 'High probability of a severe production outage on launch day.',
            betterApproach: 'Always dry-run critical-path cutovers when the original owner is unavailable.'
          }
        ]
      },
      {
        stage: 3,
        label: 'Stage 3 of 5 • Stakeholder Alignment',
        competency: 'stakeholder',
        format: 'Stakeholder Communication',
        baseScenario: 'With 3 days left, you need alignment before proposing a trade-off to the client. Rumors of the architect\'s absence are starting to circulate.',
        question: 'Which stakeholders should be informed first, and how?',
        options: [
          {
            id: 'A',
            text: 'Brief your internal Executive Sponsor and Account Lead first with verified status and 2 concrete client options, then hold a joint alignment call with the Client Sponsor.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +5, trust: +14, morale: +6, value: +8 },
            nextContext: 'Your Executive Sponsor and Account Lead back your plan completely, giving you unified commercial authority going into the client negotiation.',
            why: 'No-surprises internal alignment ensures your team speaks with one voice and has executive air cover.',
            consequence: 'Strong unified front builds client confidence instead of panic.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Go straight to the Client Sponsor first to show transparency, then update internal leadership afterward.',
            pts: 65, tier: 'Defensible Alternative',
            impact: { delivery: 0, trust: +4, morale: 0, value: +2 },
            nextContext: 'The client appreciated your candor, but your VP of Sales was blindsided when the client called them to ask for a discount.',
            why: 'Transparency is valuable, but blindsiding internal commercial owners creates uncoordinated concessions.',
            consequence: 'Internal friction slows down final trade-off approval.',
            betterApproach: 'Spend 15 minutes aligning internal sponsor and account lead before the external call.'
          },
          {
            id: 'C',
            text: 'Keep the architect\'s absence quiet from leadership and the client until after launch so nobody panics.',
            pts: 15, tier: 'High Risk',
            impact: { delivery: -6, trust: -18, morale: -8, value: -5 },
            nextContext: 'The client learned about the staffing gap from a casual remark on a QA call, severely damaging credibility right before sign-off.',
            why: 'Hiding material delivery risks destroys trust far faster than owning them with a mitigation plan.',
            consequence: 'Stakeholder trust plummets and micromanagement spikes.',
            betterApproach: 'Proactively communicate material risks paired with verified mitigation.'
          }
        ]
      },
      {
        stage: 4,
        label: 'Stage 4 of 5 • Trade-Off Negotiation',
        competency: 'strategic',
        format: 'Trade-Off Analysis',
        baseScenario: 'You are now negotiating directly with the Client Sponsor. They need compliance evidence for an internal audit next week, while your core launch is 48 hours away.',
        question: 'What trade-off should you propose?',
        options: [
          {
            id: 'A',
            text: 'Ship the core launch on time with a lightweight manual/CSV compliance export ready for their audit next week, and commit to the automated UI export in Sprint +1 via a formal Change Request.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +12, trust: +12, morale: +10, value: +14 },
            nextContext: 'The Client Sponsor realizes the CSV export satisfies their auditor immediately and signs off on launching on time with Sprint +1 automation!',
            why: 'Solves the client\'s true underlying need (passing next week\'s audit) without risking core launch quality.',
            consequence: 'Launch hits the milestone, audit succeeds, and scope is governed cleanly.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Propose delaying the entire launch by 10 business days so the full automated compliance UI ships together with zero shortcuts.',
            pts: 75, tier: 'Defensible Alternative',
            impact: { delivery: +4, trust: +5, morale: +6, value: +2 },
            nextContext: 'The client accepts the 10-day delay reluctantly, protecting quality but delaying business value realization by two weeks.',
            why: 'Protects quality and avoids crunch, though it misses a leaner way to meet both the launch date and the audit.',
            consequence: 'Safe delivery with a 2-week schedule slip.',
            betterApproach: 'Always probe whether a lightweight interim workaround (like CSV export) unlocks an on-time launch.'
          },
          {
            id: 'C',
            text: 'Agree to squeeze the full automated compliance UI into the next 48 hours by skipping regression QA.',
            pts: 10, tier: 'High Risk',
            impact: { delivery: -20, trust: -12, morale: -15, value: -15 },
            nextContext: 'Rushing unreviewed code without regression QA introduced a critical login defect that surfaced hours after go-live.',
            why: 'Trading quality for last-minute scope causes compounding production failures.',
            consequence: 'Botched launch and emergency rollback.',
            betterApproach: 'Negotiate scope or phasing; never sacrifice regression QA on launch-critical systems.'
          }
        ]
      },
      {
        stage: 5,
        label: 'Stage 5 of 5 • Decision Communication',
        competency: 'practical',
        format: 'Stakeholder Communication',
        baseScenario: 'The trade-off is agreed. Now you need to lock alignment across executives, the client, and your delivery team so nothing falls through the cracks.',
        question: 'How should the final decision be communicated?',
        options: [
          {
            id: 'A',
            text: 'Send a concise written Decision Summary to all stakeholders (agreed scope, interim audit workaround, Sprint +1 date, rollback owner, and next check-in), and hold a 10-minute team huddle to confirm roles.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +10, trust: +12, morale: +10, value: +10 },
            nextContext: 'Everyone operates from a single written source of truth. The launch executes cleanly and your team earns praise for calm leadership under pressure.',
            why: 'Written decision records prevent memory drift while a brief team huddle locks operational clarity.',
            consequence: 'Clean execution, zero ambiguity, and high stakeholder confidence.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Post a brief summary in the shared Slack channel and update the Jira board.',
            pts: 65, tier: 'Defensible Alternative',
            impact: { delivery: +4, trust: +2, morale: +4, value: +4 },
            nextContext: 'The delivery team is aligned, though an executive stakeholder missed the Slack message and asked for clarification on launch morning.',
            why: 'Fast for internal teams, but Slack threads are easy for executives and clients to miss.',
            consequence: 'Minor executive confusion right before cutover.',
            betterApproach: 'Follow up verbal/Slack alignment with a crisp written decision email to external and executive sponsors.'
          },
          {
            id: 'C',
            text: 'Rely on the verbal agreement from the client call so you save time and stay focused on coding.',
            pts: 15, tier: 'High Risk',
            impact: { delivery: -6, trust: -12, morale: -6, value: -8 },
            nextContext: 'Two days later, the client\'s legal team disputes what was verbally agreed for Sprint +1 because nothing was documented.',
            why: 'Unwritten trade-off agreements routinely unravel under audit or billing scrutiny.',
            consequence: 'Scope dispute resurfaces after launch.',
            betterApproach: 'Always document scope and schedule trade-offs in writing within 2 hours of agreement.'
          }
        ]
      }
    ]
  },

  pdm: {
    id: 'sim_pdm_blitz',
    track: 'pdm',
    title: 'Advanced Crisis Simulation: The Competitor & Churn Blitz',
    subtitle: '5 interconnected product decisions — every choice reshapes the next stage and final evaluation.',
    moduleLink: 'Product Strategy, Analytics, Prioritization, Launch & Lifecycle Integration',
    initialKpis: { delivery: 70, trust: 70, morale: 70, value: 70 },
    stages: [
      {
        stage: 1,
        label: 'Stage 1 of 5 • Immediate Priority',
        competency: 'decision',
        format: 'Consequence-Based Question',
        baseScenario: '14 days before your flagship Q3 product launch, a top competitor launches a free tier targeting your core segment, weekly retention drops 14%, and the VP of Sales demands an emergency enterprise pivot.',
        question: 'What should you address first in the next 24 hours?',
        options: [
          {
            id: 'A',
            text: 'Slice the 14% retention drop by cohort, plan tier, and funnel step—and interview 5 recently churned users—to separate competitor impact from any product bug or onboarding friction.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +8, trust: +10, morale: +8, value: +12 },
            nextContext: 'Your diagnostic reveals 9% of the drop came from a broken mobile onboarding update shipped last week, and only 5% came from price-sensitive free-tier curiosity.',
            why: 'Diagnosing root cause before reacting prevents pivoting your entire strategy over a misattributed metric drop.',
            consequence: 'Replaces panic with crisp, actionable evidence.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Immediately convene a leadership war room to debate launching your own free tier to counter the competitor.',
            pts: 55, tier: 'Suboptimal',
            impact: { delivery: -6, trust: +2, morale: -4, value: -2 },
            nextContext: 'The war room burned a full day debating free-tier economics without yet knowing why retention actually dropped 14%.',
            why: 'Debating strategic counters before diagnosing the retention drop risks solving the wrong problem.',
            consequence: 'Q3 launch team loses momentum while executive anxiety rises.',
            betterApproach: 'Bring 24-hour cohort diagnostics to the leadership table before debating major pivots.'
          },
          {
            id: 'C',
            text: 'Halt the Q3 launch immediately and start scoping the VP of Sales\'s enterprise pivot.',
            pts: 10, tier: 'High Risk',
            impact: { delivery: -18, trust: -8, morale: -16, value: -14 },
            nextContext: 'Engineering is whiplash-shocked by cancelling a near-finished Q3 launch without data, and the underlying retention leak remains undiagnosed.',
            why: 'Knee-jerk pivots destroy morale and discard months of validated work without evidence.',
            consequence: 'Severe team whiplash and continued retention decline.',
            betterApproach: 'Diagnose retention first and evaluate pivots with quantified evidence.'
          }
        ]
      },
      {
        stage: 2,
        label: 'Stage 2 of 5 • Risk Evaluation',
        competency: 'risk',
        format: 'Risk-Based Decision',
        baseScenario: 'You now need to evaluate the risks across three fronts: fixing the retention leak, protecting the Q3 launch quality, and responding to the competitor\'s free tier.',
        question: 'How should you evaluate and rank these risks?',
        options: [
          {
            id: 'A',
            text: 'Quantify ARR-at-risk and reversibility: fix the reversible onboarding/retention leak immediately (P0), evaluate competitor switching friction objectively, and protect Q3 launch readiness.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +10, trust: +10, morale: +8, value: +12 },
            nextContext: 'You mapped switching costs and confirmed core paid teams rely on your integrations—meaning fixing onboarding + launching Q3 differentiation protects 90% of ARR.',
            why: 'Prioritizing high-certainty retention recovery and irreversible revenue risks beats reactive panic.',
            consequence: 'Retention begins stabilizing within 72 hours.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Treat the competitor\'s free tier as the #1 existential threat and slash Q3 launch scope to build a matching free tier.',
            pts: 40, tier: 'Suboptimal',
            impact: { delivery: -8, trust: -2, morale: -8, value: -6 },
            nextContext: 'Rushing a free tier without pricing guardrails risks cannibalizing your own paying SMB customers.',
            why: 'Matching a competitor\'s free tier hastily often cannibalizes your own paid revenue more than it hurts them.',
            consequence: 'Margin pressure rises while Q3 differentiation weakens.',
            betterApproach: 'Assess actual churn attribution and switching moats before copying a competitor\'s pricing.'
          },
          {
            id: 'C',
            text: 'Ignore both the retention drop and the competitor until after the Q3 launch is completely over.',
            pts: 15, tier: 'High Risk',
            impact: { delivery: +4, trust: -14, morale: -4, value: -14 },
            nextContext: 'Leaving the retention leak unaddressed meant new Q3 launch signups also churned rapidly.',
            why: 'Launching into an active retention leak wastes your biggest acquisition moment.',
            consequence: 'Q3 launch traffic fails to stick.',
            betterApproach: 'Fix active retention leaks immediately ahead of major launches.'
          }
        ]
      },
      {
        stage: 3,
        label: 'Stage 3 of 5 • Stakeholder Alignment',
        competency: 'stakeholder',
        format: 'Stakeholder Communication',
        baseScenario: 'The VP of Sales is still pushing hard for an immediate enterprise pivot, while Engineering is worried about scope whiplash 10 days before launch.',
        question: 'Which stakeholders should be aligned and how?',
        options: [
          {
            id: 'A',
            text: 'Meet 1:1 with the VP of Sales to review the cohort data and pipeline objections, then align CEO, Sales, Marketing, and Engineering on a unified Q3 launch + Q4 enterprise validation plan.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +8, trust: +14, morale: +10, value: +10 },
            nextContext: 'The VP of Sales sees you took their pipeline feedback seriously and agrees to co-design a 3-week Q4 enterprise discovery track once Q3 ships.',
            why: '1:1 empathy with Sales followed by cross-functional alignment converts conflict into partnership.',
            consequence: 'Unified executive backing and calm engineering execution.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Send a data-heavy memo to the CEO explaining why the VP of Sales\'s pivot idea is premature.',
            pts: 55, tier: 'Suboptimal',
            impact: { delivery: +2, trust: -8, morale: +2, value: +2 },
            nextContext: 'The CEO sided with your data, but the VP of Sales felt undercut and disengaged from Q3 launch enablement.',
            why: 'Going around a peer executive damages cross-functional partnership even when your data is right.',
            consequence: 'Sales enablement lags during the Q3 launch.',
            betterApproach: 'Align 1:1 with the VP of Sales first before escalating to the CEO.'
          },
          {
            id: 'C',
            text: 'Promise Sales you will add enterprise features right after launch without telling Engineering yet.',
            pts: 10, tier: 'High Risk',
            impact: { delivery: -10, trust: -14, morale: -14, value: -6 },
            nextContext: 'Engineering heard about the unvetted promise second-hand, fracturing trust between Product and Engineering.',
            why: 'Making unvetted commitments to appease one stakeholder destroys credibility with everyone.',
            consequence: 'Roadmap conflict explodes right after launch.',
            betterApproach: 'Never commit engineering capacity without technical and cross-functional alignment.'
          }
        ]
      },
      {
        stage: 4,
        label: 'Stage 4 of 5 • Trade-Off Negotiation',
        competency: 'strategic',
        format: 'Trade-Off Analysis',
        baseScenario: 'With 7 days to launch, you must choose the cleanest product & pricing trade-off to counter the competitor\'s free tier without breaking unit economics.',
        question: 'What trade-off is most defensible?',
        options: [
          {
            id: 'A',
            text: 'Keep Q3 core launch intact, introduce a time-bounded 14-day interactive trial (instead of a permanent free tier) with clear upgrade value, and arm Sales with battlecards highlighting your differentiation.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +10, trust: +12, morale: +8, value: +14 },
            nextContext: 'The 14-day interactive trial lowers acquisition friction without cannibalizing paid tiers, and Sales closes 3 competitive deals using the new battlecards.',
            why: 'Captures trial demand while preserving SaaS margins and differentiation.',
            consequence: 'Strong Q3 activation and protected ARPU.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Launch a permanent free tier capped at 1 workspace, accepting 10% short-term SMB cannibalization to defend market share.',
            pts: 75, tier: 'Defensible Alternative',
            impact: { delivery: +2, trust: +6, morale: +2, value: +6 },
            nextContext: 'Signups surge, though Finance flags higher support costs and some SMB downgrades that need tighter gating.',
            why: 'Defensible PLG play if gating is strict and viral loops are proven, though riskier on short notice.',
            consequence: 'Higher top-of-funnel volume with tighter short-term margins.',
            betterApproach: 'Test conversion mechanics with a time-bounded trial before committing to a permanent free tier.'
          },
          {
            id: 'C',
            text: 'Discount all paid annual plans by 50% for the next 6 months to undercut the competitor.',
            pts: 15, tier: 'High Risk',
            impact: { delivery: +2, trust: -10, morale: -6, value: -16 },
            nextContext: 'Existing customers demanded matching 50% discounts, collapsing quarterly ARR and margins.',
            why: 'Deep blanket discounting devalues your product and triggers existing-customer backlash.',
            consequence: 'Severe margin erosion and renewal friction.',
            betterApproach: 'Compete on value differentiation and structured trials, not panic discounting.'
          }
        ]
      },
      {
        stage: 5,
        label: 'Stage 5 of 5 • Decision Communication',
        competency: 'practical',
        format: 'Stakeholder Communication',
        baseScenario: 'You are ready to communicate the unified Q3 launch, retention recovery, and competitive response plan across the company.',
        question: 'How should you communicate the final strategy?',
        options: [
          {
            id: 'A',
            text: 'Share a crisp 1-page GTM & Product Brief covering the retention root cause, phased Q3 rollout milestones, competitive positioning for Sales/Support, and Day-7/Day-30 guardrail metrics.',
            pts: 100, tier: 'Optimal',
            impact: { delivery: +10, trust: +12, morale: +10, value: +12 },
            nextContext: 'Every team knows the plan, the messaging, and the exact success guardrails. Q3 launches cleanly and retention rebounds above baseline!',
            why: 'Aligns strategy, execution, and accountability in one clear, measurable brief.',
            consequence: 'Confident cross-functional execution and measurable rebound.',
            betterApproach: ''
          },
          {
            id: 'B',
            text: 'Present the strategy verbally at the Monday all-hands and let each department lead cascade details.',
            pts: 65, tier: 'Defensible Alternative',
            impact: { delivery: +4, trust: +4, morale: +4, value: +4 },
            nextContext: 'High-level morale improved, though Support and Sales interpreted the trial rules slightly differently until clarified mid-week.',
            why: 'Good for inspiration, but verbal-only cascades lose precision on GTM details.',
            consequence: 'Minor messaging inconsistency during launch week.',
            betterApproach: 'Pair the all-hands narrative with a written 1-page brief and FAQ.'
          },
          {
            id: 'C',
            text: 'Keep the retention numbers restricted to leadership so the broader team stays optimistic.',
            pts: 15, tier: 'High Risk',
            impact: { delivery: -4, trust: -12, morale: -10, value: -6 },
            nextContext: 'Teams sensed leadership was hiding bad news, fueling rumors and disconnecting engineers from the real user goal.',
            why: 'Withholding clear context robs teams of the motivation and insight needed to solve the problem.',
            consequence: 'Lower ownership and avoidable gossip.',
            betterApproach: 'Share honest metrics paired with a calm, concrete action plan.'
          }
        ]
      }
    ]
  }
};

const ACHIEVEMENTS = [
  { id: 'first_step', title: 'First Decision', desc: 'Complete your first stakeholder choice', icon: 'sparkles' },
  { id: 'lvl1_done', title: 'Rookie Certified', desc: 'Complete Level 1 in any project', icon: 'award' },
  { id: 'multi_industry', title: 'Industry Explorer', desc: 'Play 2+ different industry projects', icon: 'globe' },
  { id: 'arena_starter', title: 'Interview Ready', desc: 'Complete a Stakeholder Arena negotiation', icon: 'mic' },
  { id: 'arena_master', title: 'Executive Negotiator', desc: 'Master all 4 Stakeholder Arena scenarios', icon: 'shield' },
  { id: 'board_mover', title: 'Flow Operator', desc: 'Move a ticket on the Sprint Board', icon: 'kanban' },
  { id: 'wip_guardian', title: 'WIP Guardian', desc: 'Trigger a WIP alert or inspect a ticket', icon: 'shield-check' },
  { id: 'rice_pro', title: 'RICE Strategist', desc: 'Lock in a Q1 Roadmap in the RICE Lab', icon: 'sliders' },
  { id: 'dual_track', title: 'Hybrid Leader', desc: 'Initialize both PM Quest and PdM Quest', icon: 'layers' },
  { id: 'timer_user', title: 'Timeboxer', desc: 'Run the Sprint Timer', icon: 'timer' },
  { id: 'guide_reader', title: 'Framework Scholar', desc: 'Consult the Level Guide during a mission', icon: 'book-open' },
  { id: 'exporter', title: 'Portfolio Ready', desc: 'Generate a Performance Summary', icon: 'download' },
  { id: 'halfway', title: 'Mid-Journey Pro', desc: 'Complete 4 levels in a track', icon: 'flame' },
  { id: 'master', title: 'Quest Master', desc: 'Complete 8+ levels in a track', icon: 'crown' },
  { id: 'high_score', title: 'Top Performer', desc: 'Reach 150+ points in a track', icon: 'trophy' },
  { id: 'exit_certified', title: 'Assessment Certified', desc: 'Score 70%+ on the Final Exit Assessment', icon: 'graduation-cap' }
];

export {
  QUOTES,
  PM_PROJECTS,
  PDM_PROJECTS,
  PM_LEVELS_MAP,
  PDM_LEVELS_MAP,
  KANBAN_BY_PROJECT,
  RICE_BY_PROJECT,
  STAKEHOLDER_SCENARIOS,
  PM_EXIT_EXAM,
  PDM_EXIT_EXAM,
  ASSESSMENT_TOPICS,
  COMPETENCY_META,
  TOPIC_ASSESSMENT_BANK,
  ADVANCED_SIMULATIONS,
  ACHIEVEMENTS,
  inferTopicForLevel,
  getTopicMeta
};
