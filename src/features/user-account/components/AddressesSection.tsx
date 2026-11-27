// src/features/user-account/components/AddressesSection.tsx

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Edit2, Trash2, Check } from 'lucide-react'
import { Button, Card, AddressFormFields } from '@/components/ui'
import type { AddressFormValues } from '@/components/ui/AddressFormFields'
import { createAddressSchema } from '../utils/validators'
import { USER_ACCOUNT_MESSAGES } from '../constants'
import type { Address } from '../types'
import toast from 'react-hot-toast'

const createAddressId = () => Date.now()

interface AddressesSectionProps {
  addresses: Address[]
  onAdd: (address: Address) => void
  onEdit: (address: Address) => void
  onDelete: (addressId: string | number) => void
  onSetDefault: (addressId: string | number) => void
}

const AddressesSection = ({
  addresses,
  onAdd,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressesSectionProps) => {
  const [isAdding, setIsAdding] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AddressFormValues>({
    resolver: zodResolver(createAddressSchema),
  })

  const handleAddAddress = async (data: AddressFormValues) => {
    try {
      const newAddress: Address = {
        id: createAddressId(),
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
        isDefault: addresses.length === 0,
      }
      onAdd(newAddress)
      reset()
      setIsAdding(false)
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_ADDED)
    } catch {
      toast.error('Failed to add address')
    }
  }

  const handleDeleteAddress = (addressId: string | number) => {
    if (confirm('Are you sure you want to delete this address?')) {
      onDelete(addressId)
      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_DELETED)
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-primary">Saved Addresses</h3>
        {!isAdding && (
          <Button size="sm" variant="outline" onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Address
          </Button>
        )}
      </div>

      {/* Add Address Form */}
      {isAdding && (
        <form
          onSubmit={handleSubmit(handleAddAddress)}
          className="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg space-y-4"
        >
          <AddressFormFields register={register} errors={errors} />

          <div className="flex gap-3">
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Adding...' : 'Add Address'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                reset()
                setIsAdding(false)
              }}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Addresses List */}
      <div className="space-y-3">
        {addresses && addresses.length > 0 ? (
          addresses.map((address) => (
            <div key={address.id} className="p-4 border border-primary rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-semibold text-primary">
                    {address.firstName} {address.lastName}
                  </p>
                  <p className="text-sm text-secondary">{address.addressLine1}</p>
                  {address.addressLine2 && (
                    <p className="text-sm text-secondary">{address.addressLine2}</p>
                  )}
                  <p className="text-sm text-secondary">
                    {address.city}, {address.state} {address.postalCode}
                  </p>
                  <p className="text-sm text-secondary">{address.country}</p>
                  <p className="text-sm text-secondary">{address.email}</p>
                  <p className="text-sm text-secondary">{address.phone}</p>
                </div>
                {address.isDefault && (
                  <div className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 text-xs rounded-full flex items-center gap-1">
                    <Check className="h-3 w-3" />
                    Default
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-3 pt-3 border-t border-primary">
                <Button size="sm" variant="outline" onClick={() => onEdit(address)}>
                  <Edit2 className="h-4 w-4" />
                </Button>
                {!address.isDefault && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      onSetDefault(address.id!)
                      toast.success(USER_ACCOUNT_MESSAGES.ADDRESS_SET_DEFAULT)
                    }}
                  >
                    <Check className="h-4 w-4" />
                    Set Default
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={() => handleDeleteAddress(address.id!)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-tertiary">No saved addresses yet</p>
        )}
      </div>
    </Card>
  )
}

export default AddressesSection
