# React & Project Viva Study Guide

---

## Table of Contents

1. [What Is React?](#1-what-is-react)
2. [JSX](#2-jsx)
3. [Components](#3-components)
4. [Props](#4-props)
5. [State — useState](#5-state--usestate)
6. [Side Effects — useEffect](#6-side-effects--useeffect)
7. [Derived Data — useMemo](#7-derived-data--usememo)
8. [Refs — useRef](#8-refs--useref)
9. [Custom Hooks](#9-custom-hooks)
10. [Context API](#10-context-api)
11. [React Router DOM](#11-react-router-dom)
12. [Forms — react-hook-form + Yup](#12-forms--react-hook-form--yup)
13. [Animation — framer-motion](#13-animation--framer-motion)
14. [Charts — Recharts](#14-charts--recharts)
15. [Project Architecture](#15-project-architecture)
16. [Data Flow in This Project](#16-data-flow-in-this-project)
17. [Every File Explained](#17-every-file-explained)
18. [Common Viva Questions & Answers](#18-common-viva-questions--answers)

---

## 1. What Is React?

React is a **JavaScript library** for building user interfaces. Created by Facebook (Meta) in 2013.

### Core ideas

**Component-based:** You build UIs by composing small, reusable pieces called components. A component is just a function that returns some HTML-like syntax (JSX).

**Declarative:** You describe *what* the UI should look like given the current data, not *how* to update the DOM step by step. React figures out the DOM changes.

**Reactive (one-way data flow):** When data (state) changes, React automatically re-renders the component and updates the DOM. Data flows *down* from parent to child through props.

### The Virtual DOM

The browser's real DOM is slow to update. React keeps a **virtual DOM** — a lightweight JavaScript copy of the real DOM.

When state changes:
1. React re-renders the component into a new virtual DOM tree
2. React **diffs** the new tree against the previous one (finds what changed)
3. React applies only the minimal set of real DOM changes (called **reconciliation**)

This makes React fast because real DOM operations are expensive; JavaScript comparisons are cheap.

### React 19 (what this project uses)

React 19 is the latest major version. Key things: functional components, hooks, concurrent features. This project uses React 19.2.

---

## 2. JSX

JSX stands for **JavaScript XML**. It looks like HTML inside JavaScript but is not HTML.

```jsx
// JSX
const element = <h1 className="title">Hello</h1>

// What it compiles to (JavaScript)
const element = React.createElement('h1', { className: 'title' }, 'Hello')
```

### Key JSX rules

**className, not class:** `class` is a reserved word in JavaScript, so JSX uses `className`.

**Self-closing tags:** Every tag must close. `<img />`, `<br />`, `<input />`.

**One root element:** A component must return one root element. Wrap siblings in `<div>` or a **Fragment** `<>...</>`.

**Expressions in curly braces:** Any JavaScript expression goes inside `{}`.

```jsx
const name = 'Alice'
const age = 25

return (
  <div>
    <p>{name}</p>             {/* variable */}
    <p>{age * 2}</p>          {/* expression */}
    <p>{age > 18 ? 'Adult' : 'Minor'}</p>  {/* ternary */}
  </div>
)
```

**Conditional rendering:**

```jsx
// Ternary — show one thing OR another
{isLoggedIn ? <Dashboard /> : <Login />}

// Short-circuit && — show something OR nothing
{isLoggedIn && <Dashboard />}
```

**List rendering:** Use `.map()` and provide a `key` prop.

```jsx
const items = ['apple', 'banana', 'cherry']

return (
  <ul>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
)
```

The `key` prop helps React identify which items changed/added/removed. It must be unique among siblings. Don't use array index as key if the list can reorder.

**Inline styles:** Pass an object, not a string. Property names are camelCase.

```jsx
<div style={{ backgroundColor: 'red', fontSize: '16px' }}>
```

---

## 3. Components

A component is a **function** that:
- Accepts **props** (input data) as an argument
- Returns **JSX** (what to render)

```jsx
// Simplest possible component
function Greeting() {
  return <h1>Hello world</h1>
}

// With props
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>
}

// Used in JSX like an HTML tag
<Greeting name="Alice" />
```

### Functional vs Class components

Modern React uses **functional components** exclusively. Class components are the old way (pre-2019) and you won't write new ones.

```jsx
// Functional (modern — what this project uses)
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}

// Class (old way — for reference only)
class Counter extends React.Component {
  state = { count: 0 }
  render() {
    return <button onClick={() => this.setState({ count: this.state.count + 1 })}>{this.state.count}</button>
  }
}
```

### Re-rendering

A component re-renders when:
1. Its own **state** changes
2. Its **props** change
3. Its **parent** re-renders (unless optimized with `React.memo`)

Re-rendering does not mean the DOM updates — React diffs first and only changes what's needed.

### Default exports

Each component file uses `export default`. This means:

```jsx
// In Button.jsx
export default function Button() { ... }

// In another file
import Button from './Button'  // name can be anything
```

---

## 4. Props

Props (properties) are how parent components pass data **down** to child components. They are **read-only** — a child never modifies its own props.

```jsx
// Parent passes data
<TransactionCard
  transaction={t}
  onDelete={handleDelete}
/>

// Child receives it
function TransactionCard({ transaction, onDelete }) {
  return (
    <div>
      <p>{transaction.title}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  )
}
```

### Destructuring props

You can destructure in the function signature (as above) or inside the function:

```jsx
function Card(props) {
  const { title, amount } = props
  ...
}
```

### Spread props

```jsx
// Pass all properties of an object as individual props
<BudgetCard {...budget} />
// equivalent to
<BudgetCard spent={budget.spent} remaining={budget.remaining} pct={budget.pct} monthly={budget.monthly} />
```

This project uses `<BudgetCard {...budget} />` and `<BudgetCard {...stats} />`.

### Children prop

```jsx
function Card({ children }) {
  return <div className="card">{children}</div>
}

// Usage
<Card>
  <h2>Title</h2>
  <p>Content</p>
</Card>
```

---

## 5. State — useState

State is data that lives inside a component and **can change over time**. When state changes, React re-renders the component.

```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)  // initial value = 0
  //    ↑ current  ↑ updater function

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
```

### Rules of state

**Never mutate state directly.** Always call the setter.

```jsx
// WRONG — does nothing visible
state.push('new item')
count = count + 1

// RIGHT — triggers re-render
setState([...state, 'new item'])
setCount(count + 1)
```

**State updates are asynchronous.** React batches updates — don't read state immediately after setting it.

**Functional update form:** When new state depends on old state, pass a function.

```jsx
// Safer version — avoids stale closure issues
setCount((prev) => prev + 1)
```

### State with objects and arrays

Always return a new object/array, never mutate in place:

```jsx
// Object state
const [user, setUser] = useState({ name: 'Alice', age: 25 })
setUser({ ...user, age: 26 })  // spread old, override age

// Array state
const [items, setItems] = useState(['a', 'b'])
setItems([...items, 'c'])       // add
setItems(items.filter(i => i !== 'b'))  // remove
setItems(items.map(i => i === 'a' ? 'A' : i))  // update
```

### Examples from this project

```jsx
// Transactions page
const [searchRaw, setSearch] = useState('')
const [filters, setFilters] = useState({ category: '', type: '', dateFrom: '', dateTo: '' })
const [sortBy, setSortBy] = useState('date')
const [sortDir, setSortDir] = useState('desc')

// Budget page
const [input, setInput] = useState(budget.monthlyBudget)
```

---

## 6. Side Effects — useEffect

A **side effect** is anything that reaches outside the component: fetching data, setting up subscriptions, writing to localStorage, updating the document title, setting timers.

`useEffect` runs *after* the component renders.

```jsx
useEffect(() => {
  // side effect code here
  return () => {
    // cleanup (optional) — runs before next effect or on unmount
  }
}, [dependencies])
```

### Dependency array

Controls **when** the effect runs:

```jsx
useEffect(() => { ... })              // runs after EVERY render
useEffect(() => { ... }, [])          // runs ONCE after first render (mount)
useEffect(() => { ... }, [count])     // runs when `count` changes
useEffect(() => { ... }, [a, b])      // runs when `a` OR `b` changes
```

### Examples from this project

**FinanceContext — sync to localStorage:**

```jsx
// Runs every time transactions changes → saves to localStorage
useEffect(() => {
  localStorage.setItem('finance_transactions', JSON.stringify(transactions))
}, [transactions])

// Runs every time budget changes → saves to localStorage
useEffect(() => {
  localStorage.setItem('finance_budget', JSON.stringify(budget))
}, [budget])
```

**useCurrency — fetch exchange rates on mount:**

```jsx
useEffect(() => {
  fetch('https://api.exchangerate-api.com/...')
    .then(res => res.json())
    .then(data => setRates(data.rates))
    .catch(err => setError(err.message))
}, [])  // [] = only once, when component mounts
```

**AddTransaction — populate edit form:**

```jsx
useEffect(() => {
  if (editing) reset({ ...editing, amount: editing.amount })
}, [editing, reset])
// Runs when `editing` changes — fills the form with existing data
```

### Cleanup example

```jsx
useEffect(() => {
  const timer = setInterval(() => console.log('tick'), 1000)
  return () => clearInterval(timer)  // cleanup prevents memory leak
}, [])
```

---

## 7. Derived Data — useMemo

`useMemo` **memoizes** (caches) the result of an expensive calculation. It only recomputes when its dependencies change.

```jsx
const result = useMemo(() => {
  return expensiveCalculation(a, b)
}, [a, b])
```

Without `useMemo`, the calculation runs on every render. With it, it only runs when `a` or `b` changes.

### When to use it

- Filtering/sorting large lists
- Computing aggregate statistics from large datasets
- Deriving chart data from transactions

### Examples from this project

**Dashboard — monthly statistics:**

```jsx
const stats = useMemo(() => {
  const now = format(new Date(), 'yyyy-MM')
  const monthly = transactions.filter((t) => t.date.startsWith(now))
  const totalIncome  = monthly.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
  const totalExpense = monthly.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
  // ...
  return { totalIncome, totalExpense, net, topCat }
}, [transactions])
// Only recomputes when `transactions` array changes
```

**Budget — category breakdown:**

```jsx
const categoryStats = useMemo(() => {
  // filter this month's expenses, group by category, sort
  return CATEGORIES.map((cat) => ({ cat, spent: ... }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent)
}, [transactions])
```

**useTransactions hook — filtered + sorted list:**

```jsx
const filtered = useMemo(() => {
  return transactions
    .filter(t => matchesSearch(t, search))
    .filter(t => matchesFilters(t, filters))
    .sort(sortFunction)
}, [transactions, search, filters, sortBy, sortDir])
```

---

## 8. Refs — useRef

`useRef` gives you a mutable object that **persists across renders** but **does not trigger a re-render** when changed.

Two main uses:

**1. Access a DOM element:**

```jsx
const inputRef = useRef(null)

useEffect(() => {
  inputRef.current.focus()  // focus the input on mount
}, [])

return <input ref={inputRef} />
```

**2. Store a value that doesn't trigger re-renders:**

```jsx
const prevCount = useRef(0)
// prevCount.current = 5 — doesn't cause re-render
```

This project doesn't use `useRef` directly, but React Router's `useNavigate` and form libraries use it internally.

---

## 9. Custom Hooks

A custom hook is a **function that starts with `use`** and calls other hooks inside it. It lets you extract and reuse stateful logic between components.

```jsx
// Custom hook
function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight })

  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

// Using it in a component
function MyComponent() {
  const { width, height } = useWindowSize()
  return <p>{width}x{height}</p>
}
```

### Custom hooks in this project

**`useDebounce`** — delays updating a value until the user stops typing:

```jsx
// src/hooks/useDebounce.js
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)  // cancel if value changes again before delay
  }, [value, delay])

  return debouncedValue
}

// Usage in Transactions.jsx
const search = useDebounce(searchRaw, 300)
// searchRaw updates instantly as user types
// search only updates 300ms after user stops typing
// This prevents filtering on every keystroke
```

**`useBudget`** — computes budget stats from context:

```jsx
// src/hooks/useBudget.js
function useBudget() {
  const { transactions, budget } = useFinance()
  // derives: spent, remaining, pct, monthly
  return { spent, remaining, pct, monthly }
}
```

**`useTransactions`** — filters, searches, and sorts transactions:

```jsx
// src/hooks/useTransactions.js
function useTransactions({ search, category, type, dateFrom, dateTo, sortBy, sortDir }) {
  const { transactions } = useFinance()
  return useMemo(() => {
    // apply all filters and sorting
    return filteredAndSorted
  }, [transactions, search, category, ...])
}
```

**`useCurrency`** — fetches live exchange rates:

```jsx
// src/hooks/useCurrency.js
function useCurrency() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('https://...')
      .then(res => setRates(res.data.conversion_rates))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return { rates, loading, error }
}
```

---

## 10. Context API

**Problem:** Passing data through many levels of components is tedious (called "prop drilling").

```
App → Layout → Page → Section → Card → DeepChild (needs user data)
```

You'd have to pass `user` through every level even if middle components don't need it.

**Context** lets you **broadcast** data to any component in the tree without passing props manually.

### How it works

```jsx
// 1. Create context
const ThemeContext = React.createContext(null)

// 2. Provide it (wrap your app or part of it)
function App() {
  const [theme, setTheme] = useState('dark')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Everything />
    </ThemeContext.Provider>
  )
}

// 3. Consume it anywhere in the tree
function DeepChild() {
  const { theme, setTheme } = useContext(ThemeContext)
  return <button onClick={() => setTheme('light')}>{theme}</button>
}
```

### FinanceContext in this project

`src/context/FinanceContext.jsx` is the single source of truth for all app data.

```jsx
// What it stores
const [transactions, setTransactions] = useState(() => {
  // Load from localStorage on first render
  const saved = localStorage.getItem('finance_transactions')
  return saved ? JSON.parse(saved) : []
})

const [budget, setBudget] = useState(() => {
  const saved = localStorage.getItem('finance_budget')
  return saved ? JSON.parse(saved) : { monthlyBudget: 50000 }
})

// What it exposes through context value
const value = {
  transactions,
  budget,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setBudget,
}
```

**addTransaction:**

```jsx
const addTransaction = (data) => {
  const newTransaction = { ...data, id: uuidv4(), amount: Number(data.amount) }
  setTransactions((prev) => [newTransaction, ...prev])
  // useEffect will save to localStorage automatically
}
```

**Custom hook for consuming it:**

```jsx
export const useFinance = () => useContext(FinanceContext)

// Usage in any component
const { transactions, addTransaction, deleteTransaction } = useFinance()
```

### Why localStorage + Context?

This app has **no backend**. Data persists by saving to `localStorage` (browser storage). On page reload, the context initialises from localStorage. Context makes this data available everywhere without prop drilling.

---

## 11. React Router DOM

React Router turns a single-page app (SPA) into a multi-page experience. The page never fully reloads — React swaps components instead.

### Setup (src/App.jsx)

```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="transactions/new" element={<AddTransaction />} />
          <Route path="budget" element={<Budget />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
```

### Key components

**`<BrowserRouter>`** — wraps the app, enables URL-based routing using the HTML5 History API.

**`<Routes>`** — container for all routes; matches the current URL to a route.

**`<Route path="..." element={...}>`** — maps a URL path to a component.

**Nested routes:** `Layout` is the parent route (`/`). All other routes are children. The Layout renders the sidebar + `<Outlet />` where child routes appear.

**`<Outlet />`** — placeholder in the parent where the matched child route renders.

```jsx
// Layout.jsx
function Layout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">...</aside>
      <main className="main-content">
        <Outlet />  {/* Dashboard / Transactions / etc. renders here */}
      </main>
    </div>
  )
}
```

**`<Navigate>`** — redirects to another route. `<Route index element={<Navigate to="/dashboard" replace />} />` means: if the user visits `/`, redirect to `/dashboard`.

### Navigation components

**`<Link to="/dashboard">`** — renders an `<a>` tag that navigates without page reload.

**`<NavLink to="/dashboard">`** — like `<Link>` but knows if the current URL matches its `to`. Used in the sidebar to apply the `active` CSS class.

```jsx
<NavLink
  to={l.to}
  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
>
```

### Navigation hooks

**`useNavigate()`** — navigate programmatically (after form submit, after delete, etc.):

```jsx
const navigate = useNavigate()
navigate('/transactions')          // go to transactions
navigate(-1)                       // go back one step
navigate('/path', { replace: true }) // replace history entry
```

**`useSearchParams()`** — read/write URL query parameters (`?edit=uuid`):

```jsx
const [params] = useSearchParams()
const editId = params.get('edit')  // reads ?edit=abc123
```

The edit flow uses this: clicking Edit on a transaction navigates to `/transactions/new?edit=<id>`. `AddTransaction` reads the `edit` param, finds the transaction, and pre-fills the form.

### The 5 routes in this project

| Path | Component | Purpose |
|------|-----------|---------|
| `/dashboard` | Dashboard | Overview: KPIs, budget, recent transactions, charts |
| `/transactions` | Transactions | Search, filter, sort, manage all transactions |
| `/transactions/new` | AddTransaction | Add new or edit existing transaction |
| `/budget` | Budget | Set monthly budget, view category breakdown |
| `/analytics` | Analytics | Deep charts: trend, pie, bar + currency rates |

---

## 12. Forms — react-hook-form + Yup

### Why not just useState for forms?

With plain `useState`, every input needs its own state variable, change handler, and validation logic. For a form with 7 fields, that's 7 states + validation code = lots of boilerplate.

`react-hook-form` handles this elegantly using **refs** (not state) for input values, which means fewer re-renders and less code.

### Basic pattern

```jsx
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'At least 6 chars').required('Required'),
})

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = (data) => {
    console.log(data)  // { email: '...', password: '...' }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <p>{errors.email.message}</p>}

      <input type="password" {...register('password')} />
      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">Login</button>
    </form>
  )
}
```

### What each function does

**`register('fieldName')`** — returns props to spread onto an input: `name`, `onChange`, `onBlur`, `ref`. Registers the field with the form.

**`handleSubmit(onSubmit)`** — wraps your submit handler. Runs validation first; calls `onSubmit(data)` only if valid.

**`formState.errors`** — object containing validation errors. `errors.title.message` is the human-readable error string.

**`watch('fieldName')`** — reactively reads a field's current value. Used in this project to track the `type` field so the toggle buttons show the correct active state.

```jsx
const type = watch('type')
// type updates every time the user changes the transaction type
<button className={type === 'expense' ? 'active expense' : ''}>Expense</button>
```

**`setValue('fieldName', value)`** — programmatically set a field value. Used when clicking the type toggle buttons.

**`reset(values)`** — reset form to given values. Used to pre-fill the form when editing.

### Yup validation schema

```jsx
const schema = yup.object({
  title:    yup.string().required('Title is required').min(2),
  amount:   yup.number()
              .typeError('Enter a valid amount')
              .positive('Must be positive')
              .required('Amount is required'),
  category: yup.string().required('Category is required'),
  date:     yup.string().required('Date is required'),
  type:     yup.string().oneOf(['income', 'expense']).required(),
  notes:    yup.string().default(''),
  recurring: yup.boolean().default(false),
})
```

Yup validates the whole form object when submitted. `yupResolver(schema)` connects Yup to react-hook-form.

### The edit flow

1. User clicks Edit on a transaction → `navigate('/transactions/new?edit=<id>')`
2. `AddTransaction` reads `const editId = params.get('edit')`
3. Finds the transaction: `const editing = transactions.find(t => t.id === editId)`
4. `useEffect` runs when `editing` is found → `reset({ ...editing })` fills the form
5. On submit, calls `updateTransaction(editId, data)` instead of `addTransaction(data)`

---

## 13. Animation — framer-motion

framer-motion is an animation library for React. It works by wrapping standard HTML elements with `motion.*` equivalents.

### Basic animation

```jsx
import { motion } from 'framer-motion'

// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

// Slide up + fade in
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25 }}
>
```

### Variants — coordinated animations

Variants let you define named animation states and orchestrate parent→child animations.

```jsx
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 }  // children animate 70ms apart
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

// Parent uses variants — propagates to children automatically
<motion.div variants={container} initial="hidden" animate="show">
  <motion.div variants={item}>First — animates at 0ms</motion.div>
  <motion.div variants={item}>Second — animates at 70ms</motion.div>
  <motion.div variants={item}>Third — animates at 140ms</motion.div>
</motion.div>
```

Dashboard uses this pattern for its staggered card entrance.

### AnimatePresence — exit animations

React normally removes elements from the DOM immediately. `AnimatePresence` lets you animate elements *out*.

```jsx
import { AnimatePresence, motion } from 'framer-motion'

<AnimatePresence>
  {transactions.map((t) => (
    <motion.div
      key={t.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}   // plays when item is removed
      layout                          // animates position changes
    >
      {t.title}
    </motion.div>
  ))}
</AnimatePresence>
```

Used in the Transactions list so deleting a transaction animates out smoothly.

### `layout` prop

The `layout` prop makes a motion element smoothly animate its position when other elements are added or removed around it. When you delete a transaction, the remaining cards slide up smoothly.

---

## 14. Charts — Recharts

Recharts is a charting library built on top of SVG and React. Every chart is composed of React components.

### Core structure

```jsx
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts'

const data = [
  { month: 'Jan', income: 50000, expense: 30000 },
  { month: 'Feb', income: 45000, expense: 35000 },
]

<ResponsiveContainer width="100%" height={300}>
  <BarChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Bar dataKey="income" fill="#22c55e" />
    <Bar dataKey="expense" fill="#f43f5e" />
  </BarChart>
</ResponsiveContainer>
```

### Key components

**`<ResponsiveContainer>`** — makes the chart fill its container width. Always wrap charts in this.

**`<CartesianGrid>`** — the grid lines behind the chart.

**`<XAxis dataKey="month">`** — the horizontal axis. `dataKey` tells it which field from the data objects to use as labels.

**`<YAxis>`** — the vertical axis.

**`<Tooltip>`** — popup that appears on hover. `contentStyle` controls its appearance.

**`<Legend>`** — the color key below the chart.

**`<Bar dataKey="income" fill="#22c55e">`** — renders bars for the `income` field.

**`<Line dataKey="income" stroke="#22c55e">`** — renders a line for the `income` field.

**`<Pie dataKey="value" nameKey="name">`** — renders a pie chart. Data must have `name` and `value` fields.

**`<Cell>`** — used inside `<Pie>` to color each slice individually.

### The hover-to-white bug and fix

**Bug:** When hovering bar/area charts, the plot area turns white.

**Cause:** Recharts renders a transparent cursor overlay on hover. If not explicitly styled, it defaults to a white fill.

**Fix:** Pass explicit cursor styling to `<Tooltip>`:

```jsx
// For bar charts — cursor is a filled rectangle
<Tooltip cursor={{ fill: 'rgba(255,255,255,0.04)' }} ... />

// For line charts — cursor is a vertical line
<Tooltip cursor={{ stroke: 'rgba(255,255,255,0.10)', strokeWidth: 1 }} ... />

// For pie charts — no cursor overlay needed (activeShape handles hover)
// Also set stroke="none" on <Pie> and <Cell> to remove white sector outline
<Pie stroke="none">
  <Cell stroke="none" />
</Pie>
```

### Data format for each chart type

**Bar/Line chart:**

```jsx
// Input: array of objects with named numeric fields
[
  { month: 'Jan 25', income: 50000, expense: 30000 },
  { month: 'Feb 25', income: 45000, expense: 25000 },
]
```

**Pie chart:**

```jsx
// Input: array of { name, value } objects
[
  { name: 'Food', value: 15000 },
  { name: 'Transport', value: 8000 },
  { name: 'Shopping', value: 12000 },
]
```

### The chartTheme module (this project)

`src/utils/chartTheme.js` is a shared configuration object that all three charts import. This ensures visual consistency and makes fixing the hover bug in one place fix it everywhere.

```js
export const tooltipProps = {
  contentStyle: { background: '#181d2e', border: '1px solid #2d3354', ... },
  cursor: { fill: 'rgba(255,255,255,0.04)' },  // THE hover fix
}

// Each chart spreads this:
<Tooltip formatter={(v) => formatINR(v)} {...tooltipProps} />
```

---

## 15. Project Architecture

### File structure

```
src/
├── main.jsx                 — entry point, mounts <App /> into #root
├── App.jsx                  — BrowserRouter + Routes
├── index.css                — single global stylesheet, CSS custom properties
│
├── context/
│   └── FinanceContext.jsx   — global state: transactions + budget
│
├── hooks/
│   ├── useDebounce.js       — debounce a value (300ms for search)
│   ├── useBudget.js         — compute budget stats from context
│   ├── useTransactions.js   — filter + sort transactions
│   └── useCurrency.js       — fetch live exchange rates via axios
│
├── utils/
│   ├── currencyFormatter.js — formatINR(), CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS
│   └── chartTheme.js        — shared Recharts styling (cursor fix, tooltip, axis)
│
├── services/
│   └── api.js               — axios call to exchange rate API
│
├── components/
│   ├── Layout.jsx            — sidebar + <Outlet /> wrapper
│   ├── BudgetCard.jsx        — budget progress hero panel
│   ├── TransactionCard.jsx   — individual transaction row
│   ├── SearchBar.jsx         — search input
│   ├── Filters.jsx           — category/type/date filter selects
│   └── Charts/
│       ├── CategoryPieChart.jsx      — pie chart (spending by category)
│       ├── MonthlyTrendChart.jsx     — line chart (income vs expense over time)
│       └── IncomeExpenseBarChart.jsx — bar chart (monthly comparison)
│
└── pages/
    ├── Dashboard.jsx        — /dashboard
    ├── Transactions.jsx     — /transactions
    ├── AddTransaction.jsx   — /transactions/new
    ├── Budget.jsx           — /budget
    └── Analytics.jsx        — /analytics
```

### Layers

```
Entry Point (main.jsx)
    └── App.jsx (Router + Routes)
            └── FinanceProvider (Context — wraps everything)
                    └── Layout (sidebar + outlet)
                            ├── Dashboard
                            ├── Transactions
                            ├── AddTransaction
                            ├── Budget
                            └── Analytics
```

### Technology stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.2 | UI framework |
| React Router DOM | 7.13 | Client-side routing |
| react-hook-form | 7.72 | Form state + validation |
| @hookform/resolvers | 5.2 | Connects Yup to react-hook-form |
| yup | 1.7 | Validation schemas |
| Recharts | 3.8 | Charts (pie, line, bar) |
| framer-motion | 12.38 | Animations |
| react-icons | 5.6 | Icon set (MD icons) |
| react-toastify | 11 | Toast notifications |
| axios | 1.13 | HTTP client (exchange rate API) |
| date-fns | 4.1 | Date formatting |
| uuid | 13 | Generate unique IDs for transactions |
| Vite | 8 | Build tool / dev server |

---

## 16. Data Flow in This Project

### How a transaction gets added

1. User fills out the form on `/transactions/new`
2. On submit, react-hook-form validates against the Yup schema
3. If valid, `onSubmit(data)` is called
4. `addTransaction(data)` from context is called
5. Context: `setTransactions(prev => [newTransaction, ...prev])`
6. `useEffect` in context detects `transactions` changed → saves to `localStorage`
7. React re-renders any component that uses `useFinance()`: Dashboard stats update, Transactions list updates
8. `navigate('/transactions')` redirects to the list page
9. `toast.success('Transaction added!')` shows a notification

### How data flows from storage to screen

```
localStorage → FinanceContext (initial state) → useFinance() hook
                                              → Dashboard: useMemo computes stats
                                              → Transactions: useTransactions filters/sorts
                                              → Budget: useBudget computes spent/remaining
                                              → Analytics: useMemo computes totals
                                              → Charts: receive transactions prop, compute data internally
```

### Transaction object shape

```js
{
  id: 'uuid-string',        // unique ID (uuid v4)
  title: 'Netflix',         // string
  amount: 799,              // number (stored as number)
  category: 'Entertainment',// string from CATEGORIES list
  type: 'expense',          // 'income' | 'expense'
  date: '2026-03-27',       // string (yyyy-MM-dd format)
  notes: 'Monthly sub',     // string (optional)
  recurring: true,          // boolean
}
```

### Budget object shape

```js
{
  monthlyBudget: 50000  // number (INR)
}
```

### localStorage keys

- `finance_transactions` → JSON string of the transactions array
- `finance_budget` → JSON string of the budget object

On first load, if nothing is in localStorage, defaults are used (empty array, budget of 50000).

### Chart data derivation

Charts receive the raw `transactions` array as a prop and compute their own data internally using JavaScript array methods:

```jsx
// CategoryPieChart
const data = Object.entries(
  transactions
    .filter(t => t.type === 'expense')       // only expenses
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Number(t.amount)
      return acc
    }, {})                                    // { Food: 15000, Transport: 8000, ... }
).map(([name, value]) => ({ name, value }))  // [{ name: 'Food', value: 15000 }, ...]
```

---

## 17. Every File Explained

### src/main.jsx

The entry point. Imports `App` and renders it into the `<div id="root">` in `index.html`.

```jsx
ReactDOM.createRoot(document.getElementById('root')).render(<App />)
```

### src/App.jsx

Sets up the router and wraps everything in `FinanceProvider`. Defines all 5 routes.

### src/index.css

Single global stylesheet. Uses CSS custom properties (variables) defined in `:root` for the entire design system: colors, spacing, surfaces, typography.

Key variable groups:
- `--bg`, `--bg2`, `--bg3`, `--bg4` — background layers (darkest to lightest dark)
- `--border`, `--border2` — border colors
- `--accent`, `--accent2` — emerald green accent
- `--green`, `--red`, `--yellow`, `--blue` (+ `-dim` variants) — semantic colors
- `--text`, `--text2`, `--text3` — text hierarchy (brightest to dimmest)
- `--space-1` through `--space-12` — spacing scale (4px to 48px)
- `--surface-hero`, `--surface-card`, `--surface-control` — surface hierarchy

### src/context/FinanceContext.jsx

The heart of the app. Uses `createContext`, `useContext`, `useState`, `useEffect`.

Initialises state from localStorage (lazy initializer pattern: pass a function to `useState`).

Exposes: `transactions`, `budget`, `addTransaction`, `updateTransaction`, `deleteTransaction`, `setBudget`.

The custom hook `useFinance()` is exported for convenient consumption.

### src/utils/currencyFormatter.js

Utility functions and constants:
- `formatINR(amount)` — formats a number as Indian currency (e.g., ₹1,50,000)
- `CATEGORIES` — array of category strings (Food, Transport, Shopping, etc.)
- `CATEGORY_ICONS` — object mapping category → emoji (e.g., `{ Food: '🍔' }`)
- `CATEGORY_COLORS` — array of hex color strings for charts

### src/utils/chartTheme.js

Shared chart styling. Exports `tooltipProps`, `lineTooltipProps`, `pieTooltipProps`, `axisProps`, `gridProps`, `legendProps`, `chartHeight`.

This is the architectural solution to the hover-to-white bug — one place to fix, all charts benefit.

### src/hooks/useDebounce.js

Delays updating a value until N milliseconds after the last change. Prevents triggering search filtering on every single keystroke.

Uses `useState` + `useEffect` with a `setTimeout`/`clearTimeout` pattern.

### src/hooks/useBudget.js

Reads `transactions` and `budget` from `useFinance()`, computes `spent` (this month's expenses), `remaining`, `pct` (percentage used), `monthly` (the budget limit).

### src/hooks/useTransactions.js

Reads all transactions from context, applies search/filter/sort, returns the filtered list. Uses `useMemo` to avoid recomputing on every render.

### src/hooks/useCurrency.js

Fetches exchange rates from an external API using axios. Returns `{ rates, loading, error }`. Uses `useEffect` with `[]` to fetch once on mount.

### src/services/api.js

Axios call abstraction for the exchange rate API.

### src/components/Layout.jsx

The persistent shell around all pages. Renders:
- Sidebar with logo, navigation links, and "Add Transaction" CTA
- `<main>` containing `<Outlet />` (where page content appears)
- `<ToastContainer>` for notifications

### src/components/BudgetCard.jsx

Displays the budget hero panel: remaining balance (large number), progress bar, spent/used stats. Color-coded: green (safe), yellow (70%+), red (90%+).

### src/components/TransactionCard.jsx

Renders a single transaction row with: category icon, title, metadata (category badge, recurring badge, date), amount, edit/delete action buttons.

Uses `motion.div` for animated entry/exit in the list.

### src/components/SearchBar.jsx

Controlled input for search. Just renders an input with a search icon.

### src/components/Filters.jsx

Renders category, type, and date range filter select elements.

### src/components/Charts/CategoryPieChart.jsx

Derives pie data from transactions (expenses grouped by category). Renders with Recharts `PieChart`. Accepts `mode` prop ('supporting' or 'detailed').

### src/components/Charts/MonthlyTrendChart.jsx

Groups transactions by month (last 6 months), plots income and expense as two lines. `LineChart` with `mode` prop.

### src/components/Charts/IncomeExpenseBarChart.jsx

Same grouping as MonthlyTrendChart but renders as side-by-side bars. `BarChart` with `mode` prop.

### src/pages/Dashboard.jsx

Overview page. Section order (top to bottom): KPI grid → Budget hero → Recent transactions → Charts.

Uses `motion` variants for staggered card entrance. Computes `stats` with `useMemo`.

### src/pages/Transactions.jsx

Full transaction list with controls. State: search, filters, sortBy, sortDir. `useDebounce` for search. `useTransactions` for the filtered list. `AnimatePresence` on the list for exit animations.

### src/pages/AddTransaction.jsx

Doubles as Add and Edit form. `useSearchParams` reads `?edit=id`. `useForm` + `yupResolver` for validation. 7 fields: type, amount, title, category, date, notes, recurring.

### src/pages/Budget.jsx

Budget page: hero panel (BudgetCard), budget input form, category breakdown bars. All stats from `useBudget()`.

### src/pages/Analytics.jsx

Charts page: KPI summary, 2-column chart row (trend + pie), full-width bar chart, currency widget below.

---

## 18. Common Viva Questions & Answers

### React Fundamentals

**Q: What is React?**
A: React is a JavaScript library for building user interfaces. It uses a component-based architecture where UIs are composed of reusable pieces. React is declarative — you describe what the UI should look like, and React handles updating the DOM efficiently using a virtual DOM.

**Q: What is the Virtual DOM and why does it exist?**
A: The Virtual DOM is a lightweight JavaScript representation of the real DOM. When state changes, React re-renders into a new virtual DOM tree, diffs it against the previous one, and applies only the minimal necessary changes to the real DOM. Real DOM operations are slow; JavaScript comparisons are fast, so this makes React efficient.

**Q: What is JSX?**
A: JSX is a syntax extension that lets you write HTML-like markup inside JavaScript. It compiles to `React.createElement()` calls. You use `className` instead of `class`, camelCase for properties, and curly braces `{}` for any JavaScript expression.

**Q: What is the difference between state and props?**
A: Props are data passed *in* from a parent component — they are read-only. State is data managed *inside* a component — it can change over time, and changing it triggers a re-render. Parents own props; components own their own state.

**Q: What happens when you call setState/a state setter?**
A: React schedules a re-render of the component. It doesn't immediately mutate the state variable; state updates are asynchronous and batched. On the next render, the component function runs again with the new state value.

**Q: What is a side effect in React?**
A: Anything that reaches outside the component's render function — fetching data, writing to localStorage, setting up timers, subscriptions. Side effects go in `useEffect`.

**Q: Why does useEffect have a dependency array?**
A: The dependency array controls when the effect runs. With `[]`, it runs once after mount. With `[value]`, it runs whenever `value` changes. Without it, it runs after every render. This prevents infinite loops and unnecessary re-fetching.

**Q: What is the purpose of the key prop in lists?**
A: The `key` prop helps React identify which list items changed, were added, or were removed during reconciliation. Without keys, React may re-render incorrectly or show bugs when items reorder. Keys must be unique among siblings and stable (not random).

**Q: What is a custom hook?**
A: A function starting with `use` that calls other React hooks inside it. Custom hooks let you extract and reuse stateful logic between components. They are just JavaScript functions — no special API needed.

**Q: What is prop drilling and how does Context solve it?**
A: Prop drilling is passing data through many layers of components that don't need it, just to get it to a deep child. Context provides a way to broadcast data to any component in the tree without explicit prop passing. You create a context, wrap the tree with a Provider, and any descendant can consume it with `useContext`.

### Project-Specific

**Q: Where is the data stored in this project?**
A: In `localStorage` in the browser. There is no backend. The `FinanceContext` initialises state from localStorage on first render using a lazy initializer (passing a function to `useState`). `useEffect` hooks sync any changes back to localStorage automatically.

**Q: How does adding a transaction work end to end?**
A: User fills the form → react-hook-form validates with Yup → `onSubmit` calls `addTransaction(data)` from context → context adds a UUID, updates the transactions array with `setTransactions` → `useEffect` saves to localStorage → React re-renders all components that use `useFinance()`.

**Q: How does editing a transaction work?**
A: Clicking Edit navigates to `/transactions/new?edit=<uuid>`. `AddTransaction` reads the `edit` search param with `useSearchParams`, finds the transaction, and `useEffect` calls `reset({ ...editing })` to pre-fill the form. On submit, `updateTransaction(editId, data)` is called instead of `addTransaction`.

**Q: What is the chart hover bug and how was it fixed?**
A: Recharts renders a cursor overlay on hover. Without explicit styling, the bar chart cursor defaults to a white fill, making the chart area turn white. The fix is to pass `cursor={{ fill: 'rgba(255,255,255,0.04)' }}` to the `<Tooltip>` component. For line charts, `cursor={{ stroke: '...' }}` is used. For pie charts, `stroke="none"` on `<Pie>` and `<Cell>` prevents the default white sector outline. All fixes live in the shared `chartTheme.js` module.

**Q: What does useDebounce do and why is it needed?**
A: Without debouncing, the search filter runs on every keystroke. If the user types "groceries" (9 characters), that's 9 filter operations. `useDebounce` delays updating the search value until 300ms after the user stops typing, so filtering only happens once. It uses `setTimeout` + `clearTimeout` inside `useEffect`.

**Q: How does the sidebar stay visible across all pages?**
A: Through React Router's nested routes. `Layout` is the parent route at `/`. It renders the sidebar + `<Outlet />`. All other routes (dashboard, transactions, etc.) are children of `Layout`. When you navigate between routes, only the content inside `<Outlet />` changes; the sidebar stays mounted.

**Q: What is the difference between useMemo and useEffect?**
A: `useMemo` computes and returns a value synchronously during render — use it to cache expensive calculations. `useEffect` runs code *after* render as a side effect — use it for things like fetching data or writing to localStorage. `useMemo` is for derived data; `useEffect` is for side effects.

**Q: Why are the charts in a separate component instead of inline in the pages?**
A: Separation of concerns. Each chart encapsulates its own data derivation logic (filtering transactions, grouping by month, etc.). Pages just pass the raw `transactions` array. This makes charts reusable — the same `CategoryPieChart` appears on both Dashboard and Analytics with different `mode` props.

**Q: What is the purpose of framer-motion's AnimatePresence?**
A: When React removes an element from the DOM, it normally happens instantly. `AnimatePresence` intercepts the removal, plays the `exit` animation first, then removes the element. This is used in the transaction list so deleted transactions animate out rather than disappearing instantly.

**Q: What does ResponsiveContainer do in Recharts?**
A: Recharts SVG charts have a fixed width/height by default. `ResponsiveContainer` measures its parent element and makes the chart fill the available width. `width="100%"` and `height={260}` means "full width of parent, 260px tall."

**Q: What is useMemo used for in the Dashboard?**
A: Computing monthly statistics: filtering this month's transactions, summing income and expenses, finding the top spending category. Without `useMemo`, this computation would run on every render. With `useMemo` and `[transactions]` as dependency, it only recomputes when the transactions array changes.

**Q: What does the spread operator do in `<BudgetCard {...stats} />`?**
A: It expands all properties of the `stats` object as individual props. If `stats = { spent: 20000, remaining: 30000, pct: 40, monthly: 50000 }`, it's equivalent to `<BudgetCard spent={20000} remaining={30000} pct={40} monthly={50000} />`.

**Q: How is routing set up — why use React Router instead of multiple HTML pages?**
A: This is a Single Page Application (SPA). There's one HTML file; React Router simulates multiple pages by rendering different components based on the URL, without ever reloading the page. This is faster (no full page reload), allows shared state across "pages", and enables smooth transitions.

**Q: What is the `<Navigate>` component used for?**
A: It's a declarative redirect. `<Route index element={<Navigate to="/dashboard" replace />} />` means: if the user visits exactly `/`, redirect them to `/dashboard`. The `replace` prop replaces the history entry (so pressing Back doesn't loop back to `/`).

**Q: What is the role of uuid in this project?**
A: Every transaction needs a unique ID to identify it for edit/delete operations. `uuid.v4()` generates a random universally unique identifier (e.g., `'9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'`). This guarantees no two transactions share an ID even if they have the same title, amount, and date.

### CSS / Design Questions

**Q: What are CSS custom properties and why use them?**
A: CSS custom properties (variables) are defined with `--name: value` in `:root` and used with `var(--name)`. They make the design consistent — changing `--accent` in one place updates it everywhere. In this project they define the complete design system: colors, spacing, surface hierarchy.

**Q: What is the surface hierarchy system?**
A: Three levels of background darkness distinguish different UI surfaces: `--surface-hero` (elevated panels like the budget hero and KPI cards), `--surface-card` (standard content cards), and `--surface-control` (recessed utility areas like the search toolbar and form inputs). This prevents every rectangle looking identical.

**Q: Why is there only one CSS file?**
A: This project uses a single global stylesheet (`src/index.css`) which is conventional for smaller React projects. Larger projects might use CSS Modules (scoped per component) or styled-components, but a single file is simpler and works well when class names are carefully prefixed (`.tc-*` for transaction card, `.kpi-*` for KPI cards).

---

## Quick Reference Cheat Sheet

### Hooks at a glance

| Hook | Purpose | When to use |
|------|---------|-------------|
| `useState(initial)` | Local mutable state | Any UI-state data |
| `useEffect(fn, [deps])` | Side effects | Fetch, localStorage, subscriptions |
| `useMemo(fn, [deps])` | Cache expensive computation | Filtering, aggregating, deriving |
| `useContext(Ctx)` | Read from Context | Shared global data |
| `useRef(initial)` | Mutable ref, no re-render | DOM access, stable references |
| `useNavigate()` | Programmatic navigation | After form submit, after delete |
| `useSearchParams()` | Read/write URL query params | Edit mode (`?edit=id`) |
| `useForm()` | Form state + validation | Any form |

### React rules to remember

1. Hooks can only be called at the **top level** of a function — never inside loops, conditions, or nested functions
2. Hooks can only be called from **React function components** or **custom hooks**
3. Never mutate state directly — always use the setter function
4. The `key` prop must be stable and unique when rendering lists
5. `useEffect` cleanup prevents memory leaks — return a function from the effect to clean up

### Data flow

```
User action → Event handler → State setter → Re-render → Updated UI
                              ↓
                         useEffect detects change
                              ↓
                         localStorage.setItem(...)
```

---

*Good luck with your viva!*
