import { z } from 'zod'
import { AUTH_VALIDATION_RULES, AUTH_VALIDATION_MESSAGES, AUTH_MESSAGES } from '../constants'

export const loginSchema = z.object({
  email: z.email(AUTH_VALIDATION_MESSAGES.INVALID_EMAIL),
  password: z
    .string()
    .min(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_SHORT(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH))
    .max(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_LONG(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH)),
  rememberMe: z.boolean().optional(),
})

export const signupSchema = z
  .object({
    email: z.email(AUTH_VALIDATION_MESSAGES.INVALID_EMAIL),
    firstName: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.FIRST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
    lastName: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH, AUTH_VALIDATION_MESSAGES.LAST_NAME_REQUIRED(AUTH_VALIDATION_RULES.MIN_NAME_LENGTH)),
    password: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_SHORT(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH))
      .max(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_LONG(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH)),
    passwordConfirmation: z.string().min(1, AUTH_VALIDATION_MESSAGES.CONFIRM_PASSWORD_REQUIRED),
    agreeToTerms: z.boolean().refine((val) => val === true, {
      message: AUTH_MESSAGES.AGREE,
    }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: AUTH_VALIDATION_MESSAGES.PASSWORD_MISMATCH,
    path: ['passwordConfirmation'],
  })

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_SHORT(AUTH_VALIDATION_RULES.MIN_PASSWORD_LENGTH))
      .max(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH, AUTH_VALIDATION_MESSAGES.PASSWORD_TOO_LONG(AUTH_VALIDATION_RULES.MAX_PASSWORD_LENGTH)),
    passwordConfirmation: z.string().min(1, AUTH_VALIDATION_MESSAGES.CONFIRM_PASSWORD_REQUIRED),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: AUTH_VALIDATION_MESSAGES.PASSWORD_MISMATCH,
    path: ['passwordConfirmation'],
  })

export const forgotPasswordSchema = z.object({
  email: z.email(AUTH_VALIDATION_MESSAGES.INVALID_EMAIL),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema> 