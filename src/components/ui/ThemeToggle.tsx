import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../components/providers/ThemeProvider'
import { cn } from '../../lib/utils'

export function ThemeToggle() {
  const { toggleTheme, isLight } = useTheme()

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      className={cn(
        'relative shrink-0 flex h-10 w-[4.5rem] items-center rounded-full border border-border-subtle p-1',
        'bg-surface-elevated shadow-sm',
      )}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
        className={cn(
          'absolute h-8 w-8 rounded-full bg-tg-button shadow-md',
          isLight ? 'left-1' : 'left-[calc(100%-2.25rem)]',
        )}
      />
      <div className="relative z-10 flex w-full items-center justify-between px-2">
        <Sun size={14} className={cn('transition-colors', isLight ? 'text-white' : 'text-tg-hint')} />
        <Moon size={14} className={cn('transition-colors', !isLight ? 'text-white' : 'text-tg-hint')} />
      </div>
    </motion.button>
  )
}
