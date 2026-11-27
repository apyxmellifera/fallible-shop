// src/pages/ProfilePage.tsx

import { useAuth } from '@/features/auth'
import PageHeader from '@/components/layouts/PageHeader'
import { ROUTES } from '@/routes/constants'
import {
  ProfileSection,
  AddressesSection,
  PreferencesSection,
  PasswordSection,
  useUserAddresses,
  useUserPreferences,
} from '@/features/user-account'

const ProfilePage = () => {
  const { user } = useAuth()

  const {
    addresses,
    addAddress,
    editAddress,
    deleteAddress,
    setDefaultAddress,
  } = useUserAddresses()

  const {
    preferences,
    updatePreferences,
  } = useUserPreferences()

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center page-background">
        <p className="text-tertiary">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen page-background py-8">
      <div className="container-custom space-y-6">
        <PageHeader
          title="My Account"
          description="Manage your profile and preferences"
          backTo={ROUTES.SHOP}
        />

        <ProfileSection user={user} />

        <AddressesSection
          addresses={addresses}
          onAdd={addAddress}
          onEdit={editAddress}
          onDelete={deleteAddress}
          onSetDefault={setDefaultAddress}
        />

        <PreferencesSection
          preferences={preferences}
          onUpdate={updatePreferences}
        />

        <PasswordSection />
      </div>
    </div>
  )
}

export default ProfilePage