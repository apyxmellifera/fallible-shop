import type { Category, Subcategory } from './types'

/**
 * Mock subcategories
 */
export const mockSubcategories: Subcategory[] = [
  // Smartphones subcategories
  { id: 101, name: 'iOS Phones', slug: 'ios-phones', categoryId: 1, productsCount: 4 },
  { id: 102, name: 'Android Phones', slug: 'android-phones', categoryId: 1, productsCount: 5 },
  { id: 103, name: 'Budget Phones', slug: 'budget-phones', categoryId: 1, productsCount: 3 },

  // Laptops subcategories
  { id: 201, name: 'MacBooks', slug: 'macbooks', categoryId: 2, productsCount: 3 },
  { id: 202, name: 'Windows Laptops', slug: 'windows-laptops', categoryId: 2, productsCount: 3 },
  { id: 203, name: 'Gaming Laptops', slug: 'gaming-laptops', categoryId: 2, productsCount: 2 },

  // Tablets subcategories
  { id: 301, name: 'iPads', slug: 'ipads', categoryId: 3, productsCount: 3 },
  { id: 302, name: 'Android Tablets', slug: 'android-tablets', categoryId: 3, productsCount: 2 },
  { id: 303, name: 'E-Readers', slug: 'e-readers', categoryId: 3, productsCount: 1 },

  // Smartwatches subcategories
  { id: 401, name: 'Apple Watch', slug: 'apple-watch', categoryId: 4, productsCount: 3 },
  { id: 402, name: 'Wear OS Watches', slug: 'wear-os-watches', categoryId: 4, productsCount: 4 },
  { id: 403, name: 'Fitness Trackers', slug: 'fitness-trackers', categoryId: 4, productsCount: 3 },

  // Headphones subcategories
  { id: 501, name: 'Wireless Earbuds', slug: 'wireless-earbuds', categoryId: 5, productsCount: 5 },
  { id: 502, name: 'Over-Ear Headphones', slug: 'over-ear-headphones', categoryId: 5, productsCount: 5 },
  { id: 503, name: 'Gaming Headsets', slug: 'gaming-headsets', categoryId: 5, productsCount: 5 },
]

/**
 * Mock categories with subcategories
 */
export const mockCategories: Category[] = [
  {
    id: 1,
    name: 'Smartphones',
    slug: 'smartphones',
    description: 'Latest smartphones and mobile devices',
    productsCount: 12,
    subcategories: mockSubcategories.filter((sub) => sub.categoryId === 1),
  },
  {
    id: 2,
    name: 'Laptops',
    slug: 'laptops',
    description: 'Powerful laptops for work and gaming',
    productsCount: 8,
    subcategories: mockSubcategories.filter((sub) => sub.categoryId === 2),
  },
  {
    id: 3,
    name: 'Tablets',
    slug: 'tablets',
    description: 'Tablets and iPads',
    productsCount: 6,
    subcategories: mockSubcategories.filter((sub) => sub.categoryId === 3),
  },
  {
    id: 4,
    name: 'Smartwatches',
    slug: 'smartwatches',
    description: 'Smart wearables and fitness trackers',
    productsCount: 10,
    subcategories: mockSubcategories.filter((sub) => sub.categoryId === 4),
  },
  {
    id: 5,
    name: 'Headphones',
    slug: 'headphones',
    description: 'Wireless and wired headphones',
    productsCount: 15,
    subcategories: mockSubcategories.filter((sub) => sub.categoryId === 5),
  },
]

/**
 * Helper to get subcategories by category ID
 */
export const getSubcategoriesByCategory = (categoryId: number): Subcategory[] => {
  return mockSubcategories.filter((sub) => sub.categoryId === categoryId)
}

/**
 * Helper to get subcategory by slug
 */
export const getSubcategoryBySlug = (slug: string): Subcategory | undefined => {
  return mockSubcategories.find((sub) => sub.slug === slug)
}