// src/features/checkout/components/ProgressSteps.tsx

import { Check } from 'lucide-react'
import type { CheckoutStep } from '../types/checkout.types'

interface ProgressStepsProps {
  currentStep: CheckoutStep
}

const ProgressSteps = ({ currentStep }: ProgressStepsProps) => {
  const steps: { key: CheckoutStep; label: string; number: number }[] = [
    { key: 'shipping', label: 'Shipping', number: 1 },
    { key: 'payment', label: 'Payment', number: 2 },
    { key: 'review', label: 'Review', number: 3 },
  ]

  const currentStepIndex = steps.findIndex((s) => s.key === currentStep)

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between max-w-3xl mx-auto">
        {steps.map((s, index) => (
          <div key={s.key} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  currentStepIndex > index
                    ? 'bg-green-600 dark:bg-green-500 text-white'
                    : currentStepIndex === index
                    ? 'bg-blue-600 dark:bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-secondary dark:text-gray-300'
                }`}
              >
                {currentStepIndex > index ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span>{s.number}</span>
                )}
              </div>
              <span
                className={`mt-2 text-sm font-medium hidden sm:block ${
                  currentStepIndex >= index ? 'text-primary' : 'text-tertiary'
                }`}
              >
                {s.label}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`h-1 flex-1 mx-2 rounded transition-colors ${
                  currentStepIndex > index
                    ? 'bg-green-600 dark:bg-green-500'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgressSteps