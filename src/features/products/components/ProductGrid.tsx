// src/features/products/components/ProductGrid.tsx

import type { Product } from '../types'
import ProductCard from './ProductCard'
import { Spinner } from '@/components/ui'

export type ProductViewMode = 'grid' | 'list'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  viewMode?: ProductViewMode
}

const ProductGrid = ({ products, isLoading = false, viewMode = 'grid' }: ProductGridProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner size="lg" label="Loading products..." />
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-tertiary mb-2">No products found</p>
        <p className="text-hint">Try adjusting your filters or search query</p>
      </div>
    )
  }

  const isList = viewMode === 'list'

  return (
    <div
      className={
        isList
          ? 'flex flex-col gap-4'
          : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6'
      }
      role="list"
      aria-label="Products"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} variant={viewMode} />
      ))}
    </div>
  )
}

export default ProductGrid