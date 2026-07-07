import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import type { Tab } from '../../types'

const TAB_ORDER: Tab[] = ['orderbook', 'deals', 'calculator', 'profile']

interface PageTransitionProps {
  tabKey: Tab
  children: ReactNode
}

export function PageTransition({ tabKey, children }: PageTransitionProps) {
  const prevIndex = useRef(TAB_ORDER.indexOf(tabKey))
  const currentIndex = TAB_ORDER.indexOf(tabKey)
  const direction = currentIndex >= prevIndex.current ? 1 : -1

  useEffect(() => {
    prevIndex.current = currentIndex
  }, [currentIndex])

  const pageVariants = {
    initial: { opacity: 0, x: direction * 28, y: 8, scale: 0.98 },
    animate: { opacity: 1, x: 0, y: 0, scale: 1 },
    exit: { opacity: 0, x: direction * -20, y: -6, scale: 0.99 },
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={tabKey}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex-1"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
