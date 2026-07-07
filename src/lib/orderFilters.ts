import type {
  CryptoAsset,
  FeedView,
  Order,
  OrderType,
  PaymentMethod,
  SortOption,
} from '../types'

export interface OrderFilterState {
  type: 'all' | OrderType
  search: string
  location: string
  asset: 'all' | CryptoAsset
  paymentMethod: 'all' | PaymentMethod
  sort: SortOption
  view: FeedView
}

export function filterAndSortOrders(
  orders: Order[],
  state: OrderFilterState,
  savedIds: Set<string>,
): Order[] {
  let result = orders.filter((order) => {
    if (state.view === 'saved' && !savedIds.has(order.id)) return false
    if (state.type !== 'all' && order.type !== state.type) return false
    if (state.asset !== 'all' && order.asset !== state.asset) return false
    if (state.paymentMethod !== 'all' && !order.paymentMethods.includes(state.paymentMethod)) {
      return false
    }
    if (state.location && !order.location.toLowerCase().includes(state.location.toLowerCase())) {
      return false
    }
    if (state.search) {
      const q = state.search.toLowerCase()
      const haystack = [
        order.title,
        order.subtitle,
        order.traderName,
        order.location,
        order.asset,
        order.fiat,
        ...order.paymentMethods,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })

  result = [...result].sort((a, b) => {
    switch (state.sort) {
      case 'rate':
        return a.rate - b.rate
      case 'rating':
        return b.rating - a.rating
      case 'amount':
        return b.amount - a.amount
      case 'newest':
      default:
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
    }
  })

  return result
}
