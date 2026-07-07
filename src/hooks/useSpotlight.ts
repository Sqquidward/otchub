import type { PointerEvent } from 'react'
import { useCallback, useRef } from 'react'

export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  const updatePosition = useCallback((clientX: number, clientY: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 100
    const y = ((clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--spotlight-x', `${x}%`)
    el.style.setProperty('--spotlight-y', `${y}%`)
    el.style.setProperty('--spotlight-opacity', '1')
  }, [])

  const onPointerMove = useCallback(
    (e: PointerEvent<T>) => updatePosition(e.clientX, e.clientY),
    [updatePosition],
  )

  const onPointerEnter = useCallback(
    (e: PointerEvent<T>) => updatePosition(e.clientX, e.clientY),
    [updatePosition],
  )

  const onPointerLeave = useCallback(() => {
    ref.current?.style.setProperty('--spotlight-opacity', '0')
  }, [])

  return { ref, onPointerMove, onPointerEnter, onPointerLeave }
}
