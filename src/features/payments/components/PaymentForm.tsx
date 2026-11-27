// src/features/checkout/components/PaymentForm.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreditCard, Wallet, Banknote, Eye, EyeOff } from 'lucide-react'
import { Button, Input } from '@/components/ui'
import type { CardDetails } from '../types/payment.types'

export type PaymentMethod = 'card' | 'paypal' | 'cod'

const cardSchema = z.object({
  cardNumber: z
    .string()
    .min(13, 'Card number must be at least 13 digits')
    .max(19, 'Card number must be at most 19 digits')
    .regex(/^\d+$/, 'Card number must contain only digits'),
  cardName: z.string().min(3, 'Name on card is required'),
  expiryDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry date must be in MM/YY format'),
  cvv: z
    .string()
    .min(3, 'CVV must be 3 digits')
    .max(4, 'CVV must be 3-4 digits')
    .regex(/^\d+$/, 'CVV must contain only digits'),
})

type CardFormData = z.infer<typeof cardSchema>

interface PaymentFormProps {
  /** The method already chosen in checkout, so going back shows the same selection. */
  initialMethod?: PaymentMethod
  onSubmit: (paymentMethod: PaymentMethod, cardDetails?: CardDetails) => void
}

const methodButtonClass = (selected: boolean) =>
  `w-full text-left p-4 rounded-lg border-2 transition-all ${
    selected
      ? 'border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/20'
      : 'border-primary hover:border-blue-400 dark:hover:border-blue-500'
  }`

const PaymentForm = ({ initialMethod, onSubmit }: PaymentFormProps) => {
  // Start from the method already chosen in checkout, not always card
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(initialMethod ?? 'card')
  const [showCardNumber, setShowCardNumber] = useState(false)
  const [showCVV, setShowCVV] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
  })

  // Card validation only runs here, when the card form is mounted
  const handleFormSubmit = (data: CardFormData) => {
    onSubmit('card', data)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-primary">Payment Method</h3>

      {/* Payment method selection */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setPaymentMethod('card')}
          aria-pressed={paymentMethod === 'card'}
          className={methodButtonClass(paymentMethod === 'card')}
        >
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-secondary" aria-hidden="true" />
            <div>
              <h4 className="font-medium text-primary">Credit / Debit Card</h4>
              <p className="text-sm text-tertiary">Pay securely with your card</p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('paypal')}
          aria-pressed={paymentMethod === 'paypal'}
          className={methodButtonClass(paymentMethod === 'paypal')}
        >
          <div className="flex items-center gap-3">
            <Wallet className="h-6 w-6 text-secondary" aria-hidden="true" />
            <div>
              <h4 className="font-medium text-primary">PayPal</h4>
              <p className="text-sm text-tertiary">Pay with your PayPal account</p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('cod')}
          aria-pressed={paymentMethod === 'cod'}
          className={methodButtonClass(paymentMethod === 'cod')}
        >
          <div className="flex items-center gap-3">
            <Banknote className="h-6 w-6 text-secondary" aria-hidden="true" />
            <div>
              <h4 className="font-medium text-primary">Cash on Delivery</h4>
              <p className="text-sm text-tertiary">Pay when you receive your order</p>
            </div>
          </div>
        </button>
      </div>

      {/* Card form: mounted only for card, so its fields are never validated otherwise */}
      {paymentMethod === 'card' && (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 mt-6">
          <div className="relative">
            <Input
              id="cardNumber"
              label="Card Number"
              required
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              type={showCardNumber ? 'text' : 'password'}
              error={errors.cardNumber?.message}
              className="pr-10"
              {...register('cardNumber')}
            />
            <button
              type="button"
              onClick={() => setShowCardNumber(!showCardNumber)}
              className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
              aria-label={showCardNumber ? 'Hide card number' : 'Show card number'}
            >
              {showCardNumber ? (
                <EyeOff className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Eye className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <Input
            id="cardName"
            label="Name on Card"
            required
            placeholder="John Doe"
            error={errors.cardName?.message}
            {...register('cardName')}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              id="expiryDate"
              label="Expiry Date"
              required
              placeholder="MM/YY"
              maxLength={5}
              error={errors.expiryDate?.message}
              {...register('expiryDate')}
            />

            <div className="relative">
              <Input
                id="cvv"
                label="CVV"
                required
                placeholder="123"
                maxLength={4}
                type={showCVV ? 'text' : 'password'}
                error={errors.cvv?.message}
                className="pr-10"
                {...register('cvv')}
              />
              <button
                type="button"
                onClick={() => setShowCVV(!showCVV)}
                className="absolute right-3 top-10 text-tertiary hover:text-secondary transition-colors"
                aria-label={showCVV ? 'Hide CVV' : 'Show CVV'}
              >
                {showCVV ? (
                  <EyeOff className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Eye className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
            Continue to Review Order
          </Button>
        </form>
      )}

      {/* PayPal and COD need no card data */}
      {paymentMethod !== 'card' && (
        <Button onClick={() => onSubmit(paymentMethod)} variant="primary" size="lg" className="w-full">
          Continue to Review Order
        </Button>
      )}
    </div>
  )
}

export default PaymentForm