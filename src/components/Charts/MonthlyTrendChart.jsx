import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { format, parseISO } from 'date-fns'
import { formatINR } from '../../utils/currencyFormatter'
import { lineTooltipProps, axisProps, gridProps, legendProps, chartHeight } from '../../utils/chartTheme'

export default function MonthlyTrendChart({ transactions, mode = 'detailed' }) {
  const monthly = transactions.reduce((acc, t) => {
    const month = format(parseISO(t.date), 'MMM yy')
    if (!acc[month]) acc[month] = { month, income: 0, expense: 0 }
    acc[month][t.type] += Number(t.amount)
    return acc
  }, {})

  const data = Object.values(monthly).slice(-6)

  if (!data.length) return (
    <p style={{ color: 'var(--text3)', textAlign: 'center', padding: '20px 0', fontSize: '0.85rem' }}>
      No data to display
    </p>
  )

  const height = chartHeight[mode]

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 5, right: 16, left: 0, bottom: 5 }}>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey="month" {...axisProps} />
        <YAxis tickFormatter={(v) => `₹${v / 1000}k`} {...axisProps} width={52} />
        <Tooltip formatter={(v) => formatINR(v)} {...lineTooltipProps} />
        <Legend {...legendProps} />
        <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
        <Line type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
