import { AnimatePresence, motion, useDragControls } from 'framer-motion'
import {
  ArrowUpRight,
  Bookmark,
  Clock,
  Handshake,
  MapPin,
  Share2,
  Star,
  X,
} from 'lucide-react'
import { useState } from 'react'
import type { Order } from '../../types'
import { useSavedOrders } from '../../hooks/useSavedOrders'
import { useToast } from '../../hooks/useToast'
import {
  formatAmount,
  formatDealsCount,
  formatLimit,
  formatPaymentMethod,
  formatRate,
  formatTimeAgo,
} from '../../lib/format'
import { useOverlay } from '../../hooks/useOverlay'
import { isTopTrader } from '../../lib/orderCard'
import { hapticLight, hapticSelection, hapticSuccess, hapticWarning, WebApp } from '../../lib/telegram'
import { cn } from '../../lib/utils'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Portal } from '../ui/Portal'
import { SparkBurst } from '../ui/SparkBurst'

interface OrderDetailSheetProps {
  order: Order | null
  onClose: () => void
}

export function OrderDetailSheet({ order, onClose }: OrderDetailSheetProps) {
  const { isSaved, toggleSaved } = useSavedOrders()
  const { showToast } = useToast()
  const { openTrader } = useOverlay()
  const dragControls = useDragControls()
  const [contacting, setContacting] = useState(false)
  const [showSparks, setShowSparks] = useState(false)

  const handleContact = () => {
    if (!order) return
    setContacting(true)
    setShowSparks(true)
    if (order.type === 'buy') {
      hapticSuccess()
    } else {
      hapticWarning()
    }
    showToast(`Opening chat with ${order.traderName}`, 'success')
    setTimeout(() => {
      setContacting(false)
      try {
        WebApp.openTelegramLink(`https://t.me/${order.traderUsername.replace('@', '')}`)
      } catch {
        // Outside Telegram
      }
    }, 400)
  }

  const handleSave = () => {
    if (!order) return
    const added = toggleSaved(order.id)
    hapticSelection()
    showToast(added ? 'Order saved!' : 'Removed from saved', 'info')
  }

  const handleShare = async () => {
    if (!order) return
    hapticLight()
    const text = `${order.type.toUpperCase()} ${formatAmount(order.amount, order.asset)} @ ${formatRate(order.rate, order.asset, order.fiat)} — ${order.location}`
    try {
      if (navigator.share) {
        await navigator.share({ title: 'OTC-Hub', text })
      } else {
        await navigator.clipboard.writeText(text)
        showToast('Copied to clipboard', 'success')
      }
    } catch {
      showToast('Share cancelled', 'info')
    }
  }

  return (
    <AnimatePresence>
      {order && (
        <Portal>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/45"
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) onClose()
            }}
            className={cn(
              'fixed inset-x-0 bottom-0 z-[100] flex max-h-[min(88dvh,88vh)] flex-col overflow-hidden rounded-t-3xl border bg-tg-bg shadow-2xl will-change-transform',
              order.type === 'buy' ? 'border-emerald-500/20' : 'border-amber-500/20',
            )}
          >
            <OrderSheetContent
              order={order}
              saved={isSaved(order.id)}
              contacting={contacting}
              showSparks={showSparks}
              onClose={onClose}
              onContact={handleContact}
              onSave={handleSave}
              onShare={handleShare}
              onSparksComplete={() => setShowSparks(false)}
              onOpenTrader={() => openTrader(order.traderUsername)}
              onDragHandlePointerDown={(e) => dragControls.start(e)}
            />
          </motion.div>
        </Portal>
      )}
    </AnimatePresence>
  )
}

function OrderSheetContent({
  order,
  saved,
  contacting,
  showSparks,
  onClose,
  onContact,
  onSave,
  onShare,
  onSparksComplete,
  onOpenTrader,
  onDragHandlePointerDown,
}: {
  order: Order
  saved: boolean
  contacting: boolean
  showSparks: boolean
  onClose: () => void
  onContact: () => void
  onSave: () => void
  onShare: () => void
  onSparksComplete: () => void
  onOpenTrader: () => void
  onDragHandlePointerDown: (event: React.PointerEvent) => void
}) {
  return (
    <>
      <div
        className="shrink-0 touch-none pt-3 pb-1"
        onPointerDown={onDragHandlePointerDown}
      >
        <div className="flex justify-center">
          <div className="h-1 w-10 rounded-full bg-border-subtle" />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-2 [-webkit-overflow-scrolling:touch]">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button type="button" onClick={onOpenTrader}>
                    <Avatar fallback={order.traderAvatar} size="lg" />
                  </button>
                  <button
                    type="button"
                    className="text-left"
                    onClick={onOpenTrader}
                  >
                    <p className="font-semibold text-tg-text">{order.traderName}</p>
                    <p className="text-xs text-tg-hint">{order.traderUsername}</p>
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
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface"
                >
                  <X size={18} className="text-tg-hint" />
                </button>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                <Badge variant={order.type === 'buy' ? 'buy' : 'sell'}>
                  {order.type === 'buy' ? 'Buy' : 'Sell'}
                </Badge>
                {order.isLive && (
                  <Badge variant="live" className="normal-case">
                    <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </Badge>
                )}
                <Badge variant="default" className="normal-case">
                  <Clock size={10} />
                  {formatTimeAgo(order.postedAt)}
                </Badge>
              </div>

              <div className="mb-5 rounded-2xl border border-border-subtle bg-surface p-4">
                <p className="font-mono-nums text-3xl font-bold text-tg-text">
                  {formatAmount(order.amount, order.asset)}
                </p>
                <p className="mt-1 text-sm text-tg-hint">{order.subtitle}</p>
                <p className="mt-3 font-mono-nums text-sm font-semibold text-tg-button">
                  {formatRate(order.rate, order.asset, order.fiat)}
                </p>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-2">
                <DetailCell label="Limits" value={formatLimit(order.minAmount, order.maxAmount, order.asset)} />
                <DetailCell label="Deals" value={formatDealsCount(order.dealsCount)} icon={Handshake} />
                <DetailCell label="Location" value={order.location} icon={MapPin} />
                <DetailCell
                  label="Payments"
                  value={order.paymentMethods.map(formatPaymentMethod).join(', ')}
                />
              </div>

              {order.description && (
                <div className="mb-5 rounded-2xl border border-border-subtle bg-surface p-4">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-tg-hint">
                    Details
                  </p>
                  <p className="text-sm leading-relaxed text-tg-text">{order.description}</p>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="secondary" size="md" className="gap-2" onClick={onSave}>
                  <Bookmark size={16} className={saved ? 'fill-brand-cyan text-brand-cyan' : ''} />
                  {saved ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" size="md" className="gap-2" onClick={onShare}>
                  <Share2 size={16} />
                  Share
                </Button>
              </div>

              <div className="relative mt-3">
                <SparkBurst active={showSparks} onComplete={onSparksComplete} />
                <Button size="lg" className="w-full gap-2" onClick={onContact} disabled={contacting}>
                  {contacting ? 'Connecting...' : 'Contact Trader'}
                  <ArrowUpRight size={16} />
                </Button>
              </div>
            </div>
    </>
  )
}

function DetailCell({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon?: typeof MapPin
}) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-3">
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-tg-hint">{label}</p>
      <div className="flex items-start gap-1.5">
        {Icon && <Icon size={12} className="mt-0.5 shrink-0 text-tg-button" />}
        <p className="text-xs font-medium leading-snug text-tg-text">{value}</p>
      </div>
    </div>
  )
}
