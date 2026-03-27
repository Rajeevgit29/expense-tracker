# Finance Tracker Frontend Redesign

## What This Is

A focused visual and UX redesign of an existing Personal Finance & Expense Analytics SPA. The app helps users understand where their money is going through transaction management, budget tracking, and charts. This milestone improves design quality, visual hierarchy, and chart stability without changing the feature set or route structure.

## Core Value

A user opening the dashboard immediately understands their financial state — fast.

## Requirements

### Validated

- ✓ Multi-page React Router SPA with routes: `/dashboard`, `/transactions`, `/transactions/new`, `/budget`, `/analytics` — existing
- ✓ Add / edit / delete transactions via context + localStorage — existing
- ✓ Transaction search, filtering, and sorting — existing
- ✓ Budget tracking with monthly budget input and spending computation — existing
- ✓ Recurring transaction support and highlighting — existing
- ✓ Dashboard KPI metrics (income, expenses, net balance) — existing
- ✓ Pie, line, and bar charts via Recharts — existing
- ✓ Dark mode as primary visual mode — existing
- ✓ framer-motion page and list animations — existing
- ✓ react-hook-form + yup validation on AddTransaction form — existing
- ✓ Currency API integration (axios + exchange rate) — existing
- ✓ Mobile-responsive layout — existing

### Active

- [ ] Fix chart hover-to-white bug via shared chart theming layer (cursor, tooltip, container styles)
- [ ] Establish shared design token system in global CSS (spacing rhythm, surface hierarchy, typography scale)
- [ ] Dashboard: reorder sections (KPIs → budget summary → recent transactions → charts), strengthen metric prominence
- [ ] Transactions: redesign control band, improve transaction card scan hierarchy (title/amount/metadata)
- [ ] Add Transaction: narrow form layout, stronger emphasis on amount + type toggle, better field grouping
- [ ] Budget: reframe around monthly budget story, clearer progress presentation
- [ ] Analytics: standardize chart widths/padding/headings, give charts room to breathe
- [ ] Shared chart system: two presentation modes (`supporting` on dashboard, `detailed` on analytics)
- [ ] Responsive layout: KPI/chart grids collapse cleanly, toolbar wraps predictably on mobile
- [ ] Empty and loading states: restrained copy, clean layouts that don't break card rhythm

### Out of Scope

- Authentication / backend persistence — not a product goal for this app
- Replace Recharts with another library — constraint from PRD
- Light mode — dark mode is the primary and only required mode
- New routes or features beyond current PRD scope — redesign only, no feature expansion
- TypeScript migration — not part of this effort

## Context

**Existing codebase:** React 19 + Vite SPA, React Router DOM 7, Recharts 3.8, framer-motion 12, react-hook-form 7 + yup, axios for currency API. State in React Context + localStorage. No backend.

**Known architectural gaps:**
- Charts have no shared theming — `contentStyle` is repeated per chart with no `cursor` override, causing the hover-turns-white bug
- Font references (`DM Sans`, `DM Mono`) in CSS have no import — fonts fall back silently
- No error boundaries

**Design document:** `2026-03-27-finance-tracker-frontend-redesign-design.md` contains the full visual direction, information architecture decisions, chart system spec, and page-level change list. Implementation should follow this document.

**Design principles (from document):**
1. Overview before analysis — financial state readable before charts
2. Editorial, not generic dashboard — composed, restrained, not template-driven
3. Charts as explanation — supporting context on most pages, primary on analytics only
4. Clear semantic color — disciplined palette, accent used intentionally
5. Stable interactions — hover/active/empty/loading states feel deliberate

## Constraints

- **Tech Stack**: React + React Router DOM + Recharts + framer-motion + react-hook-form + yup — no substitutions
- **Routes**: All 5 routes must remain unchanged and functional
- **Features**: All PRD features (2.md) must remain present and working
- **Visual Mode**: Dark mode only — no light mode
- **Scope**: Redesign only — no new features, no backend, no auth

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Fix chart hover bug via shared theming layer | Per-chart patches would recur; shared primitives are systemic | — Pending |
| Two chart presentation modes (supporting / detailed) | Same components, different visual weight per context | — Pending |
| CSS custom properties as design tokens | Already in use in index.css; extending the existing system is lower risk than introducing a utility framework | — Pending |
| Keep framer-motion, reduce ornamental motion | Existing animations improve hierarchy perception; excess motion should be cut | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-27 after initialization*
