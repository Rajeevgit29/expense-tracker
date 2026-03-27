# ARCHITECTURE.md — System Design & Patterns

## Pattern

**Single-Page Application (SPA)** with client-side routing. No server, no API beyond the exchange rate endpoint. All state is ephemeral (React Context) or persisted to localStorage.

## Application Layers

```
┌──────────────────────────────────────────────────┐
│  Pages (route-level views)                        │
│  Dashboard · Transactions · AddTransaction        │
│  Budget · Analytics                               │
├──────────────────────────────────────────────────┤
│  Components (shared UI)                           │
│  Layout · BudgetCard · TransactionCard            │
│  SearchBar · Filters · Charts/*                   │
├──────────────────────────────────────────────────┤
│  Hooks (domain logic)                             │
│  useBudget · useCurrency · useTransactions        │
│  useDebounce                                      │
├──────────────────────────────────────────────────┤
│  Context (global state)                           │
│  FinanceContext — transactions + budget           │
├──────────────────────────────────────────────────┤
│  Services / Utils                                 │
│  api.js (axios) · currencyFormatter.js            │
├──────────────────────────────────────────────────┤
│  Persistence                                      │
│  localStorage (finance_transactions, finance_budget)│
└──────────────────────────────────────────────────┘
```

## Entry Point

- `src/main.jsx` — mounts `<App />` into `#root`
- `src/App.jsx` — wraps app in `<FinanceProvider>` and `<BrowserRouter>`, defines all routes

## Routing Structure

All routes are nested under the `<Layout />` component (sidebar + main content area):

```
/                     → redirect to /dashboard
/dashboard            → Dashboard.jsx
/transactions         → Transactions.jsx
/transactions/new     → AddTransaction.jsx (also handles ?edit={id} for editing)
/budget               → Budget.jsx
/analytics            → Analytics.jsx
```

## State Management

**FinanceContext** (`src/context/FinanceContext.jsx`) is the single source of truth:
- `transactions` — array of transaction objects
- `budget` — `{ monthlyBudget: number }`
- Mutations: `addTransaction`, `updateTransaction`, `deleteTransaction`, `setBudget`
- Persistence: both slices sync to localStorage via `useEffect`

No derived state is stored in context — all computation (totals, budget stats, filtered lists) happens in page-level `useMemo` hooks or domain hooks.

## Data Flow

```
localStorage ──► FinanceContext (initial state)
                       │
              ┌────────┴────────┐
              ▼                 ▼
         Page components    Custom hooks
         (useMemo local)    (useBudget, useTransactions)
              │
         Chart components (receive transactions as props)
```

## Component Communication

- Pages consume context via `useFinance()`
- Pages pass computed/filtered data down to presentational components as props
- No prop drilling beyond 1 level
- Charts are pure: receive `transactions` array, derive their own data internally

## Edit Flow

Edit mode in `AddTransaction.jsx` is driven by a URL query param `?edit={id}`. The page reads it, finds the transaction in context, and pre-fills the form. On submit, calls `updateTransaction` instead of `addTransaction`.

## Animation Pattern

- `framer-motion` stagger containers on Dashboard: `variants.container` with `staggerChildren`
- `AnimatePresence` wraps transaction lists for exit animations
- Page-entry animations: `initial={{ opacity: 0 }}` + `animate={{ opacity: 1 }}`
- Transaction card entry: `initial={{ opacity: 0, y: 8 }}` + `animate={{ opacity: 1, y: 0 }}`

## Chart Architecture

All 3 charts follow the same pattern:
1. Receive `transactions` prop
2. Derive chart data internally with inline reduce/filter
3. Render `<ResponsiveContainer>` wrapping a Recharts chart type
4. Render empty state as `<p>` if no data
5. Tooltip styled via `contentStyle` prop only — **no shared chart theme**

## Known Architectural Gaps

- Charts lack a shared theming layer — `contentStyle` is repeated per chart without a `cursor` override, causing the hover-turns-white bug
- `AddTransaction` doubles as an edit form via URL param — works but makes the page title/copy awkward
- No error boundary wrapping
- Font references (`DM Sans`, `DM Mono`) in CSS have no corresponding import
