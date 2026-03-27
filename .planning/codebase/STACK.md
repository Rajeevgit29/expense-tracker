# STACK.md — Technology Stack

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
  - `PieChart` + `Pie` + `Cell` — `CategoryPieChart.jsx`
  - `LineChart` + `Line` — `MonthlyTrendChart.jsx`
  - `BarChart` + `Bar` — `IncomeExpenseBarChart.jsx`
  - All charts use `ResponsiveContainer`, `Tooltip`, `Legend`, `CartesianGrid`, `XAxis`, `YAxis`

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
