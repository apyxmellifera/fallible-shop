// src/features/checkout/components/ShippingStep.test.tsx

import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ShippingStep from './ShippingStep'

const baseProps = {
  shippingAddress: null,
  shippingMethod: null,
  onAddressSubmit: vi.fn(),
  onMethodSelect: vi.fn(),
  onNext: vi.fn(),
  cartSubtotal: 100,
}

describe('ShippingStep', () => {
  it('disables Continue to Payment until a shipping method is chosen', () => {
    render(<ShippingStep {...baseProps} />)

    expect(screen.getByRole('button', { name: /continue to payment/i })).toBeDisabled()
  })

  it('enables Continue to Payment when a shipping method is already selected', () => {
    render(
      <ShippingStep
        {...baseProps}
        shippingMethod={{
          id: 'free',
          name: 'Free Standard Shipping',
          description: '7-10 days',
          price: 0,
          estimatedDays: '7-10 days',
        } as never}
      />
    )

    expect(screen.getByRole('button', { name: /continue to payment/i })).toBeEnabled()
  })
})