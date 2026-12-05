# InsightDeck — Data-Visualization Components

The chart language of an enterprise merchandising dashboard, rebuilt as open, reusable components.

At Lowe's I designed **DCT**, an internal platform whose Prioritization Insights module had to make budget health readable at three depths at once: executives watching totals move, division leads comparing their budgets, and analysts working the detail table. The pattern that carried it — every budget as **Planned / Available / Used**, drawn the same way at every scale — is what this library extracts and rebuilds. The original tool is internal; everything here runs on **sample data**.

**Live demo:** https://alex2830.github.io/dataviz-components/examples/

## Components

| Component | What it does |
|---|---|
| `Donut` | Three-segment budget donut (Planned / Available / Used) with legend — the signature visual. Scales from a 110px division card down to a 52px segment chip without changing meaning. |
| `TrendCard` | A budget total with its sparkline — the "is it moving the right way?" card. |
| `DivisionCard` | Donut + the three numbers, composed — the division-level unit of the dashboard. |
| `SegmentStrip` | Small-multiple donuts for merch segments: same language, smallest scale. |
| `SortableTable` | The governed detail table underneath — click-to-sort, numeric-aware, tabular numerals. |

Vanilla JS renderers in `components/dataviz.js` (+ `dataviz.css`); React versions of Donut, Sparkline, TrendCard and DivisionCard in `react/dataviz-react.jsx`. All charts are inline SVG — no chart library, no canvas — with `role="img"` and text equivalents for screen readers.

## Design principles

1. **One language, three depths.** Totals, divisions and segments all speak Planned/Available/Used in the same three blues, so a reader learns the chart once.
2. **The table is part of the visualization.** Charts summarize; the governed table underneath carries the auditable numbers.
3. **Color is never the only signal.** Every donut ships with its numbers in text, in the legend and in the accessible label.

## Use it

```html
<link rel="stylesheet" href="components/dataviz.css">
<script src="components/dataviz.js"></script>
<div id="d"></div>
<script>InsightDeck.donut(document.getElementById('d'), {planned: 1150000, available: 120000, used: 230000}, 'Building Products');</script>
```

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.
