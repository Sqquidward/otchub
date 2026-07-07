import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Handshake } from 'lucide-react'
import { mockDeals } from '../data/mock'
import { DealCard, DealDetailSheet } from '../components/deals/DealCard'
import { ScreenHeader } from '../components/ui/ScreenHeader'
import { useNotifications } from '../hooks/useNotifications'
import { useToast } from '../hooks/useToast'
import { hapticSuccess, WebApp } from '../lib/telegram'
import type { Deal, DealStatus } from '../types'
import { cn } from '../lib/utils'

type DealFilter = 'all' | DealStatus

const filters: { id: DealFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'in_progress', label: 'Active' },
  { id: 'completed', label: 'Done' },
  { id: 'disputed', label: 'Disputes' },
]

export function DealsScreen() {
  const [deals, setDeals] = useState<Deal[]>(mockDeals)
  const [filter, setFilter] = useState<DealFilter>('all')
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null)
  const { addNotification } = useNotifications()
  const { showToast } = useToast()

  const filtered = useMemo(() => {
    if (filter === 'all') return deals
    return deals.filter((d) => d.status === filter)
  }, [deals, filter])

  const handleConfirm = useCallback(
    (deal: Deal) => {
      setDeals((prev) =>
        prev.map((d) =>
          d.id === deal.id
            ? { ...d, status: 'in_progress' as const, updatedAt: new Date().toISOString() }
            : d,
        ),
      )
      addNotification({
        title: 'Deal confirmed',
        message: `Deal with ${deal.counterpartyName} is now in progress`,
        type: 'deal',
      })
      hapticSuccess()
      showToast('Deal confirmed!', 'success')
      setSelectedDeal(null)
      try {
        WebApp.MainButton.hide()
      } catch {
        // Outside Telegram
      }
    },
    [addNotification, showToast],
  )

  useEffect(() => {
    if (selectedDeal?.status === 'pending') {
      try {
        WebApp.MainButton.setText('Confirm Deal')
        WebApp.MainButton.show()
        const handler = () => handleConfirm(selectedDeal)
        WebApp.MainButton.onClick(handler)
        return () => {
          WebApp.MainButton.offClick(handler)
          WebApp.MainButton.hide()
        }
      } catch {
        // Outside Telegram
      }
    } else {
      try {
        WebApp.MainButton.hide()
      } catch {
        // Outside Telegram
      }
    }
  }, [selectedDeal, handleConfirm])

  return (
    <div>
      <ScreenHeader title="My Deals" subtitle="Track your OTC transactions" />

      <div className="mb-4 flex gap-1.5 overflow-x-auto no-scrollbar">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={cn(
              'shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold',
              filter === id ? 'bg-tg-button text-tg-button-text' : 'bg-surface text-tg-hint',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <Handshake size={40} className="text-tg-hint" />
          <p className="mt-4 font-semibold text-tg-text">No deals here</p>
          <p className="mt-1 text-sm text-tg-hint">Start by contacting a trader in Feed</p>
        </div>
      ) : (
        filtered.map((deal, i) => (
          <DealCard key={deal.id} deal={deal} index={i} onSelect={setSelectedDeal} />
        ))
      )}

      <AnimatePresence>
        {selectedDeal && (
          <DealDetailSheet
            key={selectedDeal.id}
            deal={selectedDeal}
            onClose={() => setSelectedDeal(null)}
            onConfirm={handleConfirm}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
