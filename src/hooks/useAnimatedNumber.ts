import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useMotionValueEvent } from 'framer-motion'

export function useAnimatedNumber(
  target: number,
  options?: { duration?: number; decimals?: number },
) {
  const { duration = 0.4, decimals = 2 } = options ?? {}
  const motionValue = useMotionValue(target)
  const [display, setDisplay] = useState(target)
  const frameRef = useRef(0)

  useMotionValueEvent(motionValue, 'change', () => {
    if (frameRef.current) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0
      setDisplay(motionValue.get())
    })
  })

  useEffect(() => {
    const controls = animate(motionValue, target, {
      duration,
      ease: 'easeOut',
    })
    return () => controls.stop()
  }, [target, duration, motionValue])

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(display)

  return formatted
}
