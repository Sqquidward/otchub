import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, Bookmark, Plus, Users, Zap } from 'lucide-react'
import { useOrders } from '../hooks/useOrders'
import { useOverlay } from '../hooks/useOverlay'
import { NotificationBell } from '../components/ui/HeaderActions'
import type { CryptoAsset, FeedView, Order, OrderType, PaymentMethod, SortOption } from '../types'
import { FeedViewToggle } from '../components/orderbook/FeedViewToggle'
import { OrderCard } from '../components/orderbook/OrderCard'
import { OrderDetailSheet } from '../components/orderbook/OrderDetailSheet'
import { OrderFilters } from '../components/orderbook/OrderFilters'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { EmptyIllustration } from '../components/ui/EmptyIllustration'
import { PullToRefresh } from '../components/ui/PullToRefresh'
import { RateTicker } from '../components/ui/RateTicker'
import { ScreenHeader } from '../components/ui/ScreenHeader'
import { Skeleton } from '../components/ui/Skeleton'
import { Badge } from '../components/ui/Badge'
import { useSavedOrders } from '../hooks/useSavedOrders'
import { useToast } from '../hooks/useToast'
import { filterAndSortOrders } from '../lib/orderFilters'

type FilterType = 'all' | OrderType

function LiveStats({ liveCount, totalCount, savedCount }: { liveCount: number; totalCount: number; savedCount: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="mb-4 grid grid-cols-4 gap-2"
    >
      <StatPill icon={Zap} iconClass="text-emerald-400" pulse>
        <AnimatedCounter value={liveCount} decimals={0} duration={0.6} />
        {' live'}
      </StatPill>
      <StatPill icon={Users} iconClass="text-brand-cyan">
        <AnimatedCounter value={totalCount} decimals={0} duration={0.6} />
        {' ads'}
      </StatPill>
      <StatPill icon={Bookmark} iconClass="text-brand-purple">
        <AnimatedCounter value={savedCount} decimals={0} duration={0.6} />
        {' saved'}
      </StatPill>
      <StatPill icon={Activity} iconClass="text-brand-blue" wiggle>
        P2P
      </StatPill>
    </motion.div>
  )
}

function StatPill({
  icon: Icon,
  iconClass,
  children,
  pulse,
  wiggle,
}: {
  icon: typeof Zap
  iconClass: string
  children: ReactNode
  pulse?: boolean
  wiggle?: boolean
}) {
  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center gap-1 rounded-2xl border border-border-subtle bg-surface py-2.5"
    >
      <motion.div
        animate={pulse ? { scale: [1, 1.2, 1] } : wiggle ? { rotate: [0, 5, -5, 0] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <Icon size={13} className={iconClass} />
      </motion.div>
      <span className="text-[10px] font-semibold text-tg-text">{children}</span>
    </motion.div>
  )
}

function EmptyState({ savedView }: { savedView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="flex flex-col items-center py-16 text-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      >
        <EmptyIllustration variant={savedView ? 'bookmark' : 'search'} />
      </motion.div>
      <p className="mt-4 font-semibold text-tg-text">
        {savedView ? 'No saved orders yet' : 'No orders found'}
      </p>
      <p className="mt-1 text-sm text-tg-hint">
        {savedView ? 'Tap bookmark on any ad to save it' : 'Try adjusting your filters'}
      </p>
    </motion.div>
  )
}

export function OrderbookScreen() {
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<FilterType>('all')
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [asset, setAsset] = useState<'all' | CryptoAsset>('all')
  const [paymentMethod, setPaymentMethod] = useState<'all' | PaymentMethod>('all')
  const [sort, setSort] = useState<SortOption>('newest')
  const [view, setView] = useState<FeedView>('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const { savedIds, savedCount } = useSavedOrders()
  const { orders } = useOrders()
  const { openPostAd } = useOverlay()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const { showToast } = useToast()

  const handleRefresh = useCallback(async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setRefreshKey((k) => k + 1)
    setLoading(false)
    showToast('Feed updated', 'success')
  }, [showToast])

  const filteredOrders = useMemo(() => {
    return filterAndSortOrders(
      orders,
      { type: filter, search, location, asset, paymentMethod, sort, view },
      savedIds,
    )
  }, [orders, filter, search, location, asset, paymentMethod, sort, view, savedIds])

  const liveCount = orders.filter((o) => o.isLive).length

  return (
    <>
      <PullToRefresh onRefresh={handleRefresh}>
        <div key={refreshKey}>
          <ScreenHeader
            title="OTC Feed"
            subtitle="Live P2P advertisements"
            actions={<NotificationBell />}
            badge={
              <Badge variant="live" className="normal-case">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Online
              </Badge>
            }
          />

          <RateTicker />

          <LiveStats liveCount={liveCount} totalCount={orders.length} savedCount={savedCount} />

          <FeedViewToggle view={view} savedCount={savedCount} onChange={setView} />

          <OrderFilters
            filter={filter}
            onFilterChange={setFilter}
            search={search}
            onSearchChange={setSearch}
            location={location}
            onLocationChange={setLocation}
            asset={asset}
            onAssetChange={setAsset}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            sort={sort}
            onSortChange={setSort}
          />

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-52 w-full rounded-2xl" />
              ))}
            </div>
          ) : (
            <AnimatePresence>
              {filteredOrders.length === 0 ? (
                <EmptyState key="empty" savedView={view === 'saved'} />
              ) : (
                filteredOrders.map((order, index) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={index}
                    onOpen={setSelectedOrder}
                  />
                ))
              )}
            </AnimatePresence>
          )}
        </div>
      </PullToRefresh>

      <OrderDetailSheet order={selectedOrder} onClose={() => setSelectedOrder(null)} />

      <motion.button
        type="button"
        onClick={openPostAd}
        whileTap={{ scale: 0.92 }}
        className="btn-gradient fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg"
        aria-label="Post advertisement"
      >
        <Plus size={24} strokeWidth={2.5} />
      </motion.button>
    </>
  )
}
