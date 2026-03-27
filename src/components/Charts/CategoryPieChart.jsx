import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CATEGORY_COLORS, formatINR } from '../../utils/currencyFormatter'
import { CHART_PALETTE, pieTooltipProps, legendProps, chartHeight } from '../../utils/chartTheme'

export default function CategoryPieChart({ transactions, mode = 'supporting' }) {
  const data = Object.entries(
    transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount)
        return acc
      }, {})
  ).map(([name, value]) => ({ name, value }))

  if (!data.length) return (
    <p style={{ color: 'var(--text3)', textAlign: 'center', padding: '20px 0', fontSize: '0.85rem' }}>
      No expense data yet
    </p>
  )

  const colors = CATEGORY_COLORS?.length ? CATEGORY_COLORS : CHART_PALETTE
  const height = chartHeight[mode]

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={mode === 'detailed' ? 110 : 85}
          paddingAngle={3}
          stroke="none"
        >
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={colors[i % colors.length]}
              stroke="none"
            />
          ))}
        </Pie>
        <Tooltip
          formatter={(v) => formatINR(v)}
          {...pieTooltipProps}
        />
        <Legend {...legendProps} />
      </PieChart>
    </ResponsiveContainer>
  )
}
