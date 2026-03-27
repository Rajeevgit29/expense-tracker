import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TransactionCard from '../components/TransactionCard'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import useTransactions from '../hooks/useTransactions'
import useDebounce from '../hooks/useDebounce'

const EMPTY_FILTERS = { category: '', type: '', dateFrom: '', dateTo: '' }

export default function Transactions() {
  const [searchRaw, setSearch] = useState('')
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [sortBy, setSortBy] = useState('date')
  const [sortDir, setSortDir] = useState('desc')

  const search = useDebounce(searchRaw, 300)
  const transactions = useTransactions({ search, ...filters, sortBy, sortDir })
  const hasActiveFilters = searchRaw || Object.values(filters).some(Boolean)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
      <div className="page-header-row">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Transactions</h1>
          <p>{transactions.length} transaction{transactions.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="toolbar-row">
          <SearchBar value={searchRaw} onChange={setSearch} />
          <Filters filters={filters} onChange={setFilters} />
          {hasActiveFilters && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setFilters(EMPTY_FILTERS) }}>
              Clear
            </button>
          )}
        </div>
        <div className="toolbar-divider" />
        <div className="toolbar-row">
          <div className="sort-controls">
            <label>Sort</label>
            <select className="form-control" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
            </select>
            <select className="form-control" value={sortDir} onChange={(e) => setSortDir(e.target.value)}>
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>No transactions match your filters.</p>
        </div>
      ) : (
        <div className="transaction-list">
          <AnimatePresence>
            {transactions.map((t) => <TransactionCard key={t.id} transaction={t} />)}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
