export const getUserKey = () => sessionStorage.getItem('xpns_user_key')

export type Category = {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export type Expense = {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  note: string;
  createdAt: string;
}

export const getExpenses = (): Expense[] => {
  const key = getUserKey()
  if (!key) return []
  return JSON.parse(localStorage.getItem(`xpns_data_${key}`) || '[]')
}

export const saveExpenses = (expenses: Expense[]) => {
  const key = getUserKey()
  if (key) {
    localStorage.setItem(`xpns_data_${key}`, JSON.stringify(expenses))
  }
}

export const addExpense = (expense: Expense) => {
  const expenses = getExpenses()
  saveExpenses([expense, ...expenses])
}

export const deleteExpense = (id: string) => {
  const expenses = getExpenses().filter(e => e.id !== id)
  saveExpenses(expenses)
}

export const getCategories = (): Category[] => {
  const key = getUserKey()
  if (!key) return DEFAULT_CATEGORIES
  const stored = localStorage.getItem(`xpns_cats_${key}`)
  if (!stored) return DEFAULT_CATEGORIES
  return JSON.parse(stored)
}

export const saveCategories = (cats: Category[]) => {
  const key = getUserKey()
  if (key) {
    localStorage.setItem(`xpns_cats_${key}`, JSON.stringify(cats))
  }
}

export const CHART_COLORS = [
  "#ffffff", "#e0e0e0", "#cccccc", "#b3b3b3",
  "#999999", "#808080", "#666666", "#4d4d4d"
]

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food', emoji: '🍔', color: '#ffffff' },
  { id: 'rent', name: 'Rent', emoji: '🏠', color: '#e0e0e0' },
  { id: 'transport', name: 'Transport', emoji: '🚗', color: '#cccccc' },
  { id: 'shopping', name: 'Shopping', emoji: '🛍️', color: '#b3b3b3' },
  { id: 'bills', name: 'Bills', emoji: '📄', color: '#999999' },
  { id: 'health', name: 'Health', emoji: '💊', color: '#808080' },
  { id: 'entertainment', name: 'Entertainment', emoji: '🎬', color: '#666666' },
  { id: 'other', name: 'Other', emoji: '📦', color: '#4d4d4d' },
]
