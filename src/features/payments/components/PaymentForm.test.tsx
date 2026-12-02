// src/features/payments/components/PaymentForm.test.tsx

import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import PaymentForm from './PaymentForm'

type CardField = 'cardNumber' | 'cardName' | 'expiryDate' | 'cvv'

const fillCardForm = async (
  user: ReturnType<typeof userEvent.setup>,
  overrides: Partial<Record<CardField, string>> = {}
) => {
  const values: Record<CardField, string> = {
    cardNumber: '4111111111111111',
    cardName: 'John Doe',
    expiryDate: '12/30',
    cvv: '123',
    ...overrides,
  }

  // Anchored to the start of the label so the "Show ..." toggle buttons don't match
  await user.type(screen.getByLabelText(/^card number/i), values.cardNumber)
  await user.type(screen.getByLabelText(/^name on card/i), values.cardName)
  await user.type(screen.getByLabelText(/^expiry date/i), values.expiryDate)
  await user.type(screen.getByLabelText(/^cvv/i), values.cvv)
}

describe('PaymentForm', () => {
  it('shows a validation error and does not submit an invalid card number', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<PaymentForm onSubmit={onSubmit} />)

    await fillCardForm(user, { cardNumber: '1234567890' })
    await user.click(screen.getByRole('button', { name: /continue to review order/i }))

    expect(
      await screen.findByText('Card number must be at least 13 digits')
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits card details when the card form is valid', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<PaymentForm onSubmit={onSubmit} />)

    await fillCardForm(user)
    await user.click(screen.getByRole('button', { name: /continue to review order/i }))

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
    expect(onSubmit).toHaveBeenCalledWith(
      'card',
      expect.objectContaining({
        cardNumber: '4111111111111111',
        cardName: 'John Doe',
        expiryDate: '12/30',
        cvv: '123',
      })
    )
  })

  it('submits cash on delivery without requiring card fields', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<PaymentForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /cash on delivery/i }))
    expect(screen.queryByLabelText(/^card number/i)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /continue to review order/i }))

    expect(onSubmit).toHaveBeenCalledWith('cod')
  })
})