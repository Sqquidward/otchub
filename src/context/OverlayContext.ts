import { createContext } from 'react'
import type { OverlayView } from '../types'

export interface OverlayContextValue {
  overlay: OverlayView
  openTrader: (traderId: string) => void
  openPostAd: () => void
  openNotifications: () => void
  closeOverlay: () => void
}

export const OverlayContext = createContext<OverlayContextValue | null>(null)
