export const DEMO_CREDENTIALS = {
  email: 'demo@fallible.shop',
  password: 'demo1234',
} as const

export const AUTH_MESSAGES = {
  DEMO_ACCOUNT: 'Demo Account:',
  REMEMBER_ME: 'Remember me',
  FORGOT_PASSWORD: 'Forgot password?',
  NO_ACCOUNT: "Don't have an account?",
  AGREE: 'You must agree to the Terms of Service',
  SIGN_UP: 'Sign up',
  FIRST_NAME: 'First Name',
  LAST_NAME: 'Last Name',
  EMAIL: 'Email Address',
  PASSWORD: 'Password',
  CONFIRM_PASSWORD: 'Confirm Password',
  NEW_PASSWORD: 'New Password',
  CONFIRM_NEW_PASSWORD: 'Confirm New Password',
  RESET_PASSWORD: 'Reset Password',
  RESETTING: 'Resetting...',
  SEND_RESET_LINK: 'Send Reset Link',
  SENDING: 'Sending...',
  CONTINUE_WITH: 'Or continue with',
} as const

export const AUTH_DESCRIPTIONS = {
  FORGOT_PASSWORD_HELP: "Enter your email address and we'll send you a link to reset your password.",
} as const

export const OAUTH_PROVIDERS = [
  {
    id: 'google',
    name: 'Google',
    icon: 'Mail',
    color: 'text-red-500',
    email: 'user@gmail.com',
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: 'Code2',
    color: 'text-gray-900',
    email: 'user@github.com',
  },
] as const

export const AUTH_VALIDATION_MESSAGES = {
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: (min: number) => `Password must be at least ${min} characters`,
  PASSWORD_TOO_LONG: (max: number) => `Password must not exceed ${max} characters`,
  FIRST_NAME_REQUIRED: (min: number) => `First name must be at least ${min} characters`,
  LAST_NAME_REQUIRED: (min: number) => `Last name must be at least ${min} characters`,
  PASSWORD_MISMATCH: "Passwords don't match",
  CONFIRM_PASSWORD_REQUIRED: 'Please confirm your password',
} as const

export const AUTH_VALIDATION_RULES = {
    MIN_PASSWORD_LENGTH: 8, 
    MAX_PASSWORD_LENGTH: 128, 
    MIN_NAME_LENGTH: 2, 
    MAX_NAME_LENGTH: 50,
} as const
