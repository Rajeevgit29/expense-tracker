// Shared chart theming layer — eliminates the hover-to-white bug and
// standardizes tooltip, cursor, axis, grid, and legend styles across all charts.

export const CHART_PALETTE = [
  '#10b981', // emerald
  '#3b82f6', // blue
  '#f59e0b', // amber
  '#f43f5e', // rose
  '#8b5cf6', // violet
  '#06b6d4', // cyan
  '#ec4899', // pink
  '#84cc16', // lime
]

const contentStyle = {
  background: '#181d2e',
  border: '1px solid #2d3354',
  borderRadius: 8,
  color: '#e8edf5',
  fontSize: '0.8rem',
  padding: '8px 12px',
  boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
}

const itemStyle = { color: '#e8edf5', padding: '2px 0' }
const labelStyle = { color: '#8892a4', fontWeight: 600, marginBottom: 2 }

// Bar/area charts — cursor is a filled rect; must be explicit or Recharts defaults to white
export const tooltipProps = {
  contentStyle,
  itemStyle,
  labelStyle,
  cursor: { fill: 'rgba(255,255,255,0.04)' },
}

// Line charts — cursor is a vertical line, not a fill
export const lineTooltipProps = {
  contentStyle,
  itemStyle,
  labelStyle,
  cursor: { stroke: 'rgba(255,255,255,0.10)', strokeWidth: 1 },
}

// Pie charts — no cursor overlay needed
export const pieTooltipProps = {
  contentStyle,
  itemStyle,
  labelStyle,
}

export const axisProps = {
  tick: { fill: '#8892a4', fontSize: 12 },
  axisLine: { stroke: '#232840' },
  tickLine: false,
}

export const gridProps = {
  strokeDasharray: '3 3',
  stroke: '#1e2438',
  vertical: false,
}

export const legendProps = {
  wrapperStyle: {
    fontSize: '0.78rem',
    color: '#8892a4',
    paddingTop: 8,
  },
}

// supporting = dashboard (quieter, smaller)
// detailed   = analytics (primary, roomier)
export const chartHeight = {
  supporting: 220,
  detailed: 300,
}
