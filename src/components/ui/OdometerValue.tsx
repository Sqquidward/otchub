import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '../../lib/utils'

interface OdometerValueProps {
  value: string
  className?: string
}

export function OdometerValue({ value, className }: OdometerValueProps) {
  const chars = useMemo(() => value.split(''), [value])

  return (
    <span className={cn('inline-flex items-center justify-center', className)} aria-live="polite">
      {chars.map((char, index) => (
        <span key={`${index}-${char}`} className="relative inline-block overflow-hidden">
          <AnimatePresence mode="sync" initial={false}>
            <motion.span
              key={char}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className="inline-block"
            >
              {char}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  )
}
