// src/features/wishlist/hooks/useWishlist.ts

import { useWishlistStore } from '../store'
import type { ID } from '@/types/common.types'
import type { Product } from '@/features/products'

export const useWishlist = () => {
  const {
    items,
    addToWishlist: addToWishlistStore,
    removeFromWishlist: removeFromWishlistStore,
    clearWishlist: clearWishlistStore,
    isInWishlist,
  } = useWishlistStore()

  const addToWishlist = (product: Product): boolean => {
    if (isInWishlist(product.id)) {
      return false // Already in wishlist
    }
    addToWishlistStore(product)
    return true // Now in wishlist
  }

  const removeFromWishlist = (productId: ID): boolean => {
    if (!isInWishlist(productId)) {
      return true // Already not in wishlist
    }
    removeFromWishlistStore(productId)
    return false // Now not in wishlist
  }

  const toggleWishlist = (product: Product): boolean => {
    if (isInWishlist(product.id)) {
      removeFromWishlistStore(product.id)
      return false // Now NOT in wishlist
    } else {
      addToWishlistStore(product)
      return true // Now IN wishlist
    }
  }

  const clearWishlist = (): boolean => {
    if (items.length === 0) {
      return false // Nothing to clear
    }
    clearWishlistStore()
    return true // Cleared successfully
  }

  return {
    items,
    itemCount: items.length,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    toggleWishlist,
    isInWishlist,
  }
}