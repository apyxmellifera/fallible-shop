import { describe, expect, it } from 'vitest'
import { cardSchema } from './validators'

const validCard = {
  cardNumber: '4111111111111111',
  cardName: 'Test User',
  expiryDate: '12/30',
  cvv: '123',
}

describe('cardSchema', () => {
  it('accepts valid card details', () => {
    expect(cardSchema.safeParse(validCard).success).toBe(true)
  })

  it('rejects card numbers shorter than 13 digits', () => {
    expect(cardSchema.safeParse({ ...validCard, cardNumber: '123456789012' }).success).toBe(false)
  })

  it('rejects card numbers containing non-digits', () => {
    expect(cardSchema.safeParse({ ...validCard, cardNumber: '4111abcd11111111' }).success).toBe(false)
  })

  it('requires expiry dates in MM/YY format', () => {
    expect(cardSchema.safeParse({ ...validCard, expiryDate: '1/30' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, expiryDate: '13/30' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, expiryDate: '12/30' }).success).toBe(true)
  })

  it('requires a 3- or 4-digit CVV', () => {
    expect(cardSchema.safeParse({ ...validCard, cvv: '12' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, cvv: '12345' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, cvv: '12a' }).success).toBe(false)
    expect(cardSchema.safeParse({ ...validCard, cvv: '1234' }).success).toBe(true)
  })
})
