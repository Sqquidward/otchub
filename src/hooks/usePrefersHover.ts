import { useEffect, useState } from 'react'

export function usePrefersHover() {
  const [prefersHover, setPrefersHover] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setPrefersHover(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setPrefersHover(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return prefersHover
}
