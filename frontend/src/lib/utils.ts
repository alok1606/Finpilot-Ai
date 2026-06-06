import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f97316',
  Shopping: '#8b5cf6',
  Transportation: '#3b82f6',
  Entertainment: '#ec4899',
  Bills: '#ef4444',
  Healthcare: '#10b981',
  Education: '#f59e0b',
  Miscellaneous: '#6b7280',
}

export const CATEGORY_ICONS: Record<string, string> = {
  Food: '🍔',
  Shopping: '🛍️',
  Transportation: '🚗',
  Entertainment: '🎬',
  Bills: '📄',
  Healthcare: '🏥',
  Education: '📚',
  Miscellaneous: '📦',
}
