import { useNavigate } from 'react-router-dom'
import { MdEdit, MdDelete } from 'react-icons/md'
import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import { formatINR, CATEGORY_ICONS } from '../utils/currencyFormatter'
import { format } from 'date-fns'
import { toast } from 'react-toastify'

export default function TransactionCard({ transaction }) {
  const { deleteTransaction } = useFinance()
  const navigate = useNavigate()
  const { id, title, amount, category, type, date, recurring } = transaction

  const handleDelete = () => {
    deleteTransaction(id)
    toast.success('Transaction deleted')
  }

  return (
    <motion.div
      className={`transaction-card${recurring ? ' recurring' : ''}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      layout
    >
      <div className={`tc-icon ${type}`}>
        {CATEGORY_ICONS[category] || '💰'}
      </div>
      <div className="tc-info">
        <div className="tc-title">{title}</div>
        <div className="tc-meta">
          <span className="tc-badge">{category}</span>
          {recurring && <span className="tc-badge recurring">Recurring</span>}
          <span>{format(new Date(date + 'T00:00:00'), 'dd MMM yyyy')}</span>
        </div>
      </div>
      <div className={`tc-amount ${type}`}>
        {type === 'income' ? '+' : '-'}{formatINR(amount)}
      </div>
      <div className="tc-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/transactions/new?edit=${id}`)}>
          <MdEdit />
        </button>
        <button className="btn btn-danger btn-sm" onClick={handleDelete}>
          <MdDelete />
        </button>
      </div>
    </motion.div>
  )
}
