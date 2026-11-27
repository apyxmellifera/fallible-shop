// src/features/cookies/components/CookieBanner.tsx

import { useState } from 'react'
import { Cookie, X, Settings } from 'lucide-react'
import { Button } from '@/components/ui'
import { useCookieConsentStore } from '../store'

const CookieBanner = () => {
  const {
    hasConsent,
    showBanner,
    preferences,
    acceptAll,
    rejectAll,
    savePreferences,
  } = useCookieConsentStore()

  const [showSettings, setShowSettings] = useState(false)
  const [tempPreferences, setTempPreferences] = useState(preferences)

  if (!showBanner || hasConsent) return null

  const handleSavePreferences = () => {
    savePreferences(tempPreferences)
    setShowSettings(false)
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white dark:bg-gray-900 border-t-2 border-primary shadow-2xl dark:shadow-2xl">
      <div className="container-custom max-w-6xl">
        {!showSettings ? (
          // Simple Banner
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1">
              <Cookie className="h-6 w-6 text-blue-600 dark:text-blue-500 shrink-0 mt-1" />
              <div>
                <h3 className="text-primary mb-1">We use cookies</h3>
                <p className="text-sm text-secondary">
                  We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.{' '}
                  <a href="/privacy" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline">
                    Learn more
                  </a>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="col-span-2 w-full sm:col-span-1 sm:w-auto whitespace-nowrap"
              >
                <Settings className="h-4 w-4 mr-2" />
                Customize
              </Button>
              <Button variant="outline" size="sm" className="w-full sm:w-auto whitespace-nowrap" onClick={rejectAll}>
                Reject All
              </Button>
              <Button variant="primary" size="sm" className="w-full sm:w-auto whitespace-nowrap" onClick={acceptAll}>
                Accept All
              </Button>
            </div>
          </div>
        ) : (
          // Settings Panel
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-primary">Cookie Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 text-tertiary hover:text-secondary transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              {/* Necessary Cookies */}
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-primary">
                <input
                  type="checkbox"
                  checked={true}
                  disabled
                  className="mt-1 h-4 w-4 rounded accent-blue-600 dark:accent-blue-500"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-primary mb-1">Necessary Cookies</h4>
                  <p className="text-sm text-secondary">
                    These cookies are essential for the website to function properly. They cannot be disabled.
                  </p>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-primary">
                <input
                  type="checkbox"
                  checked={tempPreferences.analytics}
                  onChange={(e) =>
                    setTempPreferences({ ...tempPreferences, analytics: e.target.checked })
                  }
                  className="mt-1 h-4 w-4 rounded accent-blue-600 dark:accent-blue-500"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-primary mb-1">Analytics Cookies</h4>
                  <p className="text-sm text-secondary">
                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                  </p>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-primary">
                <input
                  type="checkbox"
                  checked={tempPreferences.marketing}
                  onChange={(e) =>
                    setTempPreferences({ ...tempPreferences, marketing: e.target.checked })
                  }
                  className="mt-1 h-4 w-4 rounded accent-blue-600 dark:accent-blue-500"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-primary mb-1">Marketing Cookies</h4>
                  <p className="text-sm text-secondary">
                    These cookies are used to track visitors across websites to display relevant advertisements.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowSettings(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSavePreferences}>
                Save Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CookieBanner
