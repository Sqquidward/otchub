import type { FiatCurrency, PaymentMethod } from '../types'

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cash: 'Cash',
  wire: 'Wire',
  sepa: 'SEPA',
  bank_transfer: 'Bank Transfer',
}

export function formatPaymentMethod(method: PaymentMethod): string {
  return PAYMENT_LABELS[method]
}

export function formatAmount(value: number, asset?: string): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: asset === 'ETH' ? 2 : 0,
  }).format(value)
  return asset ? `${formatted} ${asset}` : formatted
}

export function formatLimit(min: number, max: number, asset: string): string {
  return `${formatAmount(min, asset)} – ${formatAmount(max, asset)}`
}

export function formatRate(rate: number, asset: string, fiat: FiatCurrency): string {
  return `1 ${asset} = ${rate} ${fiat}`
}

export function formatTimeAgo(isoDate: string): string {
  const diff = Date.now() - new Date(isoDate).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function formatDealsCount(count: number): string {
  return `${count} deal${count === 1 ? '' : 's'}`
}
