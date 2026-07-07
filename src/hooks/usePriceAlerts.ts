import { useCallback, useEffect, useState } from 'react'
import type { CryptoAsset, FiatCurrency, PriceAlert } from '../types'

const STORAGE_KEY = 'otchub-price-alerts'

function loadAlerts(): PriceAlert[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

let alertId = 0

export function usePriceAlerts() {
  const [alerts, setAlerts] = useState<PriceAlert[]>(loadAlerts)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts))
    } catch {
      // ignore
    }
  }, [alerts])

  const addAlert = useCallback(
    (asset: CryptoAsset, fiat: FiatCurrency, targetRate: number, direction: 'below' | 'above') => {
      const alert: PriceAlert = {
        id: `pa${++alertId}`,
        asset,
        fiat,
        targetRate,
        direction,
        createdAt: new Date().toISOString(),
      }
      setAlerts((prev) => [alert, ...prev])
      return alert
    },
    [],
  )

  const removeAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }, [])

  return { alerts, addAlert, removeAlert }
}
