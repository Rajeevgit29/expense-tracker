import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'

export default function useTransactions({ search = '', category = '', type = '', dateFrom = '', dateTo = '', sortBy = 'date', sortDir = 'desc' } = {}) {
  const { transactions } = useFinance()

  const filtered = useMemo(() => {
    let list = [...transactions]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter((t) => t.title.toLowerCase().includes(q) || t.notes.toLowerCase().includes(q))
    }
    if (category) list = list.filter((t) => t.category === category)
    if (type) list = list.filter((t) => t.type === type)
    if (dateFrom) list = list.filter((t) => t.date >= dateFrom)
    if (dateTo) list = list.filter((t) => t.date <= dateTo)

    list.sort((a, b) => {
      let valA = a[sortBy], valB = b[sortBy]
      if (sortBy === 'amount') { valA = Number(valA); valB = Number(valB) }
      if (valA < valB) return sortDir === 'asc' ? -1 : 1
      if (valA > valB) return sortDir === 'asc' ? 1 : -1
      return 0
    })

    return list
  }, [transactions, search, category, type, dateFrom, dateTo, sortBy, sortDir])

  return filtered
}
