import { useEffect } from 'react'
import { useNotifications } from './useNotifications'

interface Product {
  id: number
  name: string
  stock: number
  lowStockThreshold?: number
}

export const useStockMonitoring = (products: Product[]) => {
  const { notifyLowStock } = useNotifications()

  useEffect(() => {
    products.forEach((product) => {
      const threshold = product.lowStockThreshold || 10
      if (product.stock > 0 && product.stock <= threshold) {
        notifyLowStock(product.name, product.stock)
      }
    })
  }, [products, notifyLowStock])
}
