import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input } from '@/components/ui'

const productFormSchema = z.object({
  name: z.string().min(3, 'Product name must be at least 3 characters'),
  brand: z.string().min(2, 'Brand must be at least 2 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  compareAtPrice: z.number().optional(),
  sku: z.string().min(3, 'SKU must be at least 3 characters'),
  stock: z.number().min(0, 'Stock cannot be negative'),
  category: z.string().min(1, 'Please select a category'),
  subcategory: z.string().min(1, 'Please select a subcategory'),
  isFeatured: z.boolean().optional(),
  isTrending: z.boolean().optional(),
})

export type ProductFormData = z.infer<typeof productFormSchema>

interface ProductFormProps {
  initialData?: Partial<ProductFormData>
  isLoading?: boolean
  onSubmit: (data: ProductFormData) => Promise<void>
  onCancel: () => void
}

const ProductForm = ({
  initialData,
  isLoading = false,
  onSubmit,
  onCancel,
}: ProductFormProps) => {
  const [showDiscountPrice, setShowDiscountPrice] = useState(!!initialData?.compareAtPrice)

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: initialData,
  })

  const price = useWatch({ control, name: 'price' })

  const handleFormSubmit = async (data: ProductFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Product Name */}
      <div>
        <label htmlFor="name" className="form-label text-gray-300">
          Product Name *
        </label>
        <Input
          id="name"
          {...register('name')}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="iPhone 15 Pro Max"
        />
        {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
      </div>

      {/* Brand & SKU */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="brand" className="form-label text-gray-300">
            Brand *
          </label>
          <Input
            id="brand"
            {...register('brand')}
            className="bg-gray-700 border-gray-600 text-white"
            placeholder="Apple"
          />
          {errors.brand && <p className="mt-1 text-sm text-red-400">{errors.brand.message}</p>}
        </div>
        <div>
          <label htmlFor="sku" className="form-label text-gray-300">
            SKU *
          </label>
          <Input
            id="sku"
            {...register('sku')}
            className="bg-gray-700 border-gray-600 text-white"
            placeholder="IPHONE-15-PM"
          />
          {errors.sku && <p className="mt-1 text-sm text-red-400">{errors.sku.message}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="form-label text-gray-300">
          Description *
        </label>
        <textarea
          id="description"
          {...register('description')}
          rows={4}
          className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          placeholder="Enter product description..."
        />
        {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description.message}</p>}
      </div>

      {/* Pricing */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className="form-label text-gray-300">
              Sale Price *
            </label>
            <Input
              id="price"
              type="number"
              step="0.01"
              {...register('price', { valueAsNumber: true })}
              className="bg-gray-700 border-gray-600 text-white"
              placeholder="1299.00"
            />
            {errors.price && <p className="mt-1 text-sm text-red-400">{errors.price.message}</p>}
          </div>

          <div>
            <label htmlFor="compareAtPrice" className="form-label text-gray-300">
              Compare At Price
            </label>
            <Input
              id="compareAtPrice"
              type="number"
              step="0.01"
              disabled={!showDiscountPrice}
              {...register('compareAtPrice', { valueAsNumber: true })}
              className="bg-gray-700 border-gray-600 text-white disabled:opacity-50"
              placeholder="1499.00"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showDiscountPrice}
            onChange={(e) => setShowDiscountPrice(e.target.checked)}
            className="checkbox-base bg-gray-700 border-gray-600"
          />
          <span className="text-sm text-gray-300">Add compare at price (for discounts)</span>
        </label>

        {showDiscountPrice && price && (
          <p className="text-xs text-blue-400">
            Discount: {Math.round(((price - (price * 100)) / price) * 100)}% off
          </p>
        )}
      </div>

      {/* Category & Subcategory */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="form-label text-gray-300">
            Category *
          </label>
          <select
            id="category"
            {...register('category')}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">Select category...</option>
            <option value="smartphones">Smartphones</option>
            <option value="laptops">Laptops</option>
            <option value="tablets">Tablets</option>
            <option value="smartwatches">Smartwatches</option>
            <option value="headphones">Headphones</option>
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category.message}</p>}
        </div>

        <div>
          <label htmlFor="subcategory" className="form-label text-gray-300">
            Subcategory *
          </label>
          <select
            id="subcategory"
            {...register('subcategory')}
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            <option value="">Select subcategory...</option>
            <option value="ios">iOS</option>
            <option value="android">Android</option>
          </select>
          {errors.subcategory && <p className="mt-1 text-sm text-red-400">{errors.subcategory.message}</p>}
        </div>
      </div>

      {/* Stock */}
      <div>
        <label htmlFor="stock" className="form-label text-gray-300">
          Stock Quantity *
        </label>
        <Input
          id="stock"
          type="number"
          {...register('stock', { valueAsNumber: true })}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder="0"
        />
        {errors.stock && <p className="mt-1 text-sm text-red-400">{errors.stock.message}</p>}
      </div>

      {/* Product Flags */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('isFeatured')} className="checkbox-base bg-gray-700 border-gray-600" />
          <span className="text-sm text-gray-300">Mark as Featured</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('isTrending')} className="checkbox-base bg-gray-700 border-gray-600" />
          <span className="text-sm text-gray-300">Mark as Trending</span>
        </label>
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
          {isLoading ? 'Saving...' : initialData ? 'Update Product' : 'Add Product'}
        </Button>
      </div>
    </form>
  )
}

export default ProductForm
