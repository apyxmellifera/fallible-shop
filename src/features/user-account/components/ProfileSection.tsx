// src/features/user-account/components/ProfileSection.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Phone } from 'lucide-react'
import { Button, Input, Card } from '@/components/ui'
import { useUserProfile } from '../hooks/useUserProfile'
import { updateProfileSchema } from '../utils/validators'
import type { UpdateProfileFormData } from '../utils/validators'
import type { User } from '../types'

interface ProfileSectionProps {
  user: User
}

const ProfileSection = ({ user }: ProfileSectionProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const { updateProfile, isLoading } = useUserProfile()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone || '',
    },
  })

  const handleSaveProfile = async (data: UpdateProfileFormData) => {
    await updateProfile(data)
    setIsEditing(false)
  }

  const handleCancel = () => {
    reset()
    setIsEditing(false)
  }

  return (
    <Card>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-primary">
          Personal Information
        </h3>
        {!isEditing && (
          <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
            Edit
          </Button>
        )}
      </div>

      <form onSubmit={handleSubmit(handleSaveProfile)} className="space-y-4">
        {/* First Name & Last Name Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <Input
            id="firstName"
            label="First Name"
            required
            disabled={!isEditing}
            placeholder="John"
            error={errors.firstName?.message}
            {...register('firstName')}
          />

          {/* Last Name */}
          <Input
            id="lastName"
            label="Last Name"
            required
            disabled={!isEditing}
            placeholder="Doe"
            error={errors.lastName?.message}
            {...register('lastName')}
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Input
            id="email"
            label="Email Address"
            required
            type="email"
            disabled={!isEditing}
            placeholder="you@example.com"
            error={errors.email?.message}
            className="pl-10"
            {...register('email')}
          />
          <Mail className="absolute left-3 top-10 h-5 w-5 text-tertiary pointer-events-none" />
        </div>

        {/* Phone */}
        <div className="relative">
          <Input
            id="phone"
            label="Phone Number"
            type="tel"
            disabled={!isEditing}
            placeholder="Optional"
            {...register('phone')}
            className="pl-10"
          />
          <Phone className="absolute left-3 top-10 h-5 w-5 text-tertiary pointer-events-none" />
        </div>

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <div className="flex gap-3 pt-4 border-t border-primary">
            <Button
              type="submit"
              variant="primary"
              isLoading={isSubmitting || isLoading}
              disabled={isSubmitting || isLoading}
              className="flex-1"
            >
              Save Changes
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSubmitting || isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        )}
      </form>
    </Card>
  )
}

export default ProfileSection