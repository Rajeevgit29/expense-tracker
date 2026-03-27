# TESTING.md — Test Structure & Practices

## Current State

**No tests exist in this codebase.**

There are no test files, no test runner configuration, no testing libraries installed, and no test-related npm scripts.

## Evidence

- `package.json` has no `test` script, no `vitest`, `jest`, `@testing-library/*`, or `cypress` dependencies
- No `*.test.jsx`, `*.test.js`, `*.spec.*`, or `__tests__/` directories found
- No `vitest.config.*`, `jest.config.*`, or similar configuration files

## Risk Profile

Given the absence of tests, the following areas are high-risk for regressions during the redesign:

| Risk Area | Why Risky |
|-----------|-----------|
| `useTransactions` filter/sort logic | Pure logic, easily testable, used everywhere |
| `useBudget` calculation | Critical for correctness on Budget + Dashboard |
| `FinanceContext` CRUD operations | Core mutation logic |
| Chart data derivation | Inline reduce/filter in chart components |
| `AddTransaction` edit mode | URL param + form reset + context update |
| `formatINR` output | Used across all monetary displays |

## If Tests Were Added

The stack already has Vite, so **Vitest** would be the natural test runner. Recommended additions:

```
vitest
@testing-library/react
@testing-library/user-event
@testing-library/jest-dom
jsdom (for DOM environment)
```

Vitest config would go in `vite.config.js` under `test: { environment: 'jsdom' }`.

## Recommended Test Strategy for Redesign

Since no tests exist, functional regression should be verified manually:

1. All 5 routes render without errors
2. Add transaction → appears in list + localStorage
3. Edit transaction → form pre-fills, update persists
4. Delete transaction → removed from list + localStorage
5. Search filters list dynamically
6. Category/type/date filters work correctly
7. Sort by date/amount/category works
8. Budget save updates progress bar
9. Dashboard KPIs reflect current month data
10. Chart hover does not produce white overlay (key bug to fix)
