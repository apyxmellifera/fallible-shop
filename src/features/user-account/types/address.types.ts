// src/features/user-account/types/address.types.ts

import type { ID } from '@/types/common.types'

export interface Address {
  id?: ID
  firstName: string
  lastName: string
  fullName?: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault?: boolean
}

export interface CreateAddressData {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface UpdateAddressData extends CreateAddressData {
  id: ID
}