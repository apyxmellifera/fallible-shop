// src/features/shipping/components/ShippingForm.tsx

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AddressFormFields } from '@/components/ui'
import type { AddressFormValues } from '@/components/ui/AddressFormFields'
import { createAddressSchema } from '@/features/user-account/utils/validators'
import type { Address } from '@/features/user-account/types'

const createAddressId = () => Date.now()

interface ShippingFormProps {
  /** Receives the validated address. The parent decides what happens next. */
  onSubmit: (address: Address) => Promise<void>
  initialData?: Address | null
  /** Id of the form element. The parent's submit button uses it via `form={formId}`. */
  formId?: string
}

const ShippingForm = ({ onSubmit, initialData, formId = 'shipping-form' }: ShippingFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(createAddressSchema),
    defaultValues: initialData
      ? {
          firstName: initialData.firstName,
          lastName: initialData.lastName,
          email: initialData.email,
          phone: initialData.phone,
          addressLine1: initialData.addressLine1,
          addressLine2: initialData.addressLine2,
          city: initialData.city,
          state: initialData.state,
          postalCode: initialData.postalCode,
          country: initialData.country,
        }
      : undefined,
  })

  const handleFormSubmit = async (data: AddressFormValues) => {
    const address: Address = {
      id: initialData?.id || createAddressId(),
      firstName: data.firstName,
      lastName: data.lastName,
      fullName: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country,
      isDefault: initialData?.isDefault || false,
    }
    await onSubmit(address)
  }

  return (
    <form id={formId} onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      <AddressFormFields register={register} errors={errors} gridCols="md:grid-cols-3" />
    </form>
  )
}

export default ShippingForm