 // src/features/user-account/components/PreferencesSection.tsx

import { Card, Button } from '@/components/ui'
import { useTheme } from '../hooks/useTheme'
import type { UserPreferences } from '../types'

interface PreferencesSectionProps {
  preferences: UserPreferences
  onUpdate: (preferences: UserPreferences) => void
}

const PreferencesSection = ({ preferences, onUpdate }: PreferencesSectionProps) => {
  const { setTheme } = useTheme()

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    setTheme(theme) 
    onUpdate({ ...preferences, theme })
  }

  const handleEmailNotifications = (value: boolean) => {
    const updated = { ...preferences, emailNotifications: value }
    onUpdate(updated)
    localStorage.setItem('userPreferences', JSON.stringify(updated))
  }

  const handleSmsNotifications = (value: boolean) => {
    const updated = { ...preferences, smsNotifications: value }
    onUpdate(updated)
    localStorage.setItem('userPreferences', JSON.stringify(updated))
  }

  return (
    <Card>
      <h2 className="mb-4 dark:text-white">Preferences</h2>

      <div className="space-y-4">
        {/* Theme */}
        <div>
          <label className="form-label mb-2">Theme</label>
          <div className="flex gap-2">
            {(['light', 'dark', 'system'] as const).map((theme) => (
              <Button
                key={theme}
                onClick={() => handleThemeChange(theme)}
                className={`px-4 py-2 rounded-lg border transition-colors ${
                  preferences.theme === theme
                    ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-700'
                    : 'bg-white text-gray-900 border-gray-200 hover:border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600'
                }`}
              >
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Email Notifications */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.emailNotifications}
              onChange={(e) => handleEmailNotifications(e.target.checked)}
              className="checkbox-base"
            />
            <span className="text-sm dark:text-gray-300">Email Notifications</span>
          </label>
        </div>

        {/* SMS Notifications */}
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={preferences.smsNotifications}
              onChange={(e) => handleSmsNotifications(e.target.checked)}
              className="checkbox-base"
            />
            <span className="text-sm dark:text-gray-300">SMS Notifications</span>
          </label>
        </div>
      </div>
    </Card>
  )
}

export default PreferencesSection
