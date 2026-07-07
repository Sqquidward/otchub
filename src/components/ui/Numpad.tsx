import { motion } from 'framer-motion'
import { Delete } from 'lucide-react'
import { hapticLight, hapticSelection } from '../../lib/telegram'
import { cn } from '../../lib/utils'

interface NumpadProps {
  value: string
  onChange: (value: string) => void
  className?: string
}

const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'] as const

export function Numpad({ value, onChange, className }: NumpadProps) {
  const handleKey = (key: (typeof keys)[number]) => {
    if (key === 'back') {
      hapticSelection()
      onChange(value.slice(0, -1) || '')
      return
    }

    hapticLight()

    if (key === '.') {
      if (value.includes('.')) return
      onChange(value ? `${value}.` : '0.')
      return
    }

    if (value === '0') {
      onChange(key)
      return
    }

    onChange(`${value}${key}`)
  }

  return (
    <div className={cn('grid grid-cols-3 gap-2', className)}>
      {keys.map((key) => (
        <motion.button
          key={key}
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => handleKey(key)}
          className={cn(
            'flex h-12 items-center justify-center rounded-2xl border border-border-subtle bg-surface text-lg font-semibold text-tg-text',
            key === 'back' && 'text-tg-hint',
          )}
        >
          {key === 'back' ? <Delete size={20} /> : key}
        </motion.button>
      ))}
    </div>
  )
}
