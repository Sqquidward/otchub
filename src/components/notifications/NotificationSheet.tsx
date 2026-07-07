import { AnimatePresence, motion } from 'framer-motion'
import { Bell, CheckCheck, Clock, X } from 'lucide-react'
import { useNotifications } from '../../hooks/useNotifications'
import { useOverlay } from '../../hooks/useOverlay'
import { formatTimeAgo } from '../../lib/format'
import { hapticLight, hapticSuccess } from '../../lib/telegram'
import type { NotificationType } from '../../types'
import { cn } from '../../lib/utils'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Portal } from '../ui/Portal'

const typeLabels: Record<NotificationType, string> = {
  rate: 'Rate alert',
  deal: 'Deal',
  order: 'New ad',
  system: 'System',
}

export function NotificationSheet() {
  const { overlay, closeOverlay } = useOverlay()
  const { notifications, markRead, markAllRead, unreadCount } = useNotifications()
  const open = overlay?.type === 'notifications'

  const handleMarkAll = () => {
    hapticSuccess()
    markAllRead()
  }

  return (
    <AnimatePresence>
      {open && (
        <Portal>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
            onClick={closeOverlay}
          />
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 400) closeOverlay()
            }}
            className="fixed inset-x-0 bottom-0 z-[100] max-h-[80vh] overflow-hidden rounded-t-3xl border border-border-subtle bg-tg-bg shadow-2xl"
          >
            <div className="flex justify-center pt-3">
              <div className="h-1 w-10 rounded-full bg-border-subtle" />
            </div>

            <div className="flex items-start justify-between gap-3 px-4 pb-3 pt-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-bold text-tg-text">Notifications</h2>
                  {unreadCount > 0 && (
                    <Badge variant="rating" className="normal-case">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-tg-hint">Rates, deals and activity updates</p>
              </div>
              <button
                type="button"
                onClick={closeOverlay}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface"
              >
                <X size={18} className="text-tg-hint" />
              </button>
            </div>

            {unreadCount > 0 && (
              <div className="px-4 pb-3">
                <Button variant="secondary" size="sm" className="gap-1.5" onClick={handleMarkAll}>
                  <CheckCheck size={14} />
                  Mark all read
                </Button>
              </div>
            )}

            <div className="max-h-[58vh] overflow-y-auto px-4 pb-[max(20px,env(safe-area-inset-bottom))]">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface">
                    <Bell size={22} className="text-tg-hint" />
                  </div>
                  <p className="mt-4 font-semibold text-tg-text">All caught up</p>
                  <p className="mt-1 text-sm text-tg-hint">New alerts will show up here</p>
                </div>
              ) : (
                <div className="glass-card overflow-hidden rounded-2xl p-0">
                  {notifications.map((n, i) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        hapticLight()
                        markRead(n.id)
                      }}
                      className={cn(
                        'relative flex w-full gap-3 px-4 py-3.5 text-left transition-colors active:bg-surface-elevated',
                        i < notifications.length - 1 && 'border-b border-border-subtle',
                        !n.read && 'bg-tg-button/[0.04]',
                      )}
                    >
                      {!n.read && (
                        <span className="absolute inset-y-3 left-0 w-0.5 rounded-r-full bg-tg-button" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <Badge variant="default" className="normal-case">
                            {typeLabels[n.type]}
                          </Badge>
                          <span className="flex shrink-0 items-center gap-1 text-[10px] text-tg-hint">
                            <Clock size={10} />
                            {formatTimeAgo(n.createdAt)}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'text-sm leading-snug text-tg-text',
                            !n.read ? 'font-semibold' : 'font-medium',
                          )}
                        >
                          {n.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-tg-hint">{n.message}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </Portal>
      )}
    </AnimatePresence>
  )
}
