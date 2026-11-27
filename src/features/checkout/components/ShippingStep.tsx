// src/features/checkout/components/ShippingStep.tsx

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui'
import { ShippingForm, ShippingMethodSelector } from '@/features/shipping/components'
import type { ShippingMethod } from '@/features/shipping/types'
import type { Address } from '@/features/user-account/types'

const SHIPPING_FORM_ID = 'shipping-form'

interface ShippingStepProps {
  shippingAddress: Address | null
  shippingMethod: ShippingMethod | null
  onAddressSubmit: (address: Address) => void
  onMethodSelect: (method: ShippingMethod) => void
  onNext: () => void
  cartSubtotal: number
}

const ShippingStep = ({
  shippingAddress,
  shippingMethod,
  onAddressSubmit,
  onMethodSelect,
  onNext,
  cartSubtotal,
}: ShippingStepProps) => {
  const [isSaving, setIsSaving] = useState(false)

  // One action for the whole step: save the address, then move to payment.
  const handleAddressSubmit = async (address: Address) => {
    setIsSaving(true)
    try {
      // Simulated save. Replace with the API call when Laravel is ready.
      await new Promise((resolve) => setTimeout(resolve, 800))
      onAddressSubmit(address)
      onNext()
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-primary mb-6">Shipping Information</h2>
        <ShippingForm
          formId={SHIPPING_FORM_ID}
          onSubmit={handleAddressSubmit}
          initialData={shippingAddress}
        />
      </div>

      <div className="mt-8">
        <ShippingMethodSelector
          selectedMethod={shippingMethod}
          onSelectMethod={onMethodSelect}
          cartSubtotal={cartSubtotal}
        />
      </div>

      <Button
        type="submit"
        form={SHIPPING_FORM_ID}
        variant="primary"
        size="lg"
        className="w-full"
        disabled={isSaving || !shippingMethod}
      >
        {isSaving ? 'Saving address...' : 'Continue to Payment'}
        {!isSaving && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
      </Button>
    </div>
  )
}

export default ShippingStep