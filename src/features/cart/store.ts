import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/utils'
import type { Product } from '@/features/products/types'
import type { Cart, CartItem } from '@/features/cart/types/cart.types'
import { mockCoupons } from './mockCoupons'
import type { ID } from '@/types'

interface CartStore extends Cart {
  addItem: (product: Product, quantity: number) => void
  removeItem: (itemId: ID) => void
  updateQuantity: (itemId: string | number, quantity: number) => void
  clearCart: () => void
  getItemQuantity: (itemId: ID) => number
  isInCart: (itemId: ID) => boolean
  applyCoupon: (code: string) => boolean
  removeCoupon: () => void
}


export const calculateCart = (items: CartItem[], couponCode?: string) => {
  if (items.length === 0) {
    return { itemCount: 0, subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 }
  }

  // Step 1: Calculate subtotal
  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0)
  
  // Step 2: Calculate tax (8% on subtotal)
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  
  // Step 3: Calculate shipping
  const shipping = subtotal >= 50 ? 0 : 5.99
  
  // Step 4: Calculate discount (AFTER subtotal, tax, shipping)
  let discount = 0
  if (couponCode) {
    const coupon = mockCoupons.find(
      (c) => c.code.toUpperCase() === couponCode.toUpperCase() && c.isActive
    )
    
    if (coupon && (!coupon.minOrderAmount || subtotal >= coupon.minOrderAmount)) {
      if (coupon.discountType === 'percentage') {
        discount = (subtotal * coupon.discountValue) / 100
      } else {
        discount = coupon.discountValue
      }
      
      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount)
      }
      
      discount = Math.round(discount * 100) / 100
    }
  }
  
  // Step 5: Calculate total (subtotal + tax + shipping - discount)
  const total = Math.round((subtotal + tax + shipping - discount) * 100) / 100
  const itemCount = items.length

  return { itemCount, subtotal, tax, shipping, discount, total }
}

export const useCartStore = create<CartStore>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        itemCount: 0,
        subtotal: 0,
        tax: 0,
        shipping: 0,
        discount: 0,
        total: 0,
        couponCode: undefined,

        addItem: (product: Product, quantity: number) => {
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.product.id === product.id
            )

            let newItems: CartItem[]

            if (existingItem) {
              newItems = state.items.map((item) =>
                item.product.id === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                      subtotal: item.price * (item.quantity + quantity),
                    }
                  : item
              )
            } else {
              const subtotal = product.price * quantity
              newItems = [
                ...state.items,
                {
                  id: `${product.id}-${Date.now()}`,
                  product,
                  quantity,
                  price: product.price,
                  subtotal,
                },
              ]
            }

            const values = calculateCart(newItems, state.couponCode)

            return {
              items: newItems,
              ...values,
            }
          })
        },

        removeItem: (itemId: ID) => {
          set((state) => {
            const newItems = state.items.filter((item) => item.id !== itemId)
            const values = calculateCart(newItems, state.couponCode)

            return {
              items: newItems,
              ...values,
            }
          })
        },

        updateQuantity: (itemId: ID, quantity: number) => {
          set((state) => {
            const newItems = state.items.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    quantity,
                    subtotal: item.price * quantity,
                  }
                : item
            )

            const values = calculateCart(newItems, state.couponCode)

            return {
              items: newItems,
              ...values,
            }
          })
        },

        clearCart: () => {
          set({
            items: [],
            itemCount: 0,
            subtotal: 0,
            tax: 0,
            shipping: 0,
            discount: 0,
            total: 0,
            couponCode: undefined,
          })
        },

        getItemQuantity: (itemId: ID) => {
          const item = get().items.find((item) => item.id === itemId)
          return item?.quantity || 0
        },

        isInCart: (itemId: ID) => {
          return get().items.some((item) => item.id === itemId)
        },

        applyCoupon: (code: string) => {
          const state = get()
          const coupon = mockCoupons.find(
            (c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive
          )

          if (!coupon) {
            return false
          }

          if (coupon.minOrderAmount && state.subtotal < coupon.minOrderAmount) {
            return false
          }

          set((state) => {
            const values = calculateCart(state.items, coupon.code)
            return {
              ...values,
              couponCode: coupon.code,
            }
          })

          return true
        },

        removeCoupon: () => {
          set((state) => {
            const values = calculateCart(state.items, undefined)
            return {
              ...values,
              couponCode: undefined,
            }
          })
        },
      }),
      {
        name: STORAGE_KEYS.CART,
        version: 1,
      }
    ),
    { name: 'CartStore' }
  )
)
