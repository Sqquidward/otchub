import { motion } from 'framer-motion'
import { BookOpen, Calculator, Handshake, User } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '../../lib/utils'
import { hapticLight } from '../../lib/telegram'
import type { Tab } from '../../types'

interface BottomNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs: { id: Tab; label: string; icon: typeof BookOpen }[] = [
  { id: 'orderbook', label: 'Feed', icon: BookOpen },
  { id: 'deals', label: 'Deals', icon: Handshake },
  { id: 'calculator', label: 'Calc', icon: Calculator },
  { id: 'profile', label: 'Profile', icon: User },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const [wiggleTab, setWiggleTab] = useState<Tab | null>(null)

  useEffect(() => {
    setWiggleTab(activeTab)
    const timer = setTimeout(() => setWiggleTab(null), 500)
    return () => clearTimeout(timer)
  }, [activeTab])

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-2">
      <div
        className={cn(
          'glass-nav glass-nav-pill pointer-events-auto mx-auto flex max-w-lg items-center justify-center gap-0.5 rounded-3xl px-2 py-2',
        )}
      >
        {tabs.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id
          const shouldWiggle = wiggleTab === id

          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                if (id !== activeTab) {
                  hapticLight()
                  onTabChange(id)
                }
              }}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-1"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-x-0.5 -inset-y-0.5 rounded-2xl bg-tg-button/12"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div
                className={cn('relative z-10', shouldWiggle && 'animate-wiggle')}
                animate={{ scale: isActive ? 1.08 : 1, y: isActive ? -1 : 0 }}
                whileTap={{ scale: 0.85 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                <Icon
                  size={20}
                  fill={isActive ? 'currentColor' : 'none'}
                  className={cn(
                    'transition-colors duration-200',
                    isActive ? 'text-tg-button' : 'text-tg-hint',
                  )}
                  strokeWidth={isActive ? 0 : 1.8}
                />
              </motion.div>
              <motion.span
                className={cn(
                  'relative z-10 text-[9px] font-semibold tracking-wide transition-colors duration-200',
                  isActive ? 'text-tg-button' : 'text-tg-hint',
                )}
                animate={{ opacity: isActive ? 1 : 0.7 }}
              >
                {label}
              </motion.span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
