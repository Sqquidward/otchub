import { useContext } from 'react'
import { SavedOrdersContext } from '../context/SavedOrdersContext'

export function useSavedOrders() {
  const ctx = useContext(SavedOrdersContext)
  if (!ctx) throw new Error('useSavedOrders must be used within SavedOrdersProvider')
  return ctx
}
