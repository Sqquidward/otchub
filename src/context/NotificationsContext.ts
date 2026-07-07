import { createContext } from 'react'
import type { AppNotification } from '../types'

export interface NotificationsContextValue {
  notifications: AppNotification[]
  unreadCount: number
  markRead: (id: string) => void
  markAllRead: () => void
  addNotification: (n: Omit<AppNotification, 'id' | 'read' | 'createdAt'>) => void
}

export const NotificationsContext = createContext<NotificationsContextValue | null>(null)
