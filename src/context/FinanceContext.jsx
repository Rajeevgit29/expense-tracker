import { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const FinanceContext = createContext(null)

const SAMPLE_TRANSACTIONS = [
  { id: uuidv4(), title: 'Salary', amount: 60000, category: 'Other', type: 'income', date: '2026-03-01', notes: 'Monthly salary', recurring: true },
  { id: uuidv4(), title: 'Netflix', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-02', notes: '', recurring: true },
  { id: uuidv4(), title: 'Groceries', amount: 2800, category: 'Food', type: 'expense', date: '2026-03-05', notes: 'Weekly grocery run', recurring: false },
  { id: uuidv4(), title: 'Rent', amount: 15000, category: 'Rent', type: 'expense', date: '2026-03-01', notes: '', recurring: true },
  { id: uuidv4(), title: 'Freelance Project', amount: 12000, category: 'Other', type: 'income', date: '2026-03-10', notes: 'Logo design', recurring: false },
  { id: uuidv4(), title: 'Gym', amount: 1500, category: 'Health', type: 'expense', date: '2026-03-03', notes: '', recurring: true },
  { id: uuidv4(), title: 'Swiggy', amount: 450, category: 'Food', type: 'expense', date: '2026-03-08', notes: '', recurring: false },
  { id: uuidv4(), title: 'Metro Pass', amount: 900, category: 'Travel', type: 'expense', date: '2026-03-04', notes: '', recurring: true },
  { id: uuidv4(), title: 'Electricity Bill', amount: 1200, category: 'Utilities', type: 'expense', date: '2026-03-06', notes: '', recurring: true },
  { id: uuidv4(), title: 'Movie Tickets', amount: 600, category: 'Entertainment', type: 'expense', date: '2026-03-15', notes: '', recurring: false },
]

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('finance_transactions')
      return saved ? JSON.parse(saved) : SAMPLE_TRANSACTIONS
    } catch {
      return SAMPLE_TRANSACTIONS
    }
  })

  const [budget, setBudgetState] = useState(() => {
    try {
      const saved = localStorage.getItem('finance_budget')
      return saved ? JSON.parse(saved) : { monthlyBudget: 50000 }
    } catch {
      return { monthlyBudget: 50000 }
    }
  })

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('finance_budget', JSON.stringify(budget))
  }, [budget])

  const addTransaction = (data) => {
    setTransactions((prev) => [{ id: uuidv4(), ...data }, ...prev])
  }

  const updateTransaction = (id, data) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)))
  }

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  const setBudget = (val) => setBudgetState({ monthlyBudget: Number(val) })

  return (
    <FinanceContext.Provider value={{ transactions, addTransaction, updateTransaction, deleteTransaction, budget, setBudget }}>
      {children}
    </FinanceContext.Provider>
  )
}

export const useFinance = () => {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider')
  return ctx
}
