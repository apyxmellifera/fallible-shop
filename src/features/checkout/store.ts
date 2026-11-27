// src/features/checkout/store.ts

import { create } from 'zustand'
import { devtools, persist, createJSONStorage } from 'zustand/middleware'
import type { CheckoutState, CheckoutStep, ShippingMethod } from './types/checkout.types'
import type { Address } from '@/features/user-account/types/address.types'
import type { CardDetails } from '@/features/payments/types/payment.types'

interface CheckoutStore extends CheckoutState {
  // Actions
  setStep: (step: CheckoutStep) => void
  setShippingAddress: (address: Address) => void
  setBillingAddress: (address: Address) => void
  toggleSameAddress: () => void
  setShippingMethod: (method: ShippingMethod) => void
  setPaymentMethod: (method: 'card' | 'paypal' | 'cod') => void
  setCardDetails: (details: CardDetails | null) => void
  resetCheckout: () => void
}

const initialState: CheckoutState = {
  step: 'shipping',
  shippingAddress: null,
  billingAddress: null,
  useSameAddress: true,
  shippingMethod: null,
  paymentMethod: null,
  cardDetails: null,
}

export const useCheckoutStore = create<CheckoutStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setStep: (step) => set({ step }),

        setShippingAddress: (address) => set({ shippingAddress: address }),

        setBillingAddress: (address) => set({ billingAddress: address }),

        toggleSameAddress: () =>
          set((state) => ({ useSameAddress: !state.useSameAddress })),

        setShippingMethod: (method) => set({ shippingMethod: method }),

        setPaymentMethod: (method) => set({ paymentMethod: method }),

        setCardDetails: (details) => set({ cardDetails: details }),

        resetCheckout: () => set(initialState),
      }),
      {
        name: 'checkout-state',
        storage: createJSONStorage(() => localStorage),
        
        partialize: (state) => ({
          step: state.step,
          shippingAddress: state.shippingAddress,
          billingAddress: state.billingAddress,
          useSameAddress: state.useSameAddress,
          shippingMethod: state.shippingMethod,
          paymentMethod: state.paymentMethod,
        }),
      }
    ),
    { name: 'checkout-store' }
  )
)