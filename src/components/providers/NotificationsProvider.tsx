import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { mockNotifications } from '../../data/mock'
import { NotificationsContext } from '../../context/NotificationsContext'
import type { AppNotification } from '../../types'

let notifId = 100

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>(mockNotifications)

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

  const markRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const addNotification = useCallback(
    (n: Omit<AppNotification, 'id' | 'read' | 'createdAt'>) => {
      const item: AppNotification = {
        ...n,
        id: `n${++notifId}`,
        read: false,
        createdAt: new Date().toISOString(),
      }
      setNotifications((prev) => [item, ...prev])
    },
    [],
  )

  return (
    <NotificationsContext.Provider
      value={{ notifications, unreadCount, markRead, markAllRead, addNotification }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}
