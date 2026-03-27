# Roadmap: Finance Tracker Frontend Redesign

## Overview

Six phases take the existing dark-themed finance SPA from a functional but visually flat implementation to a composed, editorial interface that prioritizes financial clarity. The work begins by establishing shared design foundations (tokens, typography, surface hierarchy) and a systemic chart theme that eliminates the hover-to-white bug. Then it applies those foundations page by page — Dashboard first (highest user value), then Transactions and the Add Transaction form, then Budget and Analytics. The final phase verifies the complete experience holds together on mobile and in edge states.

## Phases

- [ ] **Phase 1: Design Tokens & Typography** — Establish shared CSS custom property system: spacing scale, color palette, surface hierarchy, and typography scale
- [ ] **Phase 2: Chart System & Hover Fix** — Create shared chart theming layer with transparent backgrounds, dark tooltips, explicit cursor styles, and two presentation modes; eliminate hover-to-white bug
- [ ] **Phase 3: Dashboard Redesign** — Reorder sections (KPIs → budget summary → recent transactions → charts), strengthen metric prominence, make financial state readable at a glance
- [ ] **Phase 4: Transactions & Add Transaction** — Redesign control band and transaction card hierarchy; narrow and refine the Add Transaction form with emphasis on amount and type
- [ ] **Phase 5: Budget & Analytics** — Reframe Budget around the monthly budget story; standardize Analytics chart widths, padding, and heading hierarchy
- [ ] **Phase 6: Responsive & States** — Verify and fix mobile layout across all pages; validate empty states and loading state presentation

## Phase Details

### Phase 1: Design Tokens & Typography
**Goal**: Establish the shared CSS design token system — spacing scale, surface hierarchy tokens, color palette refinements, and typography scale — so every subsequent phase has a consistent vocabulary to build on.
**Depends on**: Nothing (first phase)
**Requirements**: DSYS-01, DSYS-02, DSYS-03
**UI hint**: yes
**Success Criteria** (what must be TRUE):
  1. CSS custom properties define at minimum 3 surface levels (hero, card, utility/control), a spacing scale, and a typography scale with distinct weights for metric values, headings, and metadata
  2. Page titles, section headings, large numeric metric values, and secondary metadata are visually distinct from each other at a glance
  3. Surface differentiation is visible across the app — hero panels, cards, and control areas don't look identical
**Plans**: 3 plans

Plans:
- [ ] 01-01: Define and apply spacing scale and surface hierarchy tokens in index.css
- [ ] 01-02: Establish typography scale — metric values, headings, body, and metadata styles
- [ ] 01-03: Refine color palette tokens — semantic income/expense/neutral/accent states, reduce color noise

### Phase 2: Chart System & Hover Fix
**Goal**: Create a shared chart theming layer that standardizes all Recharts configuration — transparent containers, dark tooltips, explicit cursor styling, legend/axis colors — and introduces `supporting` vs `detailed` presentation modes. Eliminate the hover-to-white bug systemically.
**Depends on**: Phase 1
**Requirements**: DSYS-04, DSYS-05, DSYS-06
**UI hint**: yes
**Success Criteria** (what must be TRUE):
  1. Hovering any chart (pie, line, bar) produces no white background or flash
  2. Chart tooltips display with dark background and readable text matching the app palette
  3. A shared chart theme module exists that all three chart components consume
  4. Dashboard charts render in `supporting` mode (smaller, quieter), analytics charts in `detailed` mode (roomier, more prominent)
**Plans**: 3 plans

Plans:
- [ ] 02-01: Create shared chart theme module (chartTheme.js) — container, tooltip, cursor, axis, legend styles
- [ ] 02-02: Apply shared theme to all three chart components; implement supporting/detailed mode prop
- [ ] 02-03: Verify hover states across all chart types on dashboard and analytics pages

### Phase 3: Dashboard Redesign
**Goal**: Reorder and redesign the dashboard so users immediately see their financial state — KPI metrics first, budget state second, recent transactions third, charts as supporting context last. Large numeric values are the visual heroes.
**Depends on**: Phase 2
**Requirements**: DASH-01, DASH-02, DASH-03, DASH-04, DASH-05
**UI hint**: yes
**Success Criteria** (what must be TRUE):
  1. Dashboard section order is: KPI summary → budget summary block → recent transactions → chart grid
  2. Income, expenses, net balance, and top category figures are the most visually dominant elements on the page
  3. Budget summary reads as a "state of month" panel — more prominent than in current design
  4. Charts on dashboard use supporting mode and are visually subordinate to metrics and transactions
  5. Desktop dashboard answers "what is happening right now?" without scrolling
**Plans**: 3 plans

Plans:
- [ ] 03-01: Restructure dashboard layout — reorder sections, add page title and month context
- [ ] 03-02: Redesign KPI cards — editorial treatment, large numeric values as dominant elements
- [ ] 03-03: Improve budget summary block prominence and chart grid visual weight reduction

### Phase 4: Transactions & Add Transaction
**Goal**: Redesign the transactions page with a compact, layered control band where the list is the visual hero. Narrow and refine the Add Transaction form with emphasis on amount and type, intentional field grouping, and a decisive submit action.
**Depends on**: Phase 3
**Requirements**: TRNS-01, TRNS-02, TRNS-03, TRNS-04, TRNS-05, FORM-01, FORM-02, FORM-03, FORM-04, FORM-05
**UI hint**: yes
**Success Criteria** (what must be TRUE):
  1. Transactions control band (search, filters, sorting, clear) is compact and aligned — does not overpower the list
  2. Transaction card hierarchy is clear: title and amount are immediately scannable, metadata is quieter
  3. Recurring transaction highlighting is present and integrated naturally
  4. Empty state (no results) shows clear next-step copy without breaking layout
  5. Add Transaction form is narrower and more refined with amount and type toggle as the strongest visual elements
  6. Primary fields (amount, title, category, date) appear above secondary fields (notes, recurring); submit action looks decisive
**Plans**: 4 plans

Plans:
- [ ] 04-01: Redesign transactions toolbar into compact layered control band
- [ ] 04-02: Improve transaction card hierarchy and strengthen amount/title/metadata scan order
- [ ] 04-03: Redesign Add Transaction form — narrower layout, amount/type emphasis, field grouping
- [ ] 04-04: Add Transaction error state styling and submit action visual treatment

### Phase 5: Budget & Analytics
**Goal**: Reframe the Budget page around the monthly budget story with clearer progress presentation. Standardize the Analytics page — consistent chart widths, padding, heading hierarchy, and legend placement — so it feels cohesive and chart-led rather than a stack of widgets.
**Depends on**: Phase 4
**Requirements**: BUDG-01, BUDG-02, BUDG-03, ANLT-01, ANLT-02, ANLT-03, ANLT-04, ANLT-05
**UI hint**: yes
**Success Criteria** (what must be TRUE):
  1. Budget page leads with the monthly budget story — users can immediately see how close they are to their limit
  2. Budget progress (total spending, remaining, % used) is faster to read than current design
  3. Category breakdown is visually subordinate to core budget state
  4. Analytics charts use detailed presentation mode with consistent widths, internal padding, and heading hierarchy
  5. Line and bar charts have adequate breathing room — not stacked tightly
  6. Currency widget is present but visually reduced relative to required charts
**Plans**: 3 plans

Plans:
- [ ] 05-01: Redesign Budget page — monthly story focus, clearer progress presentation, subordinate category breakdown
- [ ] 05-02: Standardize Analytics layout — consistent chart widths, padding, headings, and legend placement
- [ ] 05-03: Apply detailed chart mode to Analytics; reduce currency widget visual prominence

### Phase 6: Responsive & States
**Goal**: Verify and fix mobile layout across all five pages so grids collapse cleanly, controls wrap predictably, and charts remain usable. Validate empty and loading states are restrained and maintain layout rhythm.
**Depends on**: Phase 5
**Requirements**: RESP-01, RESP-02, RESP-03, RESP-04, RESP-05, RESP-06
**Success Criteria** (what must be TRUE):
  1. KPI and chart grids on dashboard collapse to single column on mobile without overflow
  2. Transaction cards remain scannable on small screens; actions are accessible without crowding
  3. Toolbar controls wrap predictably on mobile — no horizontal scroll
  4. Chart legends and axis labels remain readable or simplify gracefully at small widths
  5. Empty states across all pages display clean, restrained copy without breaking card rhythm
  6. Currency API loading state is present and visually subtle
**Plans**: 3 plans

Plans:
- [ ] 06-01: Verify and fix mobile layout for dashboard and transactions pages
- [ ] 06-02: Verify and fix mobile layout for Add Transaction, Budget, and Analytics pages
- [ ] 06-03: Audit and fix empty states and loading state across all pages

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Design Tokens & Typography | 0/3 | Not started | - |
| 2. Chart System & Hover Fix | 0/3 | Not started | - |
| 3. Dashboard Redesign | 0/3 | Not started | - |
| 4. Transactions & Add Transaction | 0/4 | Not started | - |
| 5. Budget & Analytics | 0/3 | Not started | - |
| 6. Responsive & States | 0/3 | Not started | - |
