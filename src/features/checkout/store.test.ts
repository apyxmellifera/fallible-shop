import { beforeEach, describe, expect, it } from 'vitest'
import { useCheckoutStore } from './store'
import type { Address } from '@/features/user-account/types/address.types'
import type { ShippingMethod } from './types/checkout.types'

const address: Address = {
  id: 'address-1',
  firstName: 'Test',
  lastName: 'Customer',
  fullName: 'Test Customer',
  email: 'test@example.com',
  phone: '555-0100',
  addressLine1: '1 Test Street',
  city: 'Lagos',
  state: 'Lagos',
  postalCode: '100001',
  country: 'Nigeria',
  isDefault: true,
}

const shippingMethod: ShippingMethod = {
  id: 'standard',
  name: 'Standard Shipping',
  description: 'Standard delivery',
  price: 5.99,
  estimatedDays: '5-7 days',
}

describe('checkout store persistence', () => {
  beforeEach(() => {
    localStorage.clear()
    useCheckoutStore.getState().resetCheckout()
    localStorage.clear()
  })

  it('does not persist card details to localStorage', () => {
    useCheckoutStore.getState().setCardDetails({
      cardNumber: '4111111111111111',
      cardName: 'Test Customer',
      expiryDate: '12/30',
      cvv: '123',
    })

    const persisted = JSON.parse(localStorage.getItem('checkout-state') ?? '{}')
    expect(persisted.state).not.toHaveProperty('cardDetails')
  })

  it('persists step, shipping address, shipping method, and payment method', () => {
    const checkout = useCheckoutStore.getState()
    checkout.setStep('review')
    checkout.setShippingAddress(address)
    checkout.setShippingMethod(shippingMethod)
    checkout.setPaymentMethod('card')

    const persisted = JSON.parse(localStorage.getItem('checkout-state') ?? '{}')
    expect(persisted.state).toMatchObject({
      step: 'review',
      shippingAddress: address,
      shippingMethod,
      paymentMethod: 'card',
    })
  })

  it('restores the initial state when resetCheckout is called', () => {
    const checkout = useCheckoutStore.getState()
    checkout.setStep('payment')
    checkout.setShippingAddress(address)
    checkout.setShippingMethod(shippingMethod)
    checkout.setPaymentMethod('paypal')
    checkout.setCardDetails({
      cardNumber: '4111111111111111',
      cardName: 'Test Customer',
      expiryDate: '12/30',
      cvv: '123',
    })

    useCheckoutStore.getState().resetCheckout()

    expect(useCheckoutStore.getState()).toMatchObject({
      step: 'shipping',
      shippingAddress: null,
      billingAddress: null,
      useSameAddress: true,
      shippingMethod: null,
      paymentMethod: null,
      cardDetails: null,
    })
  })
})
