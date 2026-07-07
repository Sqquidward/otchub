import { motion } from 'framer-motion'
import { ArrowUpRight, Bookmark, Clock, MapPin, Star } from 'lucide-react'
import { useState } from 'react'
import type { Order } from '../../types'
import { useSavedOrders } from '../../hooks/useSavedOrders'
import { useToast } from '../../hooks/useToast'
import { useOverlay } from '../../hooks/useOverlay'
import {
  formatLimit,
  formatPaymentMethod,
  formatRate,
  formatTimeAgo,
} from '../../lib/format'
import { hapticLight, hapticSelection, hapticSuccess, hapticWarning } from '../../lib/telegram'
import { getOrderCardClasses, isTopTrader } from '../../lib/orderCard'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { SparkBurst } from '../ui/SparkBurst'

interface OrderCardProps {
  order: Order
  index: number
  onOpen: (order: Order) => void
}

export function OrderCard({ order, index, onOpen }: OrderCardProps) {
  const { isSaved, toggleSaved } = useSavedOrders()
  const [contacting, setContacting] = useState(false)
  const [showSparks, setShowSparks] = useState(false)
  const { showToast } = useToast()
  const { openTrader } = useOverlay()
  const saved = isSaved(order.id)

  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation()
    setContacting(true)
    setShowSparks(true)
    if (order.type === 'buy') {
      hapticSuccess()
    } else {
      hapticWarning()
    }
    showToast(`Opening chat with ${order.traderName}`, 'success')
    setTimeout(() => setContacting(false), 600)
  }

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation()
    const added = toggleSaved(order.id)
    hapticSelection()
    showToast(added ? 'Order saved!' : 'Removed from saved', 'info')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ delay: Math.min(index * 0.04, 0.2), duration: 0.28, ease: 'easeOut' }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className={`group relative mb-3 cursor-pointer overflow-hidden p-0 ${getOrderCardClasses(order)}`}
        onClick={() => {
          hapticLight()
          onOpen(order)
        }}
      >
        <motion.div
          className={`h-0.5 w-full ${
            order.type === 'buy'
              ? 'bg-gradient-to-r from-emerald-500 via-emerald-400/60 to-transparent'
              : 'bg-gradient-to-r from-amber-500 via-amber-400/60 to-transparent'
          }`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: index * 0.06 + 0.2, duration: 0.5 }}
          style={{ transformOrigin: 'left' }}
        />

        <div className="p-4">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  openTrader(order.traderUsername)
                }}
                className="text-left"
              >
                <Avatar fallback={order.traderAvatar} size="md" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  openTrader(order.traderUsername)
                }}
                className="text-left"
              >
                <p className="text-sm font-semibold text-tg-text">{order.traderName}</p>
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <Badge variant="rating" className="normal-case">
                    <Star size={10} fill="currentColor" />
                    {order.rating.toFixed(1)}
                  </Badge>
                  {isTopTrader(order.rating) && (
                    <Badge variant="top" className="normal-case">
                      Top
                    </Badge>
                  )}
                </div>
              </button>
            </div>
            <div className="flex items-start gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.8 }}
                onClick={handleSave}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-border-subtle bg-surface"
              >
                <Bookmark
                  size={16}
                  className={saved ? 'fill-brand-cyan text-brand-cyan' : 'text-tg-hint'}
                />
              </motion.button>
              <div className="flex flex-col items-end gap-1.5">
                <Badge variant={order.type === 'buy' ? 'buy' : 'sell'}>
                  {order.type === 'buy' ? 'Buy' : 'Sell'}
                </Badge>
                {order.isLive && (
                  <Badge variant="live" className="normal-case">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <p className="font-mono-nums text-2xl font-bold tracking-tight text-tg-text">
            <AnimatedCounter
              value={order.amount}
              decimals={order.asset === 'ETH' ? 2 : 0}
              suffix={` ${order.asset}`}
              duration={0.45}
            />
          </p>
          <p className="mt-0.5 text-sm text-tg-hint">{order.subtitle}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-tg-hint">
            <span className="font-mono-nums font-semibold text-tg-button">
              {formatRate(order.rate, order.asset, order.fiat)}
            </span>
            <span className="text-border-subtle">·</span>
            <span>{formatLimit(order.minAmount, order.maxAmount, order.asset)}</span>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {order.paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-lg bg-surface-elevated px-2 py-0.5 text-[10px] font-semibold text-tg-hint"
              >
                {formatPaymentMethod(method)}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-tg-hint">
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-tg-button/70" />
              {order.location}
            </div>
            <div className="flex items-center gap-1">
              <Clock size={11} />
              {formatTimeAgo(order.postedAt)}
            </div>
          </div>

          <div className="relative mt-4">
            <SparkBurst active={showSparks} onComplete={() => setShowSparks(false)} />
            <Button
              size="lg"
              className="w-full gap-2"
              onClick={handleContact}
              disabled={contacting}
            >
              {contacting ? 'Connecting...' : 'Contact'}
              <ArrowUpRight size={16} />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
