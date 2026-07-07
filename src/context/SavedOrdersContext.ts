import { createContext } from 'react'

export interface SavedOrdersContextValue {
  savedIds: Set<string>
  isSaved: (id: string) => boolean
  toggleSaved: (id: string) => boolean
  savedCount: number
}

export const SavedOrdersContext = createContext<SavedOrdersContextValue | null>(null)
