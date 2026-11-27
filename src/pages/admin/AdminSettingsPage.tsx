import { useState } from 'react'
import { Card } from '@/components/ui'
import SettingsForm from '@/features/admin/components/forms/SettingsForm'
import SettingsSection from '@/features/admin/components/settings/SettingsSection'
import toast from 'react-hot-toast'

const AdminSettingsPage = () => {
  const [activeTab, setActiveTab] = useState<'store' | 'email' | 'payment' | 'shipping' | 'security'>('store')
  const [isSaving, setIsSaving] = useState(false)

  // Store Settings State
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Fallible Shop',
    storeEmail: 'support@fallible.shop',
    storePhone: '+1 (555) 123-4567',
    storeAddress: '123 Commerce Street',
    storeCity: 'New York',
    storeState: 'NY',
    storePostalCode: '10001',
    storeCountry: 'United States',
    currency: 'USD',
    timezone: 'America/New_York',
    language: 'en',
  })

  // Email Settings State
  const [emailSettings, setEmailSettings] = useState({
    emailProvider: 'sendgrid',
    emailAddress: 'noreply@fallible.shop',
    emailName: 'Fallible Shop',
    smtpHost: '',
    smtpPort: 587,
    smtpUsername: '',
    smtpPassword: '',
    orderConfirmation: true,
    shipmentNotification: true,
    refundNotification: true,
  })

  // Payment Settings State
  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    stripePublicKey: 'pk_test_*****',
    stripeSecretKey: '***hidden***',
    paypalEnabled: true,
    paypalClientId: 'client_*****',
    paypalSecret: '***hidden***',
    codEnabled: true,
  })

  // Shipping Settings State
  const [shippingSettings, setShippingSettings] = useState({
    defaultCarrier: 'fedex',
    freeShippingThreshold: 50,
    internationalShipping: true,
  })

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    sessionTimeout: 30,
    ipWhitelist: '',
    apiRateLimit: 1000,
    maxLoginAttempts: 5,
  })

  // Handle Save
  const handleSaveSettings = async () => {
    setIsSaving(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast.success('Settings saved successfully')
    } catch {
      toast.error('Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  // Tabs
  const tabs = [
    { id: 'store' as const, label: 'Store' },
    { id: 'email' as const, label: 'Email' },
    { id: 'payment' as const, label: 'Payment' },
    { id: 'shipping' as const, label: 'Shipping' },
    { id: 'security' as const, label: 'Security' },
  ]

  return (
    <div className="p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your store configuration and preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-700 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Store Settings */}
      {activeTab === 'store' && (
        <div className="space-y-6">
          <SettingsSection
            title="Store Information"
            description="Update your store's basic information"
          >
            <SettingsForm
              fields={[
                {
                  name: 'storeName',
                  label: 'Store Name',
                  type: 'text',
                  value: storeSettings.storeName,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeName: value }),
                  required: true,
                },
                {
                  name: 'storeEmail',
                  label: 'Store Email',
                  type: 'email',
                  value: storeSettings.storeEmail,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeEmail: value }),
                  required: true,
                  helpText: 'Primary contact email for your store',
                },
                {
                  name: 'storePhone',
                  label: 'Store Phone',
                  type: 'text',
                  value: storeSettings.storePhone,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storePhone: value }),
                  helpText: 'Customer support phone number',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <SettingsSection
            title="Store Address"
            description="Your store's physical location"
          >
            <SettingsForm
              fields={[
                {
                  name: 'storeAddress',
                  label: 'Street Address',
                  type: 'text',
                  value: storeSettings.storeAddress,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeAddress: value }),
                  required: true,
                },
                {
                  name: 'storeCity',
                  label: 'City',
                  type: 'text',
                  value: storeSettings.storeCity,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeCity: value }),
                  required: true,
                },
                {
                  name: 'storeState',
                  label: 'State/Province',
                  type: 'text',
                  value: storeSettings.storeState,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeState: value }),
                },
                {
                  name: 'storePostalCode',
                  label: 'Postal Code',
                  type: 'text',
                  value: storeSettings.storePostalCode,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storePostalCode: value }),
                },
                {
                  name: 'storeCountry',
                  label: 'Country',
                  type: 'select',
                  value: storeSettings.storeCountry,
                  onChange: (value) => setStoreSettings({ ...storeSettings, storeCountry: value }),
                  options: [
                    { label: 'United States', value: 'United States' },
                    { label: 'Canada', value: 'Canada' },
                    { label: 'United Kingdom', value: 'United Kingdom' },
                    { label: 'Australia', value: 'Australia' },
                  ],
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <SettingsSection
            title="Localization"
            description="Set your store's default currency, timezone, and language"
          >
            <SettingsForm
              fields={[
                {
                  name: 'currency',
                  label: 'Currency',
                  type: 'select',
                  value: storeSettings.currency,
                  onChange: (value) => setStoreSettings({ ...storeSettings, currency: value }),
                  options: [
                    { label: 'USD - US Dollar', value: 'USD' },
                    { label: 'EUR - Euro', value: 'EUR' },
                    { label: 'GBP - British Pound', value: 'GBP' },
                    { label: 'CAD - Canadian Dollar', value: 'CAD' },
                    { label: 'AUD - Australian Dollar', value: 'AUD' },
                  ],
                },
                {
                  name: 'timezone',
                  label: 'Timezone',
                  type: 'select',
                  value: storeSettings.timezone,
                  onChange: (value) => setStoreSettings({ ...storeSettings, timezone: value }),
                  options: [
                    { label: 'Eastern Time (ET)', value: 'America/New_York' },
                    { label: 'Central Time (CT)', value: 'America/Chicago' },
                    { label: 'Mountain Time (MT)', value: 'America/Denver' },
                    { label: 'Pacific Time (PT)', value: 'America/Los_Angeles' },
                    { label: 'UTC', value: 'UTC' },
                  ],
                },
                {
                  name: 'language',
                  label: 'Default Language',
                  type: 'select',
                  value: storeSettings.language,
                  onChange: (value) => setStoreSettings({ ...storeSettings, language: value }),
                  options: [
                    { label: 'English', value: 'en' },
                    { label: 'Spanish', value: 'es' },
                    { label: 'French', value: 'fr' },
                    { label: 'German', value: 'de' },
                    { label: 'Chinese', value: 'zh' },
                  ],
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>
        </div>
      )}

      {/* Email Settings */}
      {activeTab === 'email' && (
        <div className="space-y-6">
          <SettingsSection
            title="Email Provider"
            description="Configure your email service provider"
          >
            <SettingsForm
              fields={[
                {
                  name: 'emailProvider',
                  label: 'Email Provider',
                  type: 'select',
                  value: emailSettings.emailProvider,
                  onChange: (value) => setEmailSettings({ ...emailSettings, emailProvider: value }),
                  options: [
                    { label: 'SendGrid', value: 'sendgrid' },
                    { label: 'Mailgun', value: 'mailgun' },
                    { label: 'SMTP', value: 'smtp' },
                  ],
                },
                {
                  name: 'emailAddress',
                  label: 'From Email Address',
                  type: 'email',
                  value: emailSettings.emailAddress,
                  onChange: (value) => setEmailSettings({ ...emailSettings, emailAddress: value }),
                  required: true,
                },
                {
                  name: 'emailName',
                  label: 'From Name',
                  type: 'text',
                  value: emailSettings.emailName,
                  onChange: (value) => setEmailSettings({ ...emailSettings, emailName: value }),
                  helpText: 'The name that appears as the sender',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          {emailSettings.emailProvider === 'smtp' && (
            <SettingsSection
              title="SMTP Configuration"
              description="Set up your SMTP server details"
            >
              <SettingsForm
                fields={[
                  {
                    name: 'smtpHost',
                    label: 'SMTP Host',
                    type: 'text',
                    value: emailSettings.smtpHost,
                    onChange: (value) => setEmailSettings({ ...emailSettings, smtpHost: value }),
                    placeholder: 'smtp.example.com',
                  },
                  {
                    name: 'smtpPort',
                    label: 'SMTP Port',
                    type: 'number',
                    value: emailSettings.smtpPort,
                    onChange: (value) => setEmailSettings({ ...emailSettings, smtpPort: parseInt(value) }),
                  },
                  {
                    name: 'smtpUsername',
                    label: 'SMTP Username',
                    type: 'text',
                    value: emailSettings.smtpUsername,
                    onChange: (value) => setEmailSettings({ ...emailSettings, smtpUsername: value }),
                  },
                  {
                    name: 'smtpPassword',
                    label: 'SMTP Password',
                    type: 'password',
                    value: emailSettings.smtpPassword,
                    onChange: (value) => setEmailSettings({ ...emailSettings, smtpPassword: value }),
                  },
                ]}
                onSave={handleSaveSettings}
                isLoading={isSaving}
              />
            </SettingsSection>
          )}

          <SettingsSection
            title="Email Notifications"
            description="Choose which emails are sent to customers"
          >
            <SettingsForm
              fields={[
                {
                  name: 'orderConfirmation',
                  label: 'Order Confirmation Emails',
                  type: 'toggle',
                  value: emailSettings.orderConfirmation,
                  onChange: (value) => setEmailSettings({ ...emailSettings, orderConfirmation: value }),
                  helpText: 'Send confirmation when order is placed',
                },
                {
                  name: 'shipmentNotification',
                  label: 'Shipment Notification Emails',
                  type: 'toggle',
                  value: emailSettings.shipmentNotification,
                  onChange: (value) => setEmailSettings({ ...emailSettings, shipmentNotification: value }),
                  helpText: 'Send notification when order ships',
                },
                {
                  name: 'refundNotification',
                  label: 'Refund Notification Emails',
                  type: 'toggle',
                  value: emailSettings.refundNotification,
                  onChange: (value) => setEmailSettings({ ...emailSettings, refundNotification: value }),
                  helpText: 'Send notification when refund is processed',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>
        </div>
      )}

      {/* Payment Settings */}
      {activeTab === 'payment' && (
        <div className="space-y-6">
          <SettingsSection
            title="Stripe Configuration"
            description="Configure Stripe payment gateway"
          >
            <SettingsForm
              fields={[
                {
                  name: 'stripeEnabled',
                  label: 'Enable Stripe',
                  type: 'toggle',
                  value: paymentSettings.stripeEnabled,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, stripeEnabled: value }),
                },
                {
                  name: 'stripePublicKey',
                  label: 'Stripe Public Key',
                  type: 'text',
                  value: paymentSettings.stripePublicKey,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, stripePublicKey: value }),
                  disabled: !paymentSettings.stripeEnabled,
                  placeholder: 'pk_test_...',
                },
                {
                  name: 'stripeSecretKey',
                  label: 'Stripe Secret Key',
                  type: 'password',
                  value: paymentSettings.stripeSecretKey,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, stripeSecretKey: value }),
                  disabled: !paymentSettings.stripeEnabled,
                  placeholder: 'sk_test_...',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <SettingsSection
            title="PayPal Configuration"
            description="Configure PayPal payment gateway"
          >
            <SettingsForm
              fields={[
                {
                  name: 'paypalEnabled',
                  label: 'Enable PayPal',
                  type: 'toggle',
                  value: paymentSettings.paypalEnabled,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, paypalEnabled: value }),
                },
                {
                  name: 'paypalClientId',
                  label: 'PayPal Client ID',
                  type: 'text',
                  value: paymentSettings.paypalClientId,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, paypalClientId: value }),
                  disabled: !paymentSettings.paypalEnabled,
                },
                {
                  name: 'paypalSecret',
                  label: 'PayPal Secret',
                  type: 'password',
                  value: paymentSettings.paypalSecret,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, paypalSecret: value }),
                  disabled: !paymentSettings.paypalEnabled,
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <SettingsSection
            title="Other Payment Methods"
            description="Enable additional payment options"
          >
            <SettingsForm
              fields={[
                {
                  name: 'codEnabled',
                  label: 'Cash on Delivery (COD)',
                  type: 'toggle',
                  value: paymentSettings.codEnabled,
                  onChange: (value) => setPaymentSettings({ ...paymentSettings, codEnabled: value }),
                  helpText: 'Allow customers to pay when they receive their order',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>
        </div>
      )}

      {/* Shipping Settings */}
      {activeTab === 'shipping' && (
        <div className="space-y-6">
          <SettingsSection
            title="Shipping Configuration"
            description="Manage your shipping settings and carriers"
          >
            <SettingsForm
              fields={[
                {
                  name: 'defaultCarrier',
                  label: 'Default Carrier',
                  type: 'select',
                  value: shippingSettings.defaultCarrier,
                  onChange: (value) => setShippingSettings({ ...shippingSettings, defaultCarrier: value }),
                  options: [
                    { label: 'FedEx', value: 'fedex' },
                    { label: 'UPS', value: 'ups' },
                    { label: 'USPS', value: 'usps' },
                    { label: 'DHL', value: 'dhl' },
                  ],
                },
                {
                  name: 'freeShippingThreshold',
                  label: 'Free Shipping Threshold ($)',
                  type: 'number',
                  value: shippingSettings.freeShippingThreshold,
                  onChange: (value) => setShippingSettings({ ...shippingSettings, freeShippingThreshold: parseFloat(value) }),
                  helpText: 'Orders over this amount get free shipping',
                },
                {
                  name: 'internationalShipping',
                  label: 'Enable International Shipping',
                  type: 'toggle',
                  value: shippingSettings.internationalShipping,
                  onChange: (value) => setShippingSettings({ ...shippingSettings, internationalShipping: value }),
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <Card className="bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 p-6">
            <p className="text-sm text-blue-300">
              💡 <strong>Tip:</strong> You can add additional shipping zones and carriers from your shipping provider's dashboard.
            </p>
          </Card>
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <SettingsSection
            title="Security Options"
            description="Configure security settings for your store"
          >
            <SettingsForm
              fields={[
                {
                  name: 'twoFactorEnabled',
                  label: 'Two-Factor Authentication',
                  type: 'toggle',
                  value: securitySettings.twoFactorEnabled,
                  onChange: (value) => setSecuritySettings({ ...securitySettings, twoFactorEnabled: value }),
                  helpText: 'Require 2FA for all admin accounts',
                },
                {
                  name: 'sessionTimeout',
                  label: 'Session Timeout (minutes)',
                  type: 'number',
                  value: securitySettings.sessionTimeout,
                  onChange: (value) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(value) }),
                  helpText: 'Auto-logout after inactivity',
                },
                {
                  name: 'maxLoginAttempts',
                  label: 'Max Login Attempts',
                  type: 'number',
                  value: securitySettings.maxLoginAttempts,
                  onChange: (value) => setSecuritySettings({ ...securitySettings, maxLoginAttempts: parseInt(value) }),
                  helpText: 'Lock account after failed attempts',
                },
                {
                  name: 'apiRateLimit',
                  label: 'API Rate Limit (requests/hour)',
                  type: 'number',
                  value: securitySettings.apiRateLimit,
                  onChange: (value) => setSecuritySettings({ ...securitySettings, apiRateLimit: parseInt(value) }),
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <SettingsSection
            title="IP Whitelist"
            description="Restrict admin access to specific IP addresses"
          >
            <SettingsForm
              fields={[
                {
                  name: 'ipWhitelist',
                  label: 'IP Addresses (comma-separated)',
                  type: 'textarea',
                  value: securitySettings.ipWhitelist,
                  onChange: (value) => setSecuritySettings({ ...securitySettings, ipWhitelist: value }),
                  placeholder: '192.168.1.1, 10.0.0.5',
                  helpText: 'Leave empty to allow all IPs. Add one IP per line.',
                },
              ]}
              onSave={handleSaveSettings}
              isLoading={isSaving}
            />
          </SettingsSection>

          <Card className="bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30 p-6">
            <p className="text-sm text-yellow-300">
              ⚠️ <strong>Warning:</strong> Be careful with security settings. Incorrect configuration may lock you out of your store.
            </p>
          </Card>
        </div>
      )}
    </div>
  )
}

export default AdminSettingsPage
