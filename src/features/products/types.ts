import type { ID } from '@/types/common.types'

// Image
export interface Image {
  id: ID
  url: string
  alt?: string
  thumbnail?: string
}

export interface Product {
  id: ID
  name: string
  slug: string
  description: string
  shortDescription?: string
  price: number
  compareAtPrice?: number
  currency: string
  sku: string
  stock: number
  isInStock: boolean
  images: Image[]
  thumbnail: string
  category: Category
  subcategory?: Subcategory
  brand?: string
  tags: string[]
  rating: number
  reviewCount: number
  isFeatured: boolean
  isTrending: boolean
  specifications?: ProductSpecification[]
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: ID
  name: string
  slug: string
  description?: string
  image?: string
  parentId?: ID
  productsCount?: number
  subcategories?: Subcategory[]
}

export interface Subcategory {
  id: ID
  name: string
  slug: string
  categoryId: ID
  description?: string
  productsCount?: number
}

export interface ProductSpecification {
  label: string
  value: string
}

export interface ProductVariant {
  id: ID
  productId: ID
  name: string
  value: string
  price?: number
  sku: string
  stock: number
}

export interface ProductFilters {
  categoryId?: ID
  subcategoryId?: ID 
  brandId?: ID
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  tags?: string[]
  search?: string
  rating?: number
  onSale?: boolean
}

export type ProductSortOption =
  | 'newest'
  | 'price-low-high'
  | 'price-high-low'
  | 'popular'
  | 'rating'

export interface CreateProductData {
  name: string
  description: string
  shortDescription?: string
  price: number
  compareAtPrice?: number
  sku: string
  stock: number
  categoryId: ID
  subcategoryId?: ID 
  brand?: string
  tags: string[]
  images: File[]
  isFeatured: boolean
  isTrending: boolean
}

export interface ProductSpecification {
  label: string
  value: string
}
