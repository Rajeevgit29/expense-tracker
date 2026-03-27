# CONVENTIONS.md — Code Style & Patterns

## Component Style

- **Functional components only** — no class components
- **Default exports** for all components and pages
- **Named exports** for context provider and hook (`export function FinanceProvider`, `export const useFinance`)
- Components are defined inline (arrow function or `function` declaration), not split into sub-files

## State Patterns

- `useState` for local UI state (search input, filter values, budget input field)
- `useMemo` for derived data (stats, filtered lists, chart data) — dependencies specified correctly
- `useEffect` for side effects only (localStorage sync, API fetch on mount)
- No `useCallback` observed — not needed at current component complexity

## Form Handling

- `react-hook-form` with `yupResolver` for the add/edit transaction form
- Schema defined as `yup.object({...})` at module scope (not inside component)
- `watch('type')` used to reactively update the type-toggle button state
- `reset()` used to pre-fill form when editing an existing transaction

## Data Derivation Pattern

Expensive computations done with `useMemo` inside components:

```jsx
const stats = useMemo(() => {
  const now = format(new Date(), 'yyyy-MM')
  const monthly = transactions.filter(...)
  // ...
  return { totalIncome, totalExpense, net, topCat }
}, [transactions])
```

Chart data derived inline inside the chart component (not passed from parent):

```jsx
const data = Object.entries(
  transactions.filter(t => t.type === 'expense').reduce(...)
).map(([name, value]) => ({ name, value }))
```

## CSS Conventions

- Single global stylesheet (`src/index.css`) — no CSS modules, no styled-components, no Tailwind
- CSS custom properties for all design tokens, defined in `:root`
- Class naming: BEM-ish but abbreviated — `.tc-*` prefix for transaction card sub-elements, `.kpi-*` for KPI cards
- Modifier classes appended: `.transaction-card.recurring`, `.type-btn.active.income`
- Inline styles used sparingly for one-off overrides (`style={{ marginBottom: 24 }}`)

## Conditional Rendering

- Ternary for simple cases: `{transactions.length === 0 ? <Empty /> : <List />}`
- Short-circuit `&&` for optional elements: `{hasActiveFilters && <ClearButton />}`
- Empty state returned early from chart components: `if (!data.length) return <p>...</p>`

## Event Handling

- Inline arrow functions in JSX for simple handlers: `onChange={(e) => setSearch(e.target.value)}`
- Named handlers for anything more complex: `const handleDelete = () => { ... }`

## Navigation

- `useNavigate()` for programmatic navigation after form submit
- `<Link>` and `<NavLink>` for declarative links
- Edit URL pattern: `/transactions/new?edit={uuid}` — read with `useSearchParams()`

## Formatting

- Numbers formatted with `formatINR()` — uses `Intl.NumberFormat` with `en-IN` locale
- Dates formatted with `date-fns` `format()` — various patterns (`'yyyy-MM'`, `'dd MMM yyyy'`, `'MMM yy'`)
- Recurring transactions: `.recurring` CSS class + left border indicator + badge in meta

## Import Order (informal)

1. React core (`import { useState } from 'react'`)
2. Router (`import { useNavigate } from 'react-router-dom'`)
3. Third-party libs (framer-motion, react-hook-form, etc.)
4. Internal context/hooks
5. Components
6. Utils/services

## No Observed Conventions For

- Error boundaries
- Prop types or TypeScript types
- Test files
- Storybook or component isolation
- Code splitting / lazy loading
