import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { Product, ProductFilters, ProductSortOption, Category } from './types'
import { mockProducts } from './mockData'
import { mockCategories } from './mockCategories' 
import { PRODUCTS_PER_PAGE } from './constants'

interface ProductsState {
  allProducts: Product[]
  products: Product[]
  categories: Category[]
  filters: ProductFilters
  sortBy: ProductSortOption
  searchQuery: string
  currentPage: number
  isLoading: boolean

  // Actions
  setFilters: (filters: Partial<ProductFilters>) => void
  setSortBy: (sortBy: ProductSortOption) => void
  setSearchQuery: (query: string) => void
  setCurrentPage: (page: number) => void
  clearFilters: () => void
  applyFilters: () => void

  // Getters
  getFilteredProducts: () => Product[]
  getTotalPages: () => number
  getPaginatedProducts: () => Product[]
}

const initialFilters: ProductFilters = {
  categoryId: undefined,
  subcategoryId: undefined,
  brandId: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  inStock: undefined,
  tags: undefined,
  search: undefined,
  rating: undefined,
}

export const useProductsStore = create<ProductsState>()(
  devtools(
    (set, get) => ({
      // Initial state
      allProducts: mockProducts,
      products: mockProducts,
      categories: mockCategories,
      filters: initialFilters,
      sortBy: 'newest',
      searchQuery: '',
      currentPage: 1,
      isLoading: false,

      // Set filters
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
          currentPage: 1,
        }))
      },

      // Set sort option
      setSortBy: (sortBy) => {
        set({ sortBy, currentPage: 1 })
      },

      // Set search query
      setSearchQuery: (query) => {
        set({
          searchQuery: query,
          filters: { ...get().filters, search: query },
          currentPage: 1,
        })
      },

      // Set current page
      setCurrentPage: (page) => {
        set({ currentPage: page })
      },

      // Clear all filters
      clearFilters: () => {
         set({
          filters: initialFilters,
          searchQuery: '',
          currentPage: 1,
        })
      },

      // Apply filters and sorting
      applyFilters: () => {
        const { allProducts, filters, sortBy, searchQuery } = get()
        let filtered = [...allProducts]

        // Apply category filter
        if (filters.categoryId) {
          filtered = filtered.filter((p) => p.category.id === filters.categoryId)
        }

        // Apply subcategory filter
        if (filters.subcategoryId) {
          filtered = filtered.filter((p) => p.subcategory?.id === filters.subcategoryId)
        }

        // Apply price filter
        if (filters.minPrice !== undefined) {
          filtered = filtered.filter((p) => p.price >= filters.minPrice!)
        }
        if (filters.maxPrice !== undefined) {
          filtered = filtered.filter((p) => p.price <= filters.maxPrice!)
        }

        // Apply stock filter
        if (filters.inStock) {
          filtered = filtered.filter((p) => p.isInStock)
        }

        // Apply rating filter
        if (filters.rating !== undefined) {
          filtered = filtered.filter((p) => p.rating >= filters.rating!)
        }
        // Apply discount filter
        if (filters.onSale) {
          filtered = filtered.filter((p) => 
            p.compareAtPrice !== undefined && p.compareAtPrice > p.price
          )
}
        // Apply search filter
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase()
          filtered = filtered.filter(
            (p) =>
              p.name.toLowerCase().includes(query) ||
              p.description.toLowerCase().includes(query) ||
              p.brand?.toLowerCase().includes(query) ||
              p.tags.some((tag) => tag.toLowerCase().includes(query))
          )
        }

        // Apply sorting
        switch (sortBy) {
          case 'price-low-high':
            filtered.sort((a, b) => a.price - b.price)
            break
          case 'price-high-low':
            filtered.sort((a, b) => b.price - a.price)
            break
          case 'popular':
            filtered.sort((a, b) => b.reviewCount - a.reviewCount)
            break
          case 'rating':
            filtered.sort((a, b) => b.rating - a.rating)
            break
          case 'newest':
          default:
            filtered.sort(
              (a, b) =>
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
            break
        }

        set({ products: filtered })
      },

      // Get filtered products
      getFilteredProducts: () => {
        return get().products
      },

      // Get total pages
      getTotalPages: () => {
        const totalProducts = get().products.length
        return Math.ceil(totalProducts / PRODUCTS_PER_PAGE)
      },

      // Get paginated products
      getPaginatedProducts: () => {
        const { products, currentPage } = get()
        const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
        const endIndex = startIndex + PRODUCTS_PER_PAGE
        return products.slice(startIndex, endIndex)
      },
    }),
    { name: 'products-store' }
  )
)