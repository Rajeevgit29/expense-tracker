# Requirements: Finance Tracker Frontend Redesign

**Defined:** 2026-03-27
**Core Value:** A user opening the dashboard immediately understands their financial state — fast.

## v1 Requirements

### Design System

- [ ] **DSYS-01**: Shared CSS design tokens defined (spacing scale, surface hierarchy, typography scale, color palette)
- [ ] **DSYS-02**: Global typography scale established — page titles, section headings, metric values, and metadata have distinct visual weight
- [ ] **DSYS-03**: Surface hierarchy distinguishes hero summary surfaces, standard content cards, utility/control panels, and chart panels
- [ ] **DSYS-04**: Shared chart theme layer created — transparent container background, dark tooltip, explicit cursor styling, legend/axis colors, active/hover states
- [ ] **DSYS-05**: Two chart presentation modes available — `supporting` (smaller, quieter, dashboard) and `detailed` (roomier, analytics)
- [ ] **DSYS-06**: Chart hover-to-white bug eliminated — no hover interaction produces a white background or flash across pie, line, or bar charts

### Dashboard

- [ ] **DASH-01**: Section order: KPI summary → budget summary block → recent transactions → chart grid
- [ ] **DASH-02**: KPI cards (income, expenses, net balance, top category) feel editorial — large numeric values are the most dominant elements
- [ ] **DASH-03**: Budget summary block has more prominence as a "state of month" panel
- [ ] **DASH-04**: Charts on dashboard use `supporting` presentation mode — visually subordinate to metrics and transactions
- [ ] **DASH-05**: Dashboard answers "what is happening right now?" at a glance without scrolling on desktop

### Transactions

- [ ] **TRNS-01**: Toolbar redesigned as compact, layered control band — search, filters, sorting, and clear controls are aligned and efficient
- [ ] **TRNS-02**: Transaction list is the visual hero — controls do not overpower the content
- [ ] **TRNS-03**: Transaction card hierarchy strengthened — title, amount, and metadata have clear scan order
- [ ] **TRNS-04**: Recurring transaction highlighting preserved and integrated naturally into the visual system
- [ ] **TRNS-05**: Empty state (no results) provides clear next-step language without breaking layout

### Add Transaction

- [ ] **FORM-01**: Form is narrower and more refined — not a generic full-width card treatment
- [ ] **FORM-02**: Amount field and type toggle (income/expense) have stronger visual emphasis than secondary fields
- [ ] **FORM-03**: Fields grouped intentionally — primary (amount, title, category, date) above secondary (notes, recurring)
- [ ] **FORM-04**: Error messages are visible and well-spaced
- [ ] **FORM-05**: Submit action is visually decisive

### Budget

- [ ] **BUDG-01**: Page centered on one monthly budget story — how close the user is to their limit
- [ ] **BUDG-02**: Budget progress presentation (total spending, remaining, % used) is faster to read than current
- [ ] **BUDG-03**: Category budget breakdown is visually subordinate to core budget state

### Analytics

- [ ] **ANLT-01**: Charts use `detailed` presentation mode — roomier, more prominent, primary content
- [ ] **ANLT-02**: Chart widths, internal padding, heading hierarchy, and legend placement are standardized
- [ ] **ANLT-03**: Line chart and bar chart have adequate breathing room — not stacked tightly
- [ ] **ANLT-04**: Analytics page feels cohesive and chart-led, not a stack of unrelated widgets
- [ ] **ANLT-05**: Currency widget present but visually reduced relative to required charts

### Responsive & States

- [ ] **RESP-01**: KPI and chart grids collapse cleanly on mobile
- [ ] **RESP-02**: Transaction cards maintain scan order on small screens without crowding actions
- [ ] **RESP-03**: Toolbar controls wrap predictably on mobile
- [ ] **RESP-04**: Chart legends and labels remain readable at smaller widths or simplify gracefully
- [ ] **RESP-05**: Empty chart states display restrained explanatory copy and maintain card layout rhythm
- [ ] **RESP-06**: Currency API loading state preserved and subtle

## Out of Scope

| Feature | Reason |
|---------|--------|
| Authentication / backend | Not a product goal; app is client-only |
| Replace Recharts | Constrained by PRD |
| Light mode | Dark mode is the only required visual mode |
| New routes or features beyond PRD | Redesign only |
| TypeScript migration | Outside scope of this effort |
| Error boundaries | Not part of visual redesign scope |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DSYS-01 | Phase 1 | Pending |
| DSYS-02 | Phase 1 | Pending |
| DSYS-03 | Phase 1 | Pending |
| DSYS-04 | Phase 2 | Pending |
| DSYS-05 | Phase 2 | Pending |
| DSYS-06 | Phase 2 | Pending |
| DASH-01 | Phase 3 | Pending |
| DASH-02 | Phase 3 | Pending |
| DASH-03 | Phase 3 | Pending |
| DASH-04 | Phase 3 | Pending |
| DASH-05 | Phase 3 | Pending |
| TRNS-01 | Phase 4 | Pending |
| TRNS-02 | Phase 4 | Pending |
| TRNS-03 | Phase 4 | Pending |
| TRNS-04 | Phase 4 | Pending |
| TRNS-05 | Phase 4 | Pending |
| FORM-01 | Phase 4 | Pending |
| FORM-02 | Phase 4 | Pending |
| FORM-03 | Phase 4 | Pending |
| FORM-04 | Phase 4 | Pending |
| FORM-05 | Phase 4 | Pending |
| BUDG-01 | Phase 5 | Pending |
| BUDG-02 | Phase 5 | Pending |
| BUDG-03 | Phase 5 | Pending |
| ANLT-01 | Phase 5 | Pending |
| ANLT-02 | Phase 5 | Pending |
| ANLT-03 | Phase 5 | Pending |
| ANLT-04 | Phase 5 | Pending |
| ANLT-05 | Phase 5 | Pending |
| RESP-01 | Phase 6 | Pending |
| RESP-02 | Phase 6 | Pending |
| RESP-03 | Phase 6 | Pending |
| RESP-04 | Phase 6 | Pending |
| RESP-05 | Phase 6 | Pending |
| RESP-06 | Phase 6 | Pending |

**Coverage:**
- v1 requirements: 35 total
- Mapped to phases: 35
- Unmapped: 0 ✓

---
*Requirements defined: 2026-03-27*
*Last updated: 2026-03-27 after initial definition*
