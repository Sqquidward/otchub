import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import type { Deal, DealStatus } from '../../types'
import { formatAmount, formatPaymentMethod, formatRate, formatTimeAgo } from '../../lib/format'
import { hapticLight } from '../../lib/telegram'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Portal } from '../ui/Portal'
import { cn } from '../../lib/utils'

const statusConfig: Record<
  DealStatus,
  { label: string; variant: 'default' | 'buy' | 'sell' | 'live' }
> = {
  pending: { label: 'Pending', variant: 'default' },
  in_progress: { label: 'In Progress', variant: 'live' },
  completed: { label: 'Completed', variant: 'buy' },
  disputed: { label: 'Disputed', variant: 'sell' },
}

interface DealCardProps {
  deal: Deal
  index: number
  onSelect: (deal: Deal) => void
}

export function DealCard({ deal, index, onSelect }: DealCardProps) {
  const status = statusConfig[deal.status]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card
        className="mb-3 cursor-pointer p-4"
        onClick={() => {
          hapticLight()
          onSelect(deal)
        }}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar fallback={deal.counterpartyAvatar} size="md" />
            <div>
              <p className="text-sm font-semibold text-tg-text">{deal.counterpartyName}</p>
              <p className="text-xs text-tg-hint">{deal.counterpartyUsername}</p>
            </div>
          </div>
          <Badge variant={status.variant} className="normal-case">
            {status.label}
          </Badge>
        </div>

        <p className="font-mono-nums text-xl font-bold text-tg-text">
          {formatAmount(deal.amount, deal.asset)}
        </p>
        <p className="mt-0.5 text-sm text-tg-hint">
          {formatRate(deal.rate, deal.asset, deal.fiat)} · {formatPaymentMethod(deal.paymentMethod)}
        </p>

        <div className="mt-3 flex items-center justify-between text-xs text-tg-hint">
          <div className="flex items-center gap-1">
            <MapPin size={11} />
            {deal.location}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} />
            {formatTimeAgo(deal.updatedAt)}
          </div>
        </div>

        {deal.status === 'pending' && (
          <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-tg-button">
            Tap to confirm deal
            <ArrowUpRight size={12} />
          </div>
        )}
      </Card>
    </motion.div>
  )
}

interface DealDetailSheetProps {
  deal: Deal
  onClose: () => void
  onConfirm: (deal: Deal) => void
}

export function DealDetailSheet({ deal, onClose, onConfirm }: DealDetailSheetProps) {
  return (
    <Portal>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        key="deal-sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 36 }}
        className="fixed inset-x-0 bottom-0 z-[100] max-h-[85vh] overflow-y-auto rounded-t-3xl border border-border-subtle bg-tg-bg p-4 pb-[max(20px,env(safe-area-inset-bottom))] shadow-2xl"
      >
        <DealDetailContent deal={deal} onConfirm={onConfirm} />
      </motion.div>
    </Portal>
  )
}

function DealDetailContent({ deal, onConfirm }: { deal: Deal; onConfirm: (deal: Deal) => void }) {
  const status = statusConfig[deal.status]
  const steps = ['Created', 'Payment', 'Confirmation', 'Complete']
  const stepIndex =
    deal.status === 'pending' ? 0 : deal.status === 'in_progress' ? 1 : deal.status === 'completed' ? 3 : 1

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-tg-text">Deal Details</h2>
          <Badge variant={status.variant} className="normal-case">{status.label}</Badge>
        </div>

        <p className="font-mono-nums text-2xl font-bold text-tg-text">
          {formatAmount(deal.amount, deal.asset)}
        </p>
        <p className="mt-1 text-sm text-tg-hint">
          with {deal.counterpartyName} · {deal.location}
        </p>

        <div className="my-5 flex justify-between">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-1 flex-col items-center">
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold',
                  i <= stepIndex ? 'bg-tg-button text-tg-button-text' : 'bg-surface text-tg-hint',
                )}
              >
                {i + 1}
              </div>
              <p className="mt-1 text-[9px] text-tg-hint">{step}</p>
            </div>
          ))}
        </div>

        {deal.status === 'pending' && (
          <button
            type="button"
            onClick={() => onConfirm(deal)}
            className="btn-gradient w-full rounded-2xl py-3.5 text-base font-semibold"
          >
            Confirm Deal
          </button>
        )}
    </>
  )
}
