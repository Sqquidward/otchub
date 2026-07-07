import { motion } from 'framer-motion'
import { Bookmark, Layers } from 'lucide-react'
import { cn } from '../../lib/utils'
import { hapticLight } from '../../lib/telegram'
import type { FeedView } from '../../types'

interface FeedViewToggleProps {
  view: FeedView
  savedCount: number
  onChange: (view: FeedView) => void
}

const views: { id: FeedView; label: string; icon: typeof Layers }[] = [
  { id: 'all', label: 'All Ads', icon: Layers },
  { id: 'saved', label: 'Saved', icon: Bookmark },
]

export function FeedViewToggle({ view, savedCount, onChange }: FeedViewToggleProps) {
  return (
    <div className="relative mb-4 flex gap-1 rounded-2xl border border-border-subtle bg-surface p-1">
      {views.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => {
            hapticLight()
            onChange(id)
          }}
          className="relative flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold"
        >
          {view === id && (
            <motion.div
              layoutId="feedViewPill"
              className="absolute inset-0 rounded-xl bg-tg-button shadow-[0_4px_16px_color-mix(in_srgb,var(--tg-theme-button-color)_35%,transparent)]"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className={cn('relative z-10 flex items-center gap-1.5', view === id ? 'text-tg-button-text' : 'text-tg-hint')}>
            <Icon size={14} />
            {label}
            {id === 'saved' && savedCount > 0 && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[10px] font-bold',
                  view === id ? 'bg-white/20 text-white' : 'bg-tg-button/15 text-tg-button',
                )}
              >
                {savedCount}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  )
}
