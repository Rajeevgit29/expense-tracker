export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Other'
]

export const CATEGORY_ICONS = {
  Food: '🍔', Travel: '✈️', Rent: '🏠', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Utilities: '💡', Subscriptions: '📱', Other: '💰'
}

export const CATEGORY_COLORS = [
  '#6366f1', '#22c55e', '#f59e0b', '#ef4444',
  '#06b6d4', '#a855f7', '#f97316', '#ec4899', '#84cc16'
]
