import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { getOrdersByTrader, getReviewsForTrader, getTraderById } from '../../data/mock'
import { useOrders } from '../../hooks/useOrders'
import { useOverlay } from '../../hooks/useOverlay'
import { useToast } from '../../hooks/useToast'
import { formatDealsCount, formatPaymentMethod, formatRate } from '../../lib/format'
import { hapticSuccess, WebApp } from '../../lib/telegram'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'

export function TraderProfileOverlay() {
  const { overlay, closeOverlay } = useOverlay()
  const { orders } = useOrders()
  const { showToast } = useToast()

  if (overlay?.type !== 'trader') return null

  const trader = getTraderById(overlay.traderId, orders)
  if (!trader) return null

  const traderOrders = getOrdersByTrader(trader.id, orders)
  const reviews = getReviewsForTrader(trader.id)

  const handleContact = () => {
    hapticSuccess()
    showToast(`Opening chat with ${trader.name}`, 'success')
    try {
      WebApp.openTelegramLink(`https://t.me/${trader.username.replace('@', '')}`)
    } catch {
      // Outside Telegram
    }
  }

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 350, damping: 35 }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-tg-bg"
    >
      <div className="sticky top-0 z-10 border-b border-border-subtle bg-tg-bg/90 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur-xl">
        <button
          type="button"
          onClick={closeOverlay}
          className="mb-3 flex items-center gap-2 text-sm font-semibold text-tg-button"
        >
          <ArrowLeft size={18} />
          Back
        </button>
        <div className="flex items-center gap-4">
          <Avatar fallback={trader.avatar} size="xl" ring />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-tg-text">{trader.name}</h1>
              {trader.isVerified && (
                <Badge variant="verified" className="normal-case">
                  <ShieldCheck size={12} />
                  Verified
                </Badge>
              )}
            </div>
            <p className="text-sm text-tg-hint">{trader.username}</p>
            <Badge variant="rating" className="mt-1 normal-case">
              <Star size={10} fill="currentColor" />
              {trader.rating.toFixed(1)} · {formatDealsCount(trader.dealsCount)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="px-4 py-5">
        <div className="mb-5 grid grid-cols-3 gap-2">
          <Card className="p-3 text-center">
            <p className="font-mono-nums text-lg font-bold text-tg-button">{trader.trustScore}</p>
            <p className="text-[10px] text-tg-hint">Trust</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="font-mono-nums text-lg font-bold text-tg-text">{trader.dealsCount}</p>
            <p className="text-[10px] text-tg-hint">Deals</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-lg font-bold text-tg-text">{trader.memberSince}</p>
            <p className="text-[10px] text-tg-hint">Since</p>
          </Card>
        </div>

        {trader.bio && (
          <Card className="mb-5 p-4">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-tg-hint">About</p>
            <p className="text-sm leading-relaxed text-tg-text">{trader.bio}</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-tg-hint">
              <MapPin size={12} />
              {trader.locations.join(', ')}
            </div>
          </Card>
        )}

        <Button size="lg" className="mb-6 w-full gap-2" onClick={handleContact}>
          Contact on Telegram
          <ArrowUpRight size={16} />
        </Button>

        <h2 className="mb-3 text-lg font-bold text-tg-text">
          Active Ads ({traderOrders.length})
        </h2>
        <div className="mb-6 space-y-2">
          {traderOrders.map((order) => (
            <Card key={order.id} className="p-3.5">
              <p className="text-sm font-semibold text-tg-text">{order.title}</p>
              <p className="mt-0.5 font-mono-nums text-xs text-tg-button">
                {formatRate(order.rate, order.asset, order.fiat)}
              </p>
              <p className="mt-1 text-xs text-tg-hint">
                {order.paymentMethods.map(formatPaymentMethod).join(' · ')}
              </p>
            </Card>
          ))}
        </div>

        {reviews.length > 0 && (
          <>
            <h2 className="mb-3 text-lg font-bold text-tg-text">Reviews</h2>
            <div className="space-y-2">
              {reviews.map((review) => (
                <Card key={review.id} className="p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar fallback={review.authorAvatar} size="sm" />
                      <p className="text-sm font-semibold text-tg-text">{review.authorName}</p>
                    </div>
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} size={11} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-tg-text/90">{review.text}</p>
                  <p className="mt-1 text-[10px] text-tg-hint">{review.date}</p>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </motion.div>
  )
}
