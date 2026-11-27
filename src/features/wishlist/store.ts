import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/utils' 
import type { ID } from '@/types'
import type { Product } from '@/features/products'

interface WishlistStore {
  items: Product[]
  
  // Actions
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: ID) => void
  clearWishlist: () => void
  isInWishlist: (productId: ID) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addToWishlist: (product) => {
          const { items } = get()
          
          // Check if product already in wishlist
          if (items.some((item) => item.id === product.id)) {
            return
          }

          set({ items: [...items, product] })
        },  

        removeFromWishlist: (productId) => {
          set((state) => ({
            items: state.items.filter((item) => item.id !== productId),
          }))
        },

        clearWishlist: () => {
          set({ items: [] })
        },

        isInWishlist: (productId) => {
          const { items } = get()
          return items.some((item) => item.id === productId)
        },
      }),
      {
        name: STORAGE_KEYS.WISHLIST, 
        version: 1,
      }
    ),
    { name: 'WishlistStore' }
  )
)