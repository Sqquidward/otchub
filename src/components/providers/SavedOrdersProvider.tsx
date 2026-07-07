import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { SavedOrdersContext } from '../../context/SavedOrdersContext'

const STORAGE_KEY = 'otchub-saved-orders'

function loadSaved(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

function persistSaved(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // ignore
  }
}

export function SavedOrdersProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(loadSaved()))

  useEffect(() => {
    persistSaved([...savedIds])
  }, [savedIds])

  const isSaved = useCallback((id: string) => savedIds.has(id), [savedIds])

  const toggleSaved = useCallback((id: string) => {
    const willSave = !savedIds.has(id)
    setSavedIds((prev) => {
      const next = new Set(prev)
      if (willSave) next.add(id)
      else next.delete(id)
      return next
    })
    return willSave
  }, [savedIds])

  return (
    <SavedOrdersContext.Provider
      value={{ savedIds, isSaved, toggleSaved, savedCount: savedIds.size }}
    >
      {children}
    </SavedOrdersContext.Provider>
  )
}
