import { describe, expect, it } from 'vitest'
import { createAddressSchema } from './validators'

const validAddress = {
  firstName: 'Jordan',
  lastName: 'Taylor',
  email: 'jordan@example.com',
  phone: '5551234567',
  addressLine1: '123 Main Street',
  city: 'Springfield',
  state: 'Illinois',
  postalCode: '62701',
  country: 'United States',
}

describe('createAddressSchema', () => {
  it('accepts a complete address with all required fields', () => {
    expect(createAddressSchema.safeParse(validAddress).success).toBe(true)
  })

  it('requires all mandatory address fields', () => {
    expect(createAddressSchema.safeParse({}).success).toBe(false)
  })

  it('rejects an invalid email format', () => {
    expect(createAddressSchema.safeParse({ ...validAddress, email: 'not-an-email' }).success).toBe(false)
  })
})
