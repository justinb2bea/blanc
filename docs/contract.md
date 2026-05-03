# Blanc Design Contract

## Product Feel

Blanc products should feel like expensive operational software: quiet, crisp, fast, and trustworthy.

The user should believe:

- the system knows what it is doing
- the data has evidence behind it
- agents are working in parallel
- risky actions have governance
- the product can be white-labeled without becoming generic

## Visual Principles

- White/ink base with one restrained accent.
- Strong type hierarchy, never decorative type tricks.
- Dense information only where it helps comparison or action.
- Motion communicates state changes, not spectacle.
- Every AI recommendation exposes why, evidence, confidence, and next step.
- Human approval is designed as a first-class workflow, not a modal afterthought.

## Do Not

- Do not build generic SaaS hero pages for product apps.
- Do not use gradient blobs, bokeh, purple-blue AI glow, robot/brain/circuit metaphors, or decorative orbs.
- Do not hide AI work behind a spinner when activity can be shown.
- Do not make a data table the first product moment when the buyer needs a story.
- Do not hardcode client colors in component CSS.
- Do not present seeded data as live fact.

## Pattern Selection

Use `ExecutiveDashboard` when the buyer needs business value first.

Use `OpportunityBoard` when a list of AI recommendations needs sorting, evidence, and action.

Use `AgentActivityRail` whenever orchestration is part of the product value.

Use `EvidenceDrawer` when recommendations affect money, content, operations, or trust.

Use `ApprovalGate` when an action needs human review before execution.
