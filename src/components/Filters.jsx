import { CATEGORIES } from '../utils/currencyFormatter'

export default function Filters({ filters, onChange }) {
  const set = (key, val) => onChange({ ...filters, [key]: val })

  return (
    <div className="filter-row">
      <select className="form-control" style={{ width: 'auto' }} value={filters.category} onChange={(e) => set('category', e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select className="form-control" style={{ width: 'auto' }} value={filters.type} onChange={(e) => set('type', e.target.value)}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input type="date" className="form-control" style={{ width: 'auto' }} value={filters.dateFrom} onChange={(e) => set('dateFrom', e.target.value)} />
      <input type="date" className="form-control" style={{ width: 'auto' }} value={filters.dateTo} onChange={(e) => set('dateTo', e.target.value)} />
    </div>
  )
}
