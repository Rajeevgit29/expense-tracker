# CONCERNS.md — Technical Debt & Issues

## Critical Bug: Chart Hover Turns White

**Symptom:** When hovering Recharts charts, the plot area flashes white.

**Root cause:** All 3 chart components pass `contentStyle` to `<Tooltip>` to override the tooltip popup appearance, but do NOT set `cursor` prop on `<Pie>`, `<Bar>`, or `<Line>`. Recharts defaults the hover cursor/overlay to a light fill. On dark backgrounds this appears as a white flash.

**Affected files:**
- `src/components/Charts/CategoryPieChart.jsx` — `<Pie>` missing `activeShape` or cursor override
- `src/components/Charts/IncomeExpenseBarChart.jsx` — `<Bar>` missing `cursor={{ fill: 'transparent' }}`
- `src/components/Charts/MonthlyTrendChart.jsx` — `<LineChart>` activeDot may have default light fill

**Fix required:** Shared chart theme object with explicit `cursor`, `activeShape`, and tooltip overrides applied consistently to all 3 chart types.

---

## No Shared Chart Theme

Each chart has its own tooltip `contentStyle` copy-pasted. There is no shared chart configuration object or wrapper component. Changes to chart styling require edits in 3 separate files.

**Files:** `CategoryPieChart.jsx`, `MonthlyTrendChart.jsx`, `IncomeExpenseBarChart.jsx`

---

## Missing Font Imports

`src/index.css` references `'DM Sans'` and `'DM Mono'` throughout, but neither Google Fonts link nor `@font-face` declarations exist in the codebase. The fonts fall back to `system-ui` and `monospace`, which means the visual design may differ from intended.

**Impact:** Typography won't match design intent. DM Mono monospace values look different from system monospace fonts.

---

## Mobile Sidebar Not Functional

`src/index.css` at `@media (max-width: 860px)` hides the sidebar with `transform: translateX(-100%)` but there is no hamburger menu, drawer toggle, or any mechanism to open it. The app is functionally broken on mobile — navigation is inaccessible.

**File:** `src/components/Layout.jsx` — no mobile menu state or toggle button

---

## Dashboard Chart Order (Design Debt)

Per the design doc, recent transactions should appear **above** charts on the dashboard. Currently in `Dashboard.jsx`, the chart grid (`charts-grid`) renders at line ~48 and recent transactions render after it. This contradicts the stated information hierarchy.

**File:** `src/pages/Dashboard.jsx`

---

## Edit URL Pattern Is Fragile

The edit flow passes `?edit={id}` as a URL query param to `/transactions/new`. There is no redirect or guard if `editId` is present but no matching transaction is found — `editing` will be `null` and the form silently shows the add form instead of an error state.

**File:** `src/pages/AddTransaction.jsx`

---

## No Error Boundary

The entire app is unprotected by React error boundaries. A rendering error in any component (e.g., a chart receiving malformed data) will crash the whole app with a blank screen.

---

## localStorage Parse Errors Silently Swallowed

`FinanceContext.jsx` wraps `JSON.parse` in try/catch but falls back to `SAMPLE_TRANSACTIONS`, silently discarding corrupted user data. There is no notification to the user.

**File:** `src/context/FinanceContext.jsx`

---

## No Input Sanitization on Amount

`Number(t.amount)` is called repeatedly across multiple files without validation that the stored value is actually a valid number. If a bad value enters context (e.g., via direct localStorage edit), calculations will produce `NaN` silently.

**Files:** `Dashboard.jsx`, `Budget.jsx`, `Analytics.jsx`, all chart components

---

## Dashboard Charts Reuse All-Time Data, Not Monthly

`CategoryPieChart` and `IncomeExpenseBarChart` on the Dashboard receive `transactions` (all time), not filtered to the current month. The KPI cards above show monthly data, creating a mismatch on the same screen.

**File:** `src/pages/Dashboard.jsx` lines ~58-65

---

## No Loading or Skeleton States for Main Content

Only the currency API has a loading state. The main transaction list, charts, and KPI cards render immediately from localStorage/context with no loading treatment — this is fine for the current architecture but worth noting if a backend is ever added.

---

## Vite Config Not Reviewed

`vite.config.js` was not found during exploration. It may exist with relevant path aliases or proxy configuration, or the project may rely entirely on plugin defaults.
