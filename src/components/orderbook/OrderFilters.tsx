import { ChevronDown, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { CryptoAsset, OrderType, PaymentMethod, SortOption } from '../../types'
import { formatPaymentMethod } from '../../lib/format'
import { cn } from '../../lib/utils'
import { hapticLight } from '../../lib/telegram'

type FilterType = 'all' | OrderType

const FILTERS_OPEN_KEY = 'otchub-filters-open'

interface OrderFiltersProps {
  filter: FilterType
  onFilterChange: (filter: FilterType) => void
  search: string
  onSearchChange: (value: string) => void
  location: string
  onLocationChange: (value: string) => void
  asset: 'all' | CryptoAsset
  onAssetChange: (asset: 'all' | CryptoAsset) => void
  paymentMethod: 'all' | PaymentMethod
  onPaymentMethodChange: (method: 'all' | PaymentMethod) => void
  sort: SortOption
  onSortChange: (sort: SortOption) => void
}

const typeFilters: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'buy', label: 'Buy' },
  { id: 'sell', label: 'Sell' },
]

const assetFilters: { id: 'all' | CryptoAsset; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'USDT', label: 'USDT' },
  { id: 'ETH', label: 'ETH' },
]

const paymentFilters: { id: 'all' | PaymentMethod; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cash', label: 'Cash' },
  { id: 'wire', label: 'Wire' },
  { id: 'sepa', label: 'SEPA' },
  { id: 'bank_transfer', label: 'Bank' },
]

const sortOptions: { id: SortOption; label: string }[] = [
  { id: 'newest', label: 'Newest' },
  { id: 'rate', label: 'Best Rate' },
  { id: 'rating', label: 'Top Rated' },
  { id: 'amount', label: 'Largest' },
]

function loadFiltersOpen(): boolean {
  try {
    return localStorage.getItem(FILTERS_OPEN_KEY) === 'true'
  } catch {
    return false
  }
}

function countActiveFilters(
  filter: FilterType,
  asset: 'all' | CryptoAsset,
  paymentMethod: 'all' | PaymentMethod,
  location: string,
  sort: SortOption,
): number {
  let count = 0
  if (filter !== 'all') count++
  if (asset !== 'all') count++
  if (paymentMethod !== 'all') count++
  if (location.trim()) count++
  if (sort !== 'newest') count++
  return count
}

function ChipRow<T extends string>({
  items,
  value,
  onChange,
  layoutId,
}: {
  items: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
  layoutId: string
}) {
  return (
    <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
      {items.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => {
            hapticLight()
            onChange(id)
          }}
          className="relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold"
        >
          {value === id && (
            <motion.div
              layoutId={layoutId}
              className="absolute inset-0 rounded-full bg-tg-button"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className={cn('relative z-10', value === id ? 'text-tg-button-text' : 'text-tg-hint')}>
            {label}
          </span>
        </button>
      ))}
    </div>
  )
}

export function OrderFilters({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  location,
  onLocationChange,
  asset,
  onAssetChange,
  paymentMethod,
  onPaymentMethodChange,
  sort,
  onSortChange,
}: OrderFiltersProps) {
  const [expanded, setExpanded] = useState(loadFiltersOpen)
  const [sortOpen, setSortOpen] = useState(false)
  const sortLabel = sortOptions.find((o) => o.id === sort)?.label ?? 'Sort'

  const activeCount = useMemo(
    () => countActiveFilters(filter, asset, paymentMethod, location, sort),
    [filter, asset, paymentMethod, location, sort],
  )

  useEffect(() => {
    try {
      localStorage.setItem(FILTERS_OPEN_KEY, String(expanded))
    } catch {
      // ignore
    }
  }, [expanded])

  const toggleExpanded = () => {
    hapticLight()
    setExpanded((v) => !v)
    setSortOpen(false)
  }

  return (
    <div className="mb-5 space-y-3">
      <div className="relative">
        <Search
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tg-hint"
        />
        <input
          type="text"
          placeholder="Search orders, traders..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={cn(
            'input-glow w-full rounded-2xl border border-border-subtle bg-surface py-3.5 pl-11 pr-24',
            'text-sm text-tg-text placeholder:text-tg-hint outline-none transition-all',
          )}
        />
        <button
          type="button"
          onClick={toggleExpanded}
          className={cn(
            'absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors',
            expanded ? 'bg-tg-button/15 text-tg-button' : 'bg-surface-elevated text-tg-hint',
          )}
        >
          <SlidersHorizontal size={14} />
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-tg-button px-1 text-[10px] font-bold text-tg-button-text">
              {activeCount}
            </span>
          )}
          <ChevronDown
            size={14}
            className={cn('transition-transform duration-200', expanded && 'rotate-180')}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="filters-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-0.5">
              <div className="relative flex gap-1 rounded-2xl border border-border-subtle bg-surface p-1">
                {typeFilters.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      hapticLight()
                      onFilterChange(id)
                    }}
                    className="relative flex-1 rounded-xl py-2 text-sm font-semibold transition-colors"
                  >
                    {filter === id && (
                      <motion.div
                        layoutId="filterPill"
                        className="absolute inset-0 rounded-xl bg-tg-button shadow-[0_4px_16px_color-mix(in_srgb,var(--tg-theme-button-color)_35%,transparent)]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span
                      className={cn(
                        'relative z-10',
                        filter === id ? 'text-tg-button-text' : 'text-tg-hint',
                      )}
                    >
                      {label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-2 rounded-2xl border border-border-subtle bg-surface p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-tg-hint">Asset</p>
                <ChipRow items={assetFilters} value={asset} onChange={onAssetChange} layoutId="assetPill" />
                <p className="pt-1 text-[10px] font-semibold uppercase tracking-wider text-tg-hint">Payment</p>
                <ChipRow
                  items={paymentFilters.map((p) => ({
                    ...p,
                    label: p.id === 'all' ? 'All' : formatPaymentMethod(p.id as PaymentMethod),
                  }))}
                  value={paymentMethod}
                  onChange={onPaymentMethodChange}
                  layoutId="paymentPill"
                />
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <MapPin
                    size={16}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-tg-hint"
                  />
                  <input
                    type="text"
                    placeholder="Filter by location..."
                    value={location}
                    onChange={(e) => onLocationChange(e.target.value)}
                    className={cn(
                      'input-glow w-full rounded-2xl border border-border-subtle bg-surface py-3 pl-11 pr-4',
                      'text-sm text-tg-text placeholder:text-tg-hint outline-none transition-all',
                    )}
                  />
                </div>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      hapticLight()
                      setSortOpen(!sortOpen)
                    }}
                    className="flex h-full items-center gap-1.5 rounded-2xl border border-border-subtle bg-surface px-3.5 py-3 text-sm font-semibold text-tg-text"
                  >
                    {sortLabel}
                    <ChevronDown
                      size={16}
                      className={cn('text-tg-hint transition-transform', sortOpen && 'rotate-180')}
                    />
                  </button>
                  <AnimatePresence>
                    {sortOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        className="absolute right-0 top-full z-20 mt-1 min-w-[9rem] overflow-hidden rounded-xl border border-border-subtle bg-tg-bg shadow-xl"
                      >
                        {sortOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              hapticLight()
                              onSortChange(opt.id)
                              setSortOpen(false)
                            }}
                            className={cn(
                              'block w-full px-4 py-2.5 text-left text-sm font-medium',
                              sort === opt.id
                                ? 'bg-tg-button/12 text-tg-button'
                                : 'text-tg-text hover:bg-surface',
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!expanded && activeCount > 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-tg-hint"
        >
          {activeCount} filter{activeCount === 1 ? '' : 's'} active · tap Filters to edit
        </motion.p>
      )}
    </div>
  )
}
