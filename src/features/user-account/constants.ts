// src/features/user-account/constants.ts

//  Address-specific validation rules (single source of truth)
export const USER_ACCOUNT_VALIDATION_RULES = {
  MIN_PHONE_LENGTH: 10,
  MIN_STREET_LENGTH: 5,
  MIN_CITY_LENGTH: 2,
  MIN_STATE_LENGTH: 2,
  MIN_POSTAL_CODE_LENGTH: 3,
  MIN_COUNTRY_LENGTH: 2,
} as const

//  Address-specific validation messages (ONLY unique to user-account)
export const USER_ACCOUNT_VALIDATION_MESSAGES = {
  PHONE_INVALID: 'Please enter a valid phone number',
  ADDRESS_REQUIRED: 'Street address is required',
  CITY_REQUIRED: 'City is required',
  STATE_REQUIRED: 'State/Province is required',
  POSTAL_CODE_REQUIRED: 'Postal code is required',
  COUNTRY_REQUIRED: 'Country is required',
} as const

export const USER_ACCOUNT_STORAGE_KEYS = {
  USER_PREFERENCES: 'userPreferences',
  USER_ADDRESSES: 'userAddresses',
  USER_AVATAR: 'userAvatar',
} as const

export const USER_ACCOUNT_MESSAGES = {
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  PASSWORD_CHANGE_FAILED: 'Failed to change password',
  ADDRESS_ADDED: 'Address added successfully',
  ADDRESS_UPDATED: 'Address updated successfully',
  ADDRESS_DELETED: 'Address deleted successfully',
  ADDRESS_SET_DEFAULT: 'Default address updated',
  PREFERENCES_UPDATED: 'Preferences updated successfully',
} as const