import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input } from '@/components/ui'

const customerFormSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 characters'),
  status: z.enum(['active', 'inactive']),
})

export type CustomerFormData = z.infer<typeof customerFormSchema>

interface CustomerFormProps {
  initialData?: Partial<CustomerFormData>
  isLoading?: boolean
  onSubmit: (data: CustomerFormData) => Promise<void>
  onCancel: () => void
}

const CustomerForm = ({
  initialData,
  isLoading = false,
  onSubmit,
  onCancel,
}: CustomerFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerFormData>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: initialData,
  })

  const handleFormSubmit = async (data: CustomerFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {/* First Name & Last Name */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="firstName" className="form-label text-gray-300">
            First Name *
          </label>
          <Input
            id="firstName"
            {...register('firstName')}
            className="bg-gray-700 border-gray-600 text-white"
            placeholder="John"
          />
          {errors.firstName && <p className="mt-1 text-sm text-red-400">{errors.firstName.message}</p>}
        </div>

        <div>
          <label htmlFor="lastName" className="form-label text-gray-300">
            Last Name *
          </label>
          <Input
            id="lastName"
            {...register('lastName')}
            className="bg-gray-700 border-gray-600 text-white"
            placeholder="Doe"
          />
          {errors.lastName && <p className="mt-1 text-sm text-red-400">{errors.lastName.message}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="form-label text-gray-300">
          Email Address *
        </label>
        <Input
          id="email"
          type="email"
          {...register('email')}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="john@example.com"
        />
        {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="form-label text-gray-300">
          Phone Number *
        </label>
        <Input
          id="phone"
          {...register('phone')}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="+1 (555) 000-0000"
        />
        {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>}
      </div>

      {/* Status */}
      <div>
        <label htmlFor="status" className="form-label text-gray-300">
          Status *
        </label>
        <select
          id="status"
          {...register('status')}
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {errors.status && <p className="mt-1 text-sm text-red-400">{errors.status.message}</p>}
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-gray-700">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
        >
          Cancel
        </Button>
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

export default CustomerForm
