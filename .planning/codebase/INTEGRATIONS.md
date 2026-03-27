# INTEGRATIONS.md — External Services & APIs

## External APIs

### Exchange Rate API
- **Service:** exchangerate-api.com (free tier)
- **Endpoint:** `https://api.exchangerate-api.com/v4/latest/{base}`
- **Usage:** `GET /INR` — fetches exchange rates relative to Indian Rupee
- **File:** `src/services/api.js`
- **Client setup:** axios instance with `baseURL` and 8-second timeout
- **Consuming hook:** `src/hooks/useCurrency.js` — called once on mount in `Analytics.jsx`
- **Display:** 6 currencies shown (USD, EUR, GBP, AED, SGD, JPY) in currency widget on Analytics page
- **Error handling:** error message stored in state, displayed in red on failure
- **Loading state:** "Loading rates…" text shown while fetching

## Browser APIs

### localStorage
- **Key `finance_transactions`** — JSON array of transaction objects; initialized from `SAMPLE_TRANSACTIONS` if empty
- **Key `finance_budget`** — JSON object `{ monthlyBudget: number }`; defaults to `50000`
- Both written via `useEffect` in `FinanceContext.jsx` whenever state changes

## No Other Integrations

- No authentication provider
- No analytics/tracking (no GA, Segment, etc.)
- No database or backend API
- No WebSockets or real-time updates
- No payment or financial institution APIs
- No push notifications
- No CDN for assets (all bundled via Vite)

## Font Loading (Implicit)

- App references `'DM Sans'` and `'DM Mono'` in CSS but no explicit Google Fonts import was found in source — these fonts either need to be added or fall back to system-ui / monospace
