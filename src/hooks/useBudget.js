import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'
import { format } from 'date-fns'

export default function useBudget() {
  const { transactions, budget } = useFinance()

  const stats = useMemo(() => {
    const now = new Date()
    const currentMonth = format(now, 'yyyy-MM')

    const monthlyExpenses = transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + Number(t.amount), 0)

    const remaining = budget.monthlyBudget - monthlyExpenses
    const pct = budget.monthlyBudget > 0 ? Math.min((monthlyExpenses / budget.monthlyBudget) * 100, 100) : 0

    return { spent: monthlyExpenses, remaining, pct, monthly: budget.monthlyBudget }
  }, [transactions, budget])

  return stats
}
