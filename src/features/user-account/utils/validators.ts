// src/features/user-account/utils/validators.ts

import { z } from 'zod'
import { AUTH_VALIDATION_RULES, AUTH_VALIDATION_MESSAGES } from '@/features/auth/constants'
import { USER_ACCOUNT_VALIDATION_RULES, USER_ACCOUNT_VALIDATION_MESSAGES } from '../constants'

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.FIRST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
  lastName: z
    .string()
    .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
  email: z.email(AUTH_VALIDATION_MESSAGES.INVALID_EMAIL),
  phone: z.string().optional(),
})

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password required'),
    newPassword: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_SHORT(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH))
      .max(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_LONG(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH)),
    confirmPassword: z.string().min(1, AUTH_VALIDATION_MESSAGES.CONFIRM_PASSWORD_REQUIRED),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: AUTH_VALIDATION_MESSAGES.PASSWORD_MISMATCH,
    path: ['confirmPassword'],
  })

export const createAddressSchema = z.object({
  firstName: z
    .string()
    .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.FIRST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
  lastName: z
    .string()
    .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
  email: z.string().email(AUTH_VALIDATION_MESSAGES.INVALID_EMAIL),
  phone: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_PHONE_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.PHONE_INVALID),
  addressLine1: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_STREET_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.ADDRESS_REQUIRED),
  addressLine2: z.string().optional(),
  city: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_CITY_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.CITY_REQUIRED),
  state: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_STATE_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.STATE_REQUIRED),
  postalCode: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_POSTAL_CODE_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.POSTAL_CODE_REQUIRED),
  country: z.string().min(USER_ACCOUNT_VALIDATION_RULES.MIN_COUNTRY_LENGTH, USER_ACCOUNT_VALIDATION_MESSAGES.COUNTRY_REQUIRED),
})

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>
export type CreateAddressFormData = z.infer<typeof createAddressSchema>