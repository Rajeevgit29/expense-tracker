import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { useFinance } from '../context/FinanceContext'
import { CATEGORIES } from '../utils/currencyFormatter'
import { format } from 'date-fns'

const schema = yup.object({
  title: yup.string().required('Title is required').min(2),
  amount: yup.number().typeError('Enter a valid amount').positive('Must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.string().required('Date is required'),
  type: yup.string().oneOf(['income', 'expense']).required(),
  notes: yup.string().default(''),
  recurring: yup.boolean().default(false),
})

export default function AddTransaction() {
  const { addTransaction, updateTransaction, transactions } = useFinance()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const editId = params.get('edit')
  const editing = editId ? transactions.find((t) => t.id === editId) : null

  const { register, handleSubmit, watch, setValue, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { type: 'expense', date: format(new Date(), 'yyyy-MM-dd'), recurring: false, notes: '', category: '' },
  })

  useEffect(() => {
    if (editing) reset({ ...editing, amount: editing.amount })
  }, [editing, reset])

  const type = watch('type')

  const onSubmit = (data) => {
    if (editing) {
      updateTransaction(editId, data)
      toast.success('Transaction updated!')
    } else {
      addTransaction(data)
      toast.success('Transaction added!')
    }
    navigate('/transactions')
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="page-header">
        <h1>{editing ? 'Edit Transaction' : 'Add Transaction'}</h1>
        <p>{editing ? 'Update the details below' : 'Record a new income or expense'}</p>
      </div>

      <div className="form-page-inner">
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Type toggle — primary emphasis */}
          <div className="form-group">
            <label className="form-label">Transaction Type</label>
            <div className="type-toggle">
              <button type="button" className={`type-btn${type === 'expense' ? ' active expense' : ''}`} onClick={() => setValue('type', 'expense')}>
                Expense
              </button>
              <button type="button" className={`type-btn${type === 'income' ? ' active income' : ''}`} onClick={() => setValue('type', 'income')}>
                Income
              </button>
            </div>
          </div>

          {/* Amount — visually dominant */}
          <div className="form-group form-amount">
            <label className="form-label">Amount (₹)</label>
            <input type="number" className="form-control" placeholder="0" {...register('amount')} />
            {errors.amount && <p className="form-error">{errors.amount.message}</p>}
          </div>

          {/* Primary fields */}
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Title</label>
              <input className="form-control" placeholder="e.g. Netflix" {...register('title')} />
              {errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" {...register('category')}>
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              {errors.category && <p className="form-error">{errors.category.message}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Date</label>
            <input type="date" className="form-control" {...register('date')} />
            {errors.date && <p className="form-error">{errors.date.message}</p>}
          </div>

          <div className="form-section-divider" />

          {/* Secondary fields */}
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-control" rows={2} placeholder="Optional notes…" {...register('notes')} />
          </div>

          <div className="form-group">
            <div className="checkbox-row">
              <input type="checkbox" id="recurring" {...register('recurring')} />
              <label htmlFor="recurring" className="form-label" style={{ margin: 0 }}>Mark as recurring expense</label>
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editing ? 'Update Transaction' : 'Add Transaction'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => navigate('/transactions')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  )
}
