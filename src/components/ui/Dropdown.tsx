// src/components/ui/AddressFormFields.tsx

import type {
  FieldErrors,
  UseFormRegister,
} from 'react-hook-form'
import Input  from './Input'

/**
 * The shape of data this form field component renders.
 * This is UI-layer; domains own their own Address types.
 */
export interface AddressFormValues {
  firstName: string
  lastName: string
  email: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
}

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