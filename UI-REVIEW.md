# UI Review — Personal Finance & Expense Analytics App

**Audited:** 2026-03-27
**Baseline:** Abstract 6-pillar standards (no UI-SPEC.md)
**Screenshots:** Not captured (code-only audit)

---

## Pillar Scores

| Pillar | Score | Key Finding |
|--------|-------|-------------|
| 1. Copywriting | 3/4 | Sidebar "Menu" label is filler; sort direction options are semantically wrong for non-date sorts |
| 2. Visuals | 3/4 | Strong card hierarchy; emoji icons are OS-renderer-dependent; chart empty states use inconsistent treatment |
| 3. Color | 3/4 | Semantic palette is well-executed; `--blue`/`--blue-dim` are dead variables; budget category bars are monochromatic vs colorful pie |
| 4. Typography | 3/4 | DM Sans + DM Mono pairing is excellent; chart card headings at 0.82rem uppercase are near illegible at scale |
| 5. Spacing | 2/4 | 36 inline `style={}` spacing overrides across JSX; two `maxWidth` hardcodes; no consistent spacing rhythm between page sections |
| 6. Experience Design | 2/4 | No submit guard on form (double-submit risk); mobile add path broken (sidebar hidden, no FAB); sort labels wrong for amount/category fields |

**Overall: 16/24**

---

## Top 3 Priority Fixes

1. **Sort direction labels say "Newest/Oldest first" regardless of sort field** — when sorting by Amount or Category, "Oldest first" is semantically nonsensical, confusing users — `Transactions.jsx:50-51`: conditionally render "High → Low / Low → High" when sortBy=amount, "A → Z / Z → A" when sortBy=category

2. **No submit guard on AddTransaction form** — button stays active during/after submission, enabling double-submission — `AddTransaction.jsx:110`: destructure `isSubmitting` from `formState`, add `disabled={isSubmitting}` to submit button

3. **Mobile: only path to "Add Transaction" is the hidden sidebar** — the sidebar is `transform: translateX(-100%)` on mobile but there's no hamburger toggle or FAB fallback — add a fixed `+` floating action button (`position: fixed; bottom: 24px; right: 24px`) that appears only on `max-width: 860px`

---

## Detailed Findings

### Pillar 1: Copywriting (3/4)

**Passes:**
- Form labels are precise and include units: "Amount (₹)", "Monthly Budget (₹)"
- Toast messages are specific and action-oriented: "Transaction added!", "Transaction updated!", "Transaction deleted"
- Page subtitles are contextual: "Financial overview — March 2026", "1 transaction", "10 transactions found"
- Empty state on Transactions page is clear: "No transactions match your filters."

**Issues:**
- `Layout.jsx:22` — `<div class="sidebar-section-label">Menu</div>` — "Menu" labels what is visually self-evident. Either remove it or use a more informative label like "Navigate"
- `Transactions.jsx:50-51` — Sort options "Newest first" / "Oldest first" only make sense when `sortBy === 'date'`. When sorting by Amount or Category, these labels are wrong. Fix: conditionally render label text based on `sortBy` value
- `Analytics.jsx:61` — `"1 INR = (live rates from exchangerate-api.com)"` — parenthetical with source URL is awkward microcopy. Clean it to: `"Live exchange rates · exchangerate-api.com"`
- `Budget.jsx:50` — `"Spending by Category (This Month)"` — the parenthetical weakens the heading. Use: `"Category Breakdown — This Month"`

---

### Pillar 2: Visuals (3/4)

**Passes:**
- KPI cards with 2px color-coded top borders create immediate type-scanning
- Recurring transactions get a yellow left-border accent — clear signal without noise
- Sidebar emerald radial glow adds atmospheric depth
- BudgetCard progress bar color shifts dynamically (green → yellow → red) — excellent progressive feedback
- Charts variety (pie + line + bar) covers multiple insight angles appropriately

**Issues:**
- `TransactionCard.jsx:22` — `tc-icon` uses emoji (e.g. `🍔`, `✈️`) rendered as text. Emoji appearance varies significantly across OS/browser (Apple renders them large and colorful; Android and Linux are different). Use SVG icons from `react-icons` instead for rendering consistency
- `Dashboard.jsx:73-89` — Recent Transactions section renders plain `.transaction-card` divs without `AnimatePresence` — visually identical to the full list but without the enter/exit animations, creating an inconsistency between pages
- Chart empty states (`CategoryPieChart.jsx:15`, `MonthlyTrendChart.jsx:15`, `IncomeExpenseBarChart.jsx:15`) use inline styles rather than the `.empty-state` class — visually they appear differently sized and aligned vs the Transactions empty state

---

### Pillar 3: Color (3/4)

**Passes:**
- Green = income, red = expense, yellow = recurring/warning, teal = brand/neutral — consistent semantic mapping across all components
- 4-layer background depth (bg → bg2 → bg3 → bg4) creates clear surface hierarchy
- `-dim` variants for each semantic color are used consistently for backgrounds
- No hardcoded hex colors in JSX (confirmed: 0 matches for `'#` in style props)

**Issues:**
- `index.css:26-27` — `--blue: #3b82f6` and `--blue-dim: rgba(59,130,246,0.10)` are defined but **never referenced anywhere** in the codebase. Dead variables should be removed to avoid confusion when future contributors assume they can use `var(--blue)`
- `Budget.jsx:60` — Category breakdown bars all use `var(--accent)` (same teal for every category). The Analytics pie chart correctly uses `CATEGORY_COLORS` (9 distinct colors). This inconsistency means the same "Rent" category is teal in the budget view but purple in the pie. Use the same `CATEGORY_COLORS` array for budget bars, indexed against `CATEGORIES`
- `--border2: #2d3354` is used only in one hover state and one badge border — underutilized. Could replace some `var(--border)` uses in elevated surfaces to reinforce the depth system

---

### Pillar 4: Typography (3/4)

**Passes:**
- **DM Sans + DM Mono pairing is the strongest design decision in the codebase.** Numbers in mono with `tabular-nums` immediately give a financial data feel and solve the column-alignment problem in transaction lists
- Letter-spacing on uppercase labels (0.07–0.1em) is calibrated correctly — legible without being exaggerated
- Weight distribution is clear: 400 body → 500 values → 600 labels/buttons → 700 headings

**Issues:**
- `index.css:295` — `.chart-card h3` at `0.82rem` + `text-transform: uppercase` produces very small text (~12px effective). At 1080p this is fine; at 768px it approaches illegibility. Raise to `0.85rem` minimum or drop the uppercase treatment
- KPI value at `1.45rem` vs page heading at `1.6rem` — only 0.15rem apart, which makes the dashboard feel like it has two competing "title-level" elements when the KPI grid and page heading stack
- `italic` variant of DM Sans is loaded via Google Fonts but never used. Either use it (e.g., for notes/subtitles) or remove it from the font URL to save bandwidth

---

### Pillar 5: Spacing (2/4)

**Evidence:** 36 `style={{...}}` occurrences across JSX files, of which ~20 are spacing-only overrides.

**Passes:**
- Card padding is consistently `20px` across `.card`, `.kpi-card`, `.chart-card`
- Page content padding (`36px`) provides generous breathing room on desktop
- `--radius` / `--radius-lg` hierarchy for components vs containers is well-applied

**Issues (concrete file:line references):**

| Location | Issue |
|---|---|
| `BudgetCard.jsx:8` | `style={{ marginBottom: 18 }}` hardcoded — should be in CSS |
| `Budget.jsx:38` | `style={{ maxWidth: 480, marginBottom: 24 }}` — no CSS class for narrow form containers |
| `Budget.jsx:50` | `style={{ marginBottom: 16 }}` on `h3` — should be `.card h3` selector |
| `Budget.jsx:54` | `style={{ marginBottom: 14 }}` per-item — should be `.category-bar + .category-bar` gap |
| `Dashboard.jsx:66` | `style={{ marginBottom: 24 }}` on charts grid — should be a CSS utility |
| `Analytics.jsx:29` | `style={{ marginBottom: 24 }}` on KPI grid — same as above |
| `Analytics.jsx:59` | `style={{ marginTop: 24 }}` on currency widget — no spacing rhythm with section above |
| `AddTransaction.jsx:58` | `style={{ maxWidth: 560 }}` — duplicates the 480 pattern from Budget; consolidate into `.card--narrow` modifier |

**Fix pattern:** Add these utility classes to `index.css`:
```css
.card--narrow    { max-width: 520px; }
.mt-section      { margin-top: 24px; }
.mb-section      { margin-bottom: 24px; }
```
And set margins on `.card` children (`h3`, etc.) via CSS selectors rather than inline styles.

---

### Pillar 6: Experience Design (2/4)

**Passes:**
- `useDebounce(300ms)` on search — prevents API thrash, smooth UX
- Budget bar color shifts green→yellow→red at 70%/90% thresholds — progressive feedback without cluttering the UI
- `AnimatePresence` on transaction list gives clean enter/exit for adds and deletes
- Edit flow correctly pre-populates all fields via `useEffect(() => reset(editing))`
- Currency API correctly handles loading and error states

**Issues:**

1. **No submit guard** (`AddTransaction.jsx:110`) — `useForm` provides `formState.isSubmitting`; the submit button has no `disabled` prop. On slow devices or double-click, two identical transactions can be created.

2. **Mobile add path is broken** — `index.css:853`: `.sidebar { transform: translateX(-100%) }` on mobile, with no toggle mechanism. The Transactions page header row was changed to remove the "Add New" button. The only route to `/transactions/new` on mobile is now via URL or a sidebar the user cannot see. Need either: (a) a floating action button at `position: fixed; bottom: 24px; right: 24px` on mobile, or (b) restore the header CTA on the Transactions page.

3. **Sort labels are semantically wrong for non-date fields** — `Transactions.jsx:50-51`: "Newest first" when sorting by `amount` is confusing. Suggested fix:
   ```js
   const sortDirLabels = {
     date:     ['Newest first', 'Oldest first'],
     amount:   ['High → Low', 'Low → High'],
     category: ['A → Z', 'Z → A'],
   }
   ```

4. **No delete confirmation** — `TransactionCard.jsx:33-35`: Deletes are immediate with no undo. Given transactions are financial records, a brief undo toast ("Deleted · Undo") using a timeout-based approach would be more appropriate than a modal and prevents accidental data loss.

5. **Budget category bars are all the same color** (`Budget.jsx:60`) — visually indistinguishable from each other at a glance. This is both a color (Pillar 3) and UX problem — users cannot scan which bar is which without reading the label.

---

## Registry Safety

No `components.json` found — shadcn not initialized. Registry audit skipped.

---

## Files Audited

```
src/index.css
src/App.jsx
src/components/Layout.jsx
src/components/TransactionCard.jsx
src/components/BudgetCard.jsx
src/components/SearchBar.jsx
src/components/Filters.jsx
src/components/Charts/CategoryPieChart.jsx
src/components/Charts/MonthlyTrendChart.jsx
src/components/Charts/IncomeExpenseBarChart.jsx
src/pages/Dashboard.jsx
src/pages/Transactions.jsx
src/pages/AddTransaction.jsx
src/pages/Budget.jsx
src/pages/Analytics.jsx
src/utils/currencyFormatter.js
index.html
```
