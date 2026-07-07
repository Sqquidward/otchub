import { useCallback, useState, type ReactNode } from 'react'
import { hapticLight } from '../../lib/telegram'
import { OverlayContext } from '../../context/OverlayContext'
import type { OverlayView } from '../../types'

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<OverlayView>(null)

  const openTrader = useCallback((traderId: string) => {
    hapticLight()
    setOverlay({ type: 'trader', traderId })
  }, [])

  const openPostAd = useCallback(() => {
    hapticLight()
    setOverlay({ type: 'postAd' })
  }, [])

  const openNotifications = useCallback(() => {
    hapticLight()
    setOverlay({ type: 'notifications' })
  }, [])

  const closeOverlay = useCallback(() => {
    setOverlay(null)
  }, [])

  return (
    <OverlayContext.Provider
      value={{ overlay, openTrader, openPostAd, openNotifications, closeOverlay }}
    >
      {children}
    </OverlayContext.Provider>
  )
}
