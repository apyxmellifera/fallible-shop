import { mockProducts } from '../mockData'
import type { Product } from '../types'

interface UseProductReturn {
  product: Product | null
  isLoading: boolean
  error: string | null
}

export const useProduct = (idOrSlug: string): UseProductReturn => {
  const product = mockProducts.find((candidate) =>
    candidate.id.toString() === idOrSlug || candidate.slug === idOrSlug
  ) ?? null

  return { product, isLoading: false, error: product ? null : 'Product not found' }
}
