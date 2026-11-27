// src/types/user.types.ts

// import type { ID, Address } from '@/types/common.types'
import type { User } from '@/features/user-account/types'
export type UserRole = 'admin' | 'customer' | 'guest'
export type AuthProvider = 'email' | 'google' | 'github'


export interface AuthUser extends User {
  token: string
}

// Auth forms
export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface SignupData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  password: string
  passwordConfirmation: string
  agreeToTerms: boolean
}

export interface OAuthProfile {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  provider: AuthProvider
}

export interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface PasswordResetRequest {
  email: string
}

export interface PasswordReset {
  token: string
  password: string
  confirmPassword: string
}

export interface PasswordResetConfirm {
  email: string
  token: string
  password: string
  passwordConfirmation: string
}

export interface ChangePasswordData {
  currentPassword: string
  newPassword: string
  newPasswordConfirmation: string
}
 