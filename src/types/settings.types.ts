export interface StoreSettings {
  storeName: string
  storeEmail: string
  storePhone: string
  storeAddress: string
  storeCity: string
  storeState: string
  storePostalCode: string
  storeCountry: string
  currency: string
  timezone: string
  language: string
}

export interface EmailSettings {
  emailProvider: 'sendgrid' | 'mailgun' | 'smtp'
  emailAddress: string
  emailName: string
  smtpHost?: string
  smtpPort?: number
  smtpUsername?: string
  smtpPassword?: string
  orderConfirmation: boolean
  shipmentNotification: boolean
  refundNotification: boolean
}

export interface PaymentSettings {
  stripeEnabled: boolean
  stripePublicKey?: string
  stripeSecretKey?: string
  paypalEnabled: boolean
  paypalClientId?: string
  paypalSecret?: string
  codEnabled: boolean
}

export interface ShippingSettings {
  defaultCarrier: string
  freeShippingThreshold: number
  internationalShipping: boolean
  shippingZones: Array<{
    name: string
    countries: string[]
    rate: number
  }>
}

export interface SecuritySettings {
  twoFactorEnabled: boolean
  sessionTimeout: number
  ipWhitelist: string[]
  apiRateLimit: number
  maxLoginAttempts: number
}

export interface AllSettings {
  store: StoreSettings
  email: EmailSettings
  payment: PaymentSettings
  shipping: ShippingSettings
  security: SecuritySettings
}