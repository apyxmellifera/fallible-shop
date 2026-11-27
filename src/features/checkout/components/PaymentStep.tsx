// src/features/checkout/components/PaymentStep.tsx

import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui'
import { PaymentForm } from '@/features/payments/components'
import type { PaymentMethod } from '@/features/orders/types/order.types'
import type { ShippingMethod } from '../types/checkout.types'
import type { CardDetails } from '@/features/payments/types/payment.types'

interface PaymentStepProps {
  shippingMethod: ShippingMethod | null
  /** The method already chosen in checkout. Restores the selection when returning to this step. */
  initialPaymentMethod?: PaymentMethod | null
  onPaymentSubmit: (method: PaymentMethod, details?: CardDetails) => void
  onBack: () => void
}

const PaymentStep = ({
  shippingMethod,
  initialPaymentMethod,
  onPaymentSubmit,
  onBack,
}: PaymentStepProps) => {
  return (
    <div className="space-y-6">
      <h2 className="text-primary mb-6">Payment & Shipping</h2>

      {shippingMethod && (
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
            Selected Shipping: {shippingMethod.name} - ${shippingMethod.price.toFixed(2)}
          </p>
        </div>
      )}

      <PaymentForm
        initialMethod={initialPaymentMethod ?? undefined}
        onSubmit={onPaymentSubmit}
      />

      <Button variant="outline" onClick={onBack} className="w-full">
        <ChevronLeft className="h-4 w-4 mr-2" aria-hidden="true" />
        Back to Shipping
      </Button>
    </div>
  )
}

export default PaymentStep