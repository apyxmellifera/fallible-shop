// src/components/ui/AddressFormFields.tsx

import type {
  FieldErrors,
  UseFormRegister,
} from 'react-hook-form'
import type { Address } from '@/features/user-account/types'
import Input from './Input'

/**
 * Form fields represent a subset of Address (without id, timestamps, isDefault, etc.)
 * Derived from the authoritative Address type to avoid duplication.
 */
export type AddressFormValues = Pick<
  Address,
  'firstName' | 'lastName' | 'email' | 'phone' | 'addressLine1' | 'addressLine2' | 'city' | 'state' | 'postalCode' | 'country'
>

interface AddressFormFieldsProps {
  register: UseFormRegister<AddressFormValues>
  errors: FieldErrors<AddressFormValues>
  gridCols?: 'md:grid-cols-2' | 'md:grid-cols-3'
}

const AddressFormFields = ({
  register,
  errors,
  gridCols = 'md:grid-cols-2',
}: AddressFormFieldsProps) => {
  return (
    <>
      <div className={`grid grid-cols-1 ${gridCols} gap-4`}>
        <Input
          id="firstName"
          label="First Name"
          required
          placeholder="John"
          error={errors.firstName?.message}
          {...register('firstName')}
        />

        <Input
          id="lastName"
          label="Last Name"
          required
          placeholder="Doe"
          error={errors.lastName?.message}
          {...register('lastName')}
        />
      </div>

      <div className={`grid grid-cols-1 ${gridCols} gap-4`}>
        <Input
          id="email"
          label="Email"
          type="email"
          required
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          id="phone"
          label="Phone"
          type="tel"
          required
          placeholder="+1 (555) 123-4567"
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <Input
        id="addressLine1"
        label="Street Address"
        required
        placeholder="123 Main St"
        error={errors.addressLine1?.message}
        {...register('addressLine1')}
      />

      <Input
        id="addressLine2"
        label="Apartment, Suite, etc."
        placeholder="Optional"
        {...register('addressLine2')}
      />

      <div className={`grid grid-cols-1 ${gridCols} gap-4`}>
        <Input
          id="city"
          label="City"
          required
          placeholder="City"
          error={errors.city?.message}
          {...register('city')}
        />

        <Input
          id="state"
          label="State"
          required
          placeholder="State"
          error={errors.state?.message}
          {...register('state')}
        />
      </div>

      <div className={`grid grid-cols-1 ${gridCols} gap-4`}>
        <Input
          id="postalCode"
          label="Postal Code"
          required
          placeholder="Postal code"
          error={errors.postalCode?.message}
          {...register('postalCode')}
        />

        <Input
          id="country"
          label="Country"
          required
          placeholder="Country"
          error={errors.country?.message}
          {...register('country')}
        />
      </div>
    </>
  )
}

export default AddressFormFields