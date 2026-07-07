import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
  badge?: ReactNode
  actions?: ReactNode
}

export function ScreenHeader({ title, subtitle, badge, actions }: ScreenHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mb-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <motion.h1
            className="font-display gradient-text-animated text-3xl font-bold tracking-tight"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              className="mt-1 text-sm text-tg-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
        {(actions || badge) && (
          <motion.div
            className="flex shrink-0 items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 400 }}
          >
            {actions}
            {badge}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
