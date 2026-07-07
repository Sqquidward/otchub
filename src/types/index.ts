export type Tab = 'orderbook' | 'deals' | 'calculator' | 'profile'

export type OrderType = 'buy' | 'sell'

export type PaymentMethod = 'cash' | 'wire' | 'sepa' | 'bank_transfer'

export type CryptoAsset = 'USDT' | 'ETH'

export type FiatCurrency = 'USD' | 'AED' | 'RUB' | 'EUR'

export type SortOption = 'newest' | 'rate' | 'rating' | 'amount'

export type FeedView = 'all' | 'saved'

export type DealStatus = 'pending' | 'in_progress' | 'completed' | 'disputed'

export type NotificationType = 'rate' | 'deal' | 'system' | 'order'

export interface Order {
  id: string
  type: OrderType
  title: string
  subtitle: string
  traderName: string
  traderAvatar: string
  traderUsername: string
  rating: number
  location: string
  isLive?: boolean
  asset: CryptoAsset
  fiat: FiatCurrency
  amount: number
  minAmount: number
  maxAmount: number
  rate: number
  paymentMethods: PaymentMethod[]
  postedAt: string
  dealsCount: number
  description?: string
}

export interface Deal {
  id: string
  orderId: string
  counterpartyName: string
  counterpartyAvatar: string
  counterpartyUsername: string
  type: OrderType
  amount: number
  asset: CryptoAsset
  fiat: FiatCurrency
  rate: number
  status: DealStatus
  location: string
  createdAt: string
  updatedAt: string
  paymentMethod: PaymentMethod
}

export interface Trader {
  id: string
  name: string
  username: string
  avatar: string
  rating: number
  dealsCount: number
  trustScore: number
  isVerified: boolean
  memberSince: string
  locations: string[]
  bio?: string
}

export interface AppNotification {
  id: string
  title: string
  message: string
  type: NotificationType
  read: boolean
  createdAt: string
}

export interface PriceAlert {
  id: string
  asset: CryptoAsset
  fiat: FiatCurrency
  targetRate: number
  direction: 'below' | 'above'
  createdAt: string
}

export interface Review {
  id: string
  authorName: string
  authorAvatar: string
  rating: number
  text: string
  date: string
}

export type CryptoCurrency = CryptoAsset

export interface ExchangeRates {
  [key: string]: number
}

export type OverlayView =
  | { type: 'trader'; traderId: string }
  | { type: 'postAd' }
  | { type: 'notifications' }
  | null
