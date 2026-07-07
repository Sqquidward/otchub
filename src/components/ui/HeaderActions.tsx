import { motion } from 'framer-motion'
import { Bell } from 'lucide-react'
import { useNotifications } from '../../hooks/useNotifications'
import { useOverlay } from '../../hooks/useOverlay'
import { cn } from '../../lib/utils'

export function NotificationBell() {
  const { unreadCount } = useNotifications()
  const { openNotifications } = useOverlay()

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={openNotifications}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface"
      aria-label="Notifications"
    >
      <Bell size={18} className="text-tg-text" />
      {unreadCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-tg-button px-1 text-[9px] font-bold text-tg-button-text">
          {unreadCount > 9 ? '9+' : unreadCount}
        </span>
      )}
    </motion.button>
  )
}

export function IconButton({
  onClick,
  children,
  className,
  label,
}: {
  onClick: () => void
  children: React.ReactNode
  className?: string
  label: string
}) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      aria-label={label}
      className={cn(
        'flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface',
        className,
      )}
    >
      {children}
    </motion.button>
  )
}
