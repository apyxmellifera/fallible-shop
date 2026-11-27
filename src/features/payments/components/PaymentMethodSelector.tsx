import { Check } from 'lucide-react'
import type { ShippingMethod } from '@/features/shipping/types'
import { SHIPPING_METHODS } from  '@/features/checkout/constants'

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
      <h3 className="text-gray-900">Select Shipping Method</h3>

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
                  ? 'border-blue-600 bg-blue-50'
                  : isDisabled
                  ? 'border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">{method.name}</h4>
                    {isSelected && <Check className="h-5 w-5 text-blue-600" />}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{method.description}</p>
                  <p className="text-sm text-gray-500 mt-1">Estimated delivery: {method.estimatedDays}</p>
                  {isDisabled && (
                    <p className="text-sm text-red-600 mt-2">
                      Available for orders over $50
                    </p>
                  )}
                </div>
                <div className="ml-4">
                  <p className="text-lg font-semibold text-gray-900">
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
