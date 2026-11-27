// src/features/checkout/components/ShippingMethodSelector.tsx

import { Check } from 'lucide-react'
import type { ShippingMethod } from '../types'
import { SHIPPING_METHODS } from '@/features/checkout/constants'

interface ShippingMethodSelectorProps {
  selectedMethod: ShippingMethod | null
  onSelectMethod: (method: ShippingMethod) => void
  cartSubtotal: number
}

const ShippingMethodSelector = ({
  selectedMethod,
  onSelectMethod,
  cartSubtotal,
}: ShippingMethodSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-primary">Select Shipping Method</h3>

      <div className="space-y-3">
        {SHIPPING_METHODS.map((method) => {
          const isDisabled = method.id === 'free' && cartSubtotal < 50
          const isSelected = selectedMethod?.id === method.id

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => !isDisabled && onSelectMethod(method)}
              disabled={isDisabled}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : isDisabled
                  ? 'border-primary bg-gray-50 dark:bg-gray-800/50 opacity-60 cursor-not-allowed'
                  : 'border-primary hover:border-blue-400 dark:hover:border-blue-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-primary">{method.name}</h4>
                    {isSelected && (
                      <Check className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                    )}
                  </div>
                  <p className="text-sm text-secondary mt-1">{method.description}</p>
                  <p className="text-sm text-tertiary mt-1">
                    Estimated delivery: {method.estimatedDays}
                  </p>
                  {isDisabled && (
                    <p className="text-sm text-red-600 dark:text-red-500 mt-2">
                      Available for orders over $50
                    </p>
                  )}
                </div>
                <div className="ml-4">
                  <p className="text-lg font-semibold text-primary">
                    {method.price === 0 ? 'FREE' : `$${method.price.toFixed(2)}`}
                  </p>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ShippingMethodSelector
