import type { Order } from '../types'
import { cn } from './utils'

const TOP_TRADER_RATING = 4.8

export function isTopTrader(rating: number): boolean {
  return rating >= TOP_TRADER_RATING
}

export function getOrderCardClasses(order: Pick<Order, 'type' | 'isLive'>): string {
  return cn(
    order.type === 'buy'
      ? 'card-tint-buy border-emerald-500/15'
      : 'card-tint-sell border-amber-500/15',
    order.isLive && 'card-live-glow',
  )
}
