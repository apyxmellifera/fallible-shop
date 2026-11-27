// src/features/checkout/components/ReviewStep.tsx

import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui'
import { OrderReview } from '@/features/orders/components'
import type { Address } from '@/features/user-account'
import type { ShippingMethod } from '../types/checkout.types'
import type { CartItem } from '@/features/cart/types/cart.types'

interface ReviewStepProps {
  items: CartItem[]
  subtotal: number
  tax: number
  discount: number
  couponCode?: string
  shippingAddress: Address
  shippingMethod: ShippingMethod
  paymentMethod: 'card' | 'paypal' | 'cod'
  onPlaceOrder: () => Promise<void>
  onBack: () => void
  isProcessing?: boolean
}

const ReviewStep = ({
  items,
  subtotal,
  tax,
  discount,
  couponCode,
  shippingAddress,
  shippingMethod,
  paymentMethod,
  onPlaceOrder,
  onBack,
  isProcessing,
}: ReviewStepProps) => {
  return (
    <div className="space-y-6">
      <h2 className="text-primary mb-6">Review Order</h2>

      <OrderReview
        shippingAddress={shippingAddress}
        shippingMethod={shippingMethod}
        paymentMethod={paymentMethod}
        items={items}
        subtotal={subtotal}
        shipping={shippingMethod.price}
        tax={tax}
        discount={discount}
        couponCode={couponCode}
        total={subtotal + shippingMethod.price + tax - discount}
      />

      {/* Action Buttons */}
      <div className="space-y-4 mt-8">
        <Button
          variant="primary"
          size="lg"
          onClick={onPlaceOrder}
          disabled={isProcessing}
          className="w-full"
        >
          {isProcessing ? 'Processing...' : 'Place Order'}
        </Button>

        <Button variant="outline" onClick={onBack} className="w-full">
          <ChevronLeft className="h-4 w-4" />
          Back to Payment
        </Button>
      </div>
    </div>
  )
}

export default ReviewStep
