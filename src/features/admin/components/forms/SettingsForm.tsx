// import { ReactNode } from 'react'
import { Button } from '@/components/ui'

interface SettingFieldBase {
  name: string
  label: string
  placeholder?: string
  required?: boolean
  helpText?: string
  disabled?: boolean
}

type SettingField =
  | (SettingFieldBase & { type: 'toggle'; value: boolean; onChange: (value: boolean) => void })
  | (SettingFieldBase & { type: 'number'; value: number; onChange: (value: string) => void })
  | (SettingFieldBase & { type: 'text' | 'email' | 'password' | 'select' | 'textarea'; value: string; onChange: (value: string) => void; options?: Array<{ label: string; value: string }> })

interface SettingsFormProps {
  fields: SettingField[]
  isLoading?: boolean
  onSave: () => Promise<void>
  onCancel?: () => void
  title?: string
  description?: string
}

const SettingsForm = ({
  fields,
  isLoading = false,
  onSave,
  onCancel,
  title,
  description,
}: SettingsFormProps) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await onSave()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      {(title || description) && (
        <div className="mb-6 pb-6 border-b border-gray-700">
          {title && <h3 className="font-bold text-white mb-2">{title}</h3>}
          {description && <p className="text-sm text-gray-400">{description}</p>}
        </div>
      )}

      {/* Fields */}
      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            {field.type === 'toggle' ? (
              // Toggle Switch
              <div className="flex items-center justify-between">
                <div>
                  <p id={`${field.name}-label`} className="text-sm font-medium text-gray-300">{field.label}</p>
                  {field.helpText && (
                    <p id={`${field.name}-help`} className="text-xs text-gray-500 mt-1">{field.helpText}</p>
                  )}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={field.value}
                  aria-labelledby={`${field.name}-label`}
                  aria-describedby={field.helpText ? `${field.name}-help` : undefined}
                  disabled={field.disabled}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    field.value ? 'bg-blue-600' : 'bg-gray-700'
                  } ${field.disabled ? 'cursor-not-allowed opacity-50' : ''}`}
                  onClick={() => field.onChange(!field.value)}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      field.value ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ) : field.type === 'textarea' ? (
              // Textarea
              <div>
                <label htmlFor={field.name} className="form-label text-gray-300">
                  {field.label}
                  {field.required && <span className="text-red-400"> *</span>}
                </label>
                <textarea
                  id={field.name}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  rows={4}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50"
                />
                {field.helpText && <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>}
              </div>
            ) : field.type === 'select' ? (
              // Select
              <div>
                <label htmlFor={field.name} className="form-label text-gray-300">
                  {field.label}
                  {field.required && <span className="text-red-400"> *</span>}
                </label>
                <select
                  id={field.name}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  disabled={field.disabled}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500 disabled:opacity-50"
                >
                  <option value="">Select {field.label.toLowerCase()}...</option>
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {field.helpText && <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>}
              </div>
            ) : (
              // Text Input (including email, password, number)
              <div>
                <label htmlFor={field.name} className="form-label text-gray-300">
                  {field.label}
                  {field.required && <span className="text-red-400"> *</span>}
                </label>
                <input
                  id={field.name}
                  type={field.type}
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 disabled:opacity-50"
                />
                {field.helpText && <p className="text-xs text-gray-500 mt-1">{field.helpText}</p>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-6 border-t border-gray-700">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          className="flex-1"
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}

export default SettingsForm
