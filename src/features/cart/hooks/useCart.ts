// src/features/cart/hooks/useCart.ts

import { useCartStore } from '../store'
import type { Product } from '@/features/products/types'
import type { ID } from '@/types'
import toast from 'react-hot-toast'

export const useCart = () => {
  const {
    items,
    itemCount,
    subtotal,
    tax,
    shipping,
    discount,
    total,
    couponCode,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemQuantity,
    isInCart,
    applyCoupon,
    removeCoupon,
  } = useCartStore()

  // Add to cart with toast notification.
  // A fixed id per product makes repeated clicks replace the existing toast
  // instead of stacking new ones.
  const addToCart = (product: Product, quantity = 1) => {
    addItem(product, quantity)
    toast.success(`Added ${product.name} to cart!`, {
      id: `add-to-cart-${product.id}`,
      icon: '🛒',
      duration: 2000,
    })
  }

  // Remove from cart with toast notification
  const removeFromCart = (itemId: ID, productName?: string) => {
    removeItem(itemId)
    if (productName) {
      toast.success(`Removed ${productName} from cart`, {
        id: `remove-from-cart-${itemId}`,
        icon: '🗑️',
        duration: 2000,
      })
    }
  }

  // Update quantity with validation
  const changeQuantity = (itemId: ID, quantity: number) => {
    if (quantity < 1) {
      removeItem(itemId)
      return
    }
    updateQuantity(itemId, quantity)
  }

  // Clear the cart without a toast (used after a completed order)
  const clearCartSilently = () => {
    clearCart()
  }

  // Clear the cart with a toast (used by a user-facing "Clear cart" button)
  const clearCartWithConfirmation = () => {
    if (items.length === 0) return

    clearCart()
    toast.success('Cart cleared', {
      id: 'cart-cleared',
      icon: '🗑️',
      duration: 2000,
    })
  }

  return {
    // State
    items,
    itemCount,
    subtotal,
    tax,
    shipping,
    discount,
    total,
    couponCode,
    isEmpty: items.length === 0,
    hasItems: items.length > 0,

    // Actions
    addToCart,
    removeFromCart,
    changeQuantity,
    clearCart: clearCartSilently,
    clearCartWithToast: clearCartWithConfirmation,
    getItemQuantity,
    isInCart,
    applyCoupon,
    removeCoupon,
  }
}