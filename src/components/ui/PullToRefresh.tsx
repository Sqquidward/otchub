import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { hapticMedium } from '../../lib/telegram'

interface PullToRefreshProps {
  onRefresh: () => Promise<void>
  children: ReactNode
}

const PULL_ACTIVATE = 14
const PULL_THRESHOLD = 72

function findScrollParent(el: HTMLElement | null): HTMLElement | null {
  while (el) {
    const { overflowY } = getComputedStyle(el)
    if (overflowY === 'auto' || overflowY === 'scroll') return el
    el = el.parentElement
  }
  return null
}

export function PullToRefresh({ onRefresh, children }: PullToRefreshProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const y = useMotionValue(0)
  const [refreshing, setRefreshing] = useState(false)
  const refreshingRef = useRef(false)
  const onRefreshRef = useRef(onRefresh)
  const touchStartY = useRef(0)
  const scrollTopAtStart = useRef(0)
  const isPulling = useRef(false)

  const rotate = useTransform(y, [0, 80], [0, 360])
  const opacity = useTransform(y, [0, 40, 80], [0, 0.5, 1])

  useEffect(() => {
    onRefreshRef.current = onRefresh
  }, [onRefresh])

  useEffect(() => {
    refreshingRef.current = refreshing
  }, [refreshing])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scrollEl = findScrollParent(container) ?? container

    const resetPull = () => {
      isPulling.current = false
      animate(y, 0, { type: 'spring', stiffness: 400, damping: 30 })
    }

    const canPullToRefresh = () =>
      scrollTopAtStart.current <= 0 && scrollEl.scrollTop <= 0 && !refreshingRef.current

    const onTouchStart = (e: TouchEvent) => {
      if (refreshingRef.current) return
      scrollTopAtStart.current = scrollEl.scrollTop
      touchStartY.current = e.touches[0].clientY
      isPulling.current = false
    }

    const onTouchMove = (e: TouchEvent) => {
      if (refreshingRef.current) return

      if (scrollTopAtStart.current > 0 || scrollEl.scrollTop > 0) {
        if (isPulling.current) resetPull()
        return
      }

      const delta = e.touches[0].clientY - touchStartY.current
      if (delta <= 0) {
        if (isPulling.current) resetPull()
        return
      }

      if (delta < PULL_ACTIVATE) return

      isPulling.current = true
      e.preventDefault()
      y.set(Math.min(delta * 0.45, 100))
    }

    const onTouchEnd = async () => {
      const wasPulling = isPulling.current
      isPulling.current = false

      if (!wasPulling || !canPullToRefresh()) {
        animate(y, 0, { type: 'spring', stiffness: 400, damping: 30 })
        return
      }

      const current = y.get()
      animate(y, 0, { type: 'spring', stiffness: 400, damping: 30 })

      if (current > PULL_THRESHOLD) {
        refreshingRef.current = true
        setRefreshing(true)
        hapticMedium()
        try {
          await onRefreshRef.current()
        } finally {
          refreshingRef.current = false
          setRefreshing(false)
        }
      }
    }

    scrollEl.addEventListener('touchstart', onTouchStart, { passive: true })
    scrollEl.addEventListener('touchmove', onTouchMove, { passive: false })
    scrollEl.addEventListener('touchend', onTouchEnd)
    scrollEl.addEventListener('touchcancel', onTouchEnd)

    return () => {
      scrollEl.removeEventListener('touchstart', onTouchStart)
      scrollEl.removeEventListener('touchmove', onTouchMove)
      scrollEl.removeEventListener('touchend', onTouchEnd)
      scrollEl.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [y])

  return (
    <div ref={containerRef} className="relative">
      <motion.div
        className="pointer-events-none absolute inset-x-0 -top-2 z-10 flex justify-center"
        style={{ opacity }}
      >
        <motion.div style={{ rotate: refreshing ? undefined : rotate }}>
          <RefreshCw
            size={20}
            className={`text-tg-button ${refreshing ? 'animate-spin-slow' : ''}`}
          />
        </motion.div>
      </motion.div>

      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}
