import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { useFinance } from '../context/FinanceContext'
import useBudget from '../hooks/useBudget'
import BudgetCard from '../components/BudgetCard'
import { formatINR, CATEGORIES, CATEGORY_ICONS } from '../utils/currencyFormatter'
import { format } from 'date-fns'

export default function Budget() {
  const { setBudget, budget, transactions } = useFinance()
  const stats = useBudget()
  const [input, setInput] = useState(budget.monthlyBudget)

  const categoryStats = useMemo(() => {
    const now = format(new Date(), 'yyyy-MM')
    const monthly = transactions.filter((t) => t.type === 'expense' && t.date.startsWith(now))
    return CATEGORIES.map((cat) => ({
      cat,
      spent: monthly.filter((t) => t.category === cat).reduce((s, t) => s + Number(t.amount), 0),
    })).filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent)
  }, [transactions])

  const handleSave = () => {
    if (input <= 0) { toast.error('Budget must be positive'); return }
    setBudget(input)
    toast.success('Budget saved!')
  }

  const color = stats.pct >= 90 ? 'var(--red)' : stats.pct >= 70 ? 'var(--yellow)' : 'var(--accent)'

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
      <div className="page-header">
        <h1>Budget</h1>
        <p>Monthly spending limit and category breakdown</p>
      </div>

      {/* Monthly budget story — the hero */}
      <BudgetCard {...stats} />

      {/* Budget input — set the limit */}
      <div className="card" style={{ marginBottom: 'var(--section-gap)' }}>
        <div style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text2)', marginBottom: 14 }}>
          Set Monthly Limit
        </div>
        <div className="budget-input-row">
          <div className="form-group">
            <label className="form-label">Monthly Budget (₹)</label>
            <input
              type="number"
              className="form-control"
              value={input}
              onChange={(e) => setInput(Number(e.target.value))}
              min="1"
            />
          </div>
          <button className="btn btn-primary" onClick={handleSave} style={{ flexShrink: 0 }}>
            Save Budget
          </button>
        </div>
      </div>

      {/* Category breakdown — subordinate */}
      {categoryStats.length > 0 && (
        <div className="card">
          <div style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text2)', marginBottom: 18 }}>
            Spending by Category — {format(new Date(), 'MMMM')}
          </div>
          {categoryStats.map(({ cat, spent }) => {
            const pct = stats.monthly > 0 ? Math.min((spent / stats.monthly) * 100, 100) : 0
            const barColor = pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--yellow)' : 'var(--accent)'
            return (
              <div key={cat} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '0.875rem', marginBottom: 6 }}>
                  <span style={{ fontWeight: 500 }}>{CATEGORY_ICONS[cat]} {cat}</span>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.82rem', color: 'var(--text2)', letterSpacing: '-0.02em' }}>
                    {formatINR(spent)}
                    <span style={{ color: 'var(--text3)', marginLeft: 6, fontSize: '0.75rem' }}>{pct.toFixed(0)}%</span>
                  </span>
                </div>
                <div className="budget-bar-wrap" style={{ height: 5, margin: 0 }}>
                  <div className="budget-bar" style={{ width: `${pct}%`, background: barColor }} />
                </div>
              </div>
            )
          })}
        </div>
      )}

      {categoryStats.length === 0 && (
        <div className="card">
          <div className="empty-state" style={{ padding: '32px 20px' }}>
            <div className="empty-state-icon">📊</div>
            <p>No expenses recorded this month yet.</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}
