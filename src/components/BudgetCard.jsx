import { formatINR } from '../utils/currencyFormatter'

export default function BudgetCard({ spent, remaining, pct, monthly }) {
  const color = pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--yellow)' : 'var(--accent)'
  const safeRemaining = Math.max(0, remaining)
  const statusCls = pct >= 90 ? 'danger' : pct >= 70 ? 'warn' : 'safe'

  return (
    <div className="budget-hero">
      <div className="budget-hero-label">Monthly Budget</div>

      <div className={`budget-hero-value ${statusCls}`}>
        {formatINR(safeRemaining)}
      </div>
      <div className="budget-hero-sub">remaining of {formatINR(monthly)}</div>

      <div className="budget-bar-wrap">
        <div className="budget-bar" style={{ width: `${pct}%`, background: color }} />
      </div>

      <div className="budget-stats">
        <span style={{ color: 'var(--text2)', fontSize: '0.82rem' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", color: 'var(--red)' }}>{formatINR(spent)}</span>
          {' '}spent
        </span>
        <span style={{
          color: pct >= 90 ? 'var(--red)' : pct >= 70 ? 'var(--yellow)' : 'var(--text2)',
          fontFamily: "'DM Mono', monospace",
          fontSize: '0.82rem',
          fontWeight: 600,
        }}>
          {pct.toFixed(0)}% used
        </span>
      </div>
    </div>
  )
}
