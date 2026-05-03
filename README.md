# Blanc

Blanc is the shared product design system for Dreamborn/Bezel product builds.

It is not a generic component dump. Blanc is the default visual language for clean, premium, AI-first operational software: white/ink base, precise spacing, high-signal data, visible orchestration, and governed human control.

## Use

```html
<link rel="stylesheet" href="blanc.css">
```

Override brand tokens after `blanc.css`:

```css
:root {
  --brand-primary: #111827;
  --brand-accent: #2563eb;
  --brand-accent-soft: #eff6ff;
  --logo-url: url('/logo.svg');
}
```

## Contract

- Use Blanc for product dashboards, pilots, approval flows, AI workbenches, and clean marketing surfaces.
- Keep brand overrides token-based. Do not fork components for each client brand.
- Prefer product patterns over ad hoc layouts.
- Show AI work as activity, evidence, confidence, and approval state. Do not use a generic spinner when the system is doing meaningful work.
- Keep UI dense enough for operators, but not visually crowded.
- Cards are for repeated items, panels, and tools. Avoid nested cards.
- Use seeded/demo data honestly. Label assumptions and show evidence.

## Signature Patterns

- `ExecutiveDashboard` - buyer-facing value screen with ROI and proof.
- `OpportunityBoard` - ranked recommendations with value, confidence, evidence, and action.
- `AgentActivityRail` - visible orchestration and task handoffs.
- `EvidenceDrawer` - reasoning, source, confidence, and audit detail.
- `ApprovalGate` - human control surface for governed agent actions.

## Templates

- `templates/product-dashboard.html`
- `templates/seo-studio.html`

## Development

```bash
npm run dev
npm run smoke
```

`npm run smoke` verifies the CSS entrypoint imports required components/patterns and that templates reference `blanc.css`.
