import { Mail, Code2 } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { OAUTH_PROVIDERS, AUTH_MESSAGES } from '../constants'
import type { OAuthProfile } from '../types/auth.types'

const createMockProfileId = (providerId: string) => `${providerId}-${Date.now()}`

const OAuthButtons = () => {
  const { loginWithOAuth } = useAuth()

  // ✅ Icon map
  const iconMap = {
    Mail: Mail,
    Code2: Code2,
  }

  const handleOAuthLogin = async (provider: typeof OAUTH_PROVIDERS[number]) => {
    // In real app, this would redirect to OAuth provider
    // For demo, we'll simulate it
    const mockProfile: OAuthProfile = {
      id: createMockProfileId(provider.id),
      email: provider.email,
      firstName: provider.name,
      lastName: 'User',
      avatar: `https://ui-avatars.com/api/?name=${provider.name}+User`,
      provider: provider.id,
    }
    await loginWithOAuth(mockProfile)
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">{AUTH_MESSAGES.CONTINUE_WITH}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* ✅ Dynamic OAuth Buttons */}
        {OAUTH_PROVIDERS.map((provider) => {
          const IconComponent = iconMap[provider.icon]
          
          return (
            <button
              key={provider.id}
              type="button"
              onClick={() => handleOAuthLogin(provider)}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <IconComponent className={`h-5 w-5 ${provider.color}`} />
              <span className="text-sm font-medium text-gray-700">{provider.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OAuthButtons
