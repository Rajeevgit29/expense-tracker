# STRUCTURE.md — Directory Layout & Organization

## Root

```
ReactProject2/
├── src/                    # All application source code
├── public/                 # Static assets (not explored, standard Vite)
├── node_modules/
├── package.json
├── .planning/              # GSD planning directory (this session)
└── (vite.config.js)        # Implied by @vitejs/plugin-react
```

## Source Tree

```
src/
├── main.jsx                # App entry point — mounts React root
├── App.jsx                 # Router + provider setup
├── index.css               # Single global stylesheet (CSS custom props + all classes)
│
├── context/
│   └── FinanceContext.jsx  # Global state: transactions, budget, CRUD operations
│
├── pages/                  # Route-level components (one per route)
│   ├── Dashboard.jsx       # /dashboard — KPI grid, budget, recent txns, charts
│   ├── Transactions.jsx    # /transactions — search/filter/sort + transaction list
│   ├── AddTransaction.jsx  # /transactions/new — add form + edit mode (?edit=id)
│   ├── Budget.jsx          # /budget — budget input + progress + category breakdown
│   └── Analytics.jsx       # /analytics — metrics + all 3 charts + currency widget
│
├── components/
│   ├── Layout.jsx          # App shell: sidebar nav + <Outlet />
│   ├── BudgetCard.jsx      # Budget progress bar (used on Dashboard + Budget page)
│   ├── TransactionCard.jsx # Single transaction row with edit/delete actions
│   ├── SearchBar.jsx       # Search input with icon
│   ├── Filters.jsx         # Category + type + date range filter controls
│   └── Charts/
│       ├── CategoryPieChart.jsx      # Pie chart — expenses by category
│       ├── MonthlyTrendChart.jsx     # Line chart — income vs expense over time
│       └── IncomeExpenseBarChart.jsx # Bar chart — monthly income vs expense
│
├── hooks/
│   ├── useBudget.js        # Computes spent/remaining/pct from context
│   ├── useCurrency.js      # Fetches exchange rates from API
│   ├── useTransactions.js  # Filters + sorts transactions from context
│   └── useDebounce.js      # Generic debounce hook (used for search input)
│
├── services/
│   └── api.js              # axios client for exchangerate-api.com
│
└── utils/
    └── currencyFormatter.js # formatINR(), CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS
```

## Key Locations

| What | Where |
|------|-------|
| CSS variables (design tokens) | `src/index.css` `:root {}` block |
| All CSS classes | `src/index.css` (single file) |
| Category definitions | `src/utils/currencyFormatter.js` — `CATEGORIES` array |
| Category colors for charts | `src/utils/currencyFormatter.js` — `CATEGORY_COLORS` array |
| Sample transaction data | `src/context/FinanceContext.jsx` — `SAMPLE_TRANSACTIONS` |
| Route definitions | `src/App.jsx` |
| Sidebar navigation items | `src/components/Layout.jsx` — `navLinks` array |

## Naming Conventions

- **Components:** PascalCase `.jsx` files
- **Hooks:** camelCase `use*` prefix, `.js` extension
- **Utilities/services:** camelCase `.js` files
- **CSS classes:** kebab-case (`.kpi-card`, `.tc-amount`, `.toolbar-row`)
- **CSS variables:** `--kebab-case` (e.g., `--bg2`, `--accent-dim`, `--text2`)

## File Count by Area

- Pages: 5 files
- Components: 8 files (5 root + 3 in Charts/)
- Hooks: 4 files
- Context: 1 file
- Services: 1 file
- Utils: 1 file
- CSS: 1 file (all styles in `index.css`)
- **Total source files: ~21**
