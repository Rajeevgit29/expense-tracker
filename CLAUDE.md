<!-- GSD:project-start source:PROJECT.md -->
## Project

**Finance Tracker Frontend Redesign**

A focused visual and UX redesign of an existing Personal Finance & Expense Analytics SPA. The app helps users understand where their money is going through transaction management, budget tracking, and charts. This milestone improves design quality, visual hierarchy, and chart stability without changing the feature set or route structure.

**Core Value:** A user opening the dashboard immediately understands their financial state — fast.

### Constraints

- **Tech Stack**: React + React Router DOM + Recharts + framer-motion + react-hook-form + yup — no substitutions
- **Routes**: All 5 routes must remain unchanged and functional
- **Features**: All PRD features (2.md) must remain present and working
- **Visual Mode**: Dark mode only — no light mode
- **Scope**: Redesign only — no new features, no backend, no auth
<!-- GSD:project-end -->

<!-- GSD:stack-start source:codebase/STACK.md -->
## Technology Stack

## Runtime & Build
- **Runtime:** Browser (SPA)
- **Build tool:** Vite 8 with `@vitejs/plugin-react`
- **Module format:** ES Modules (`"type": "module"` in package.json)
- **Node required for dev only** — no server-side runtime
## Languages
- **JavaScript (JSX)** — all source files use `.jsx` or `.js` extensions
- **CSS** — single global stylesheet (`src/index.css`) using CSS custom properties
- No TypeScript
## Core Framework
- **React 19.2** (`react`, `react-dom`)
- **React Router DOM 7.13** — multi-page SPA routing
## UI & Interaction
- **framer-motion 12.38** — page-entry animations, list stagger, AnimatePresence exit transitions
- **react-icons 5.6** — MD icon set used in sidebar nav and transaction action buttons
- **react-toastify 11** — bottom-right dark-themed toast notifications
## Forms & Validation
- **react-hook-form 7.72** — form state management in `AddTransaction.jsx`
- **@hookform/resolvers 5.2** — bridges yup schema to react-hook-form
- **yup 1.7** — schema-based validation (title, amount, category, date, type, notes, recurring)
## Data Visualization
- **Recharts 3.8** — charts library
## HTTP Client
- **axios 1.13** — used only for exchange rate API calls in `src/services/api.js`
## Utilities
- **date-fns 4.1** — date formatting (`format`, `parseISO`) throughout pages and components
- **uuid 13** — generates transaction IDs via `v4` in `FinanceContext.jsx`
## State & Persistence
- **React Context API** — `FinanceContext` wraps the app; no Redux/Zustand
- **localStorage** — `finance_transactions` and `finance_budget` keys for persistence
- **No backend** — purely client-side, data lives in the browser
## Dev Dependencies
- `vite ^8.0.3`
- `@vitejs/plugin-react ^6.0.1`
## Configuration Files
- `package.json` — `scripts: { dev, build, preview }`
- `vite.config.js` — likely minimal (not read, but implied by plugin-react usage)
- No `.env` files observed
- No ESLint, Prettier, or TypeScript config files present
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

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
## No Observed Conventions For
- Error boundaries
- Prop types or TypeScript types
- Test files
- Storybook or component isolation
- Code splitting / lazy loading
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

## Pattern
## Application Layers
```
```
## Entry Point
- `src/main.jsx` — mounts `<App />` into `#root`
- `src/App.jsx` — wraps app in `<FinanceProvider>` and `<BrowserRouter>`, defines all routes
## Routing Structure
```
```
## State Management
- `transactions` — array of transaction objects
- `budget` — `{ monthlyBudget: number }`
- Mutations: `addTransaction`, `updateTransaction`, `deleteTransaction`, `setBudget`
- Persistence: both slices sync to localStorage via `useEffect`
## Data Flow
```
```
## Component Communication
- Pages consume context via `useFinance()`
- Pages pass computed/filtered data down to presentational components as props
- No prop drilling beyond 1 level
- Charts are pure: receive `transactions` array, derive their own data internally
## Edit Flow
## Animation Pattern
- `framer-motion` stagger containers on Dashboard: `variants.container` with `staggerChildren`
- `AnimatePresence` wraps transaction lists for exit animations
- Page-entry animations: `initial={{ opacity: 0 }}` + `animate={{ opacity: 1 }}`
- Transaction card entry: `initial={{ opacity: 0, y: 8 }}` + `animate={{ opacity: 1, y: 0 }}`
## Chart Architecture
## Known Architectural Gaps
- Charts lack a shared theming layer — `contentStyle` is repeated per chart without a `cursor` override, causing the hover-turns-white bug
- `AddTransaction` doubles as an edit form via URL param — works but makes the page title/copy awkward
- No error boundary wrapping
- Font references (`DM Sans`, `DM Mono`) in CSS have no corresponding import
<!-- GSD:architecture-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd:quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd:debug` for investigation and bug fixing
- `/gsd:execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd:profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
