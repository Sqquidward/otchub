import { useCallback, useState, type ReactNode } from 'react'
import { mockOrders } from '../../data/mock'
import { OrdersContext } from '../../context/OrdersContext'
import type { Order } from '../../types'

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(mockOrders)

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev])
  }, [])

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  )
}
