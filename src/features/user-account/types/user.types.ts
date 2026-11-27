import type { ID } from '@/types/common.types'
import type { Address } from './address.types'

export type UserRole = 'admin' | 'customer' | 'guest'
export type AuthProvider = 'email' | 'google' | 'github'

export interface User {
  id: ID
  email: string
  firstName: string
  lastName: string
  fullName: string
  phone?: string
  avatar?: string
  addresses?: Address[]
  role: UserRole
  emailVerifiedAt?: string
  provider?: AuthProvider
  createdAt: string
  updatedAt: string
}

export interface AuthUser extends User {
  token: string
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  language: string
  currency: string
  emailNotifications: boolean
  smsNotifications: boolean
}

export interface UpdateProfileData {
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
}

export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}