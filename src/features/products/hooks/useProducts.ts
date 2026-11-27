// src/features/products/hooks/useProducts.ts

import { useCallback, useEffect } from 'react'
import { useProductsStore } from '../store'
import { PRODUCTS_PER_PAGE } from '../constants'
import type { ProductFilters } from '../types'

export const useProducts = () => {
  const {
    products,
    categories,
    filters,
    sortBy,
    searchQuery,
    currentPage,
    isLoading,
    setFilters,
    setSortBy,
    setSearchQuery,
    setCurrentPage,
    clearFilters,
    applyFilters,
    getFilteredProducts,
    getTotalPages,
    getPaginatedProducts,
  } = useProductsStore()

  // Apply filters whenever they change
  useEffect(() => {
    applyFilters()
  }, [filters, sortBy, searchQuery, applyFilters])

  // Helper to update a single filter
  const updateFilter = useCallback(<K extends keyof ProductFilters>(
    key: K,
    value: ProductFilters[K]
  ) => {
    setFilters({ [key]: value })
  }, [setFilters])

  // Helper to set price range
  const setPriceRange = (min: number, max: number) => {
    setFilters({ minPrice: min, maxPrice: max })
  }

  return {
    // State
    products,
    categories,
    filters,
    sortBy,
    searchQuery,
    currentPage,
    productsPerPage: PRODUCTS_PER_PAGE,
    totalPages: getTotalPages(),
    isLoading,

    // Computed
    filteredProducts: getFilteredProducts(),
    paginatedProducts: getPaginatedProducts(),
    totalProducts: products.length,
    hasProducts: products.length > 0,

    // Actions
    updateFilter,
    setPriceRange,
    setSortBy,
    setSearchQuery,
    setCurrentPage,
    clearFilters,
  }
}
