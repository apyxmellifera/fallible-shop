import { describe, expect, it } from 'vitest'
import type { Product } from '@/features/products/types'
import {
  allowedDistance,
  buildSuggestions,
  levenshtein,
  rankProducts,
} from './search.utils'

const product = (
  id: string,
  name: string,
  overrides: Partial<Product> = {}
): Product => ({
  id,
  name,
  slug: name.toLowerCase().replaceAll(' ', '-'),
  description: 'A sample catalog product',
  price: 100,
  currency: 'USD',
  sku: `SKU-${id}`,
  stock: 5,
  isInStock: true,
  images: [],
  thumbnail: '/product.png',
  category: { id: 'category-1', name: 'Test', slug: 'test' },
  tags: [],
  rating: 5,
  reviewCount: 0,
  isFeatured: false,
  isTrending: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
})

describe('search utilities', () => {
  describe('levenshtein', () => {
    it('returns zero for identical strings', () => {
      expect(levenshtein('search', 'search')).toBe(0)
    })

    it('counts one single-character edit', () => {
      expect(levenshtein('cat', 'cut')).toBe(1)
    })

    it('handles empty strings', () => {
      expect(levenshtein('', 'shop')).toBe(4)
      expect(levenshtein('shop', '')).toBe(4)
      expect(levenshtein('', '')).toBe(0)
    })
  })

  describe('allowedDistance', () => {
    it('allows no edits for up to three characters, one for four to six, and two for longer words', () => {
      expect(allowedDistance('cat')).toBe(0)
      expect(allowedDistance('four')).toBe(1)
      expect(allowedDistance('search')).toBe(1)
      expect(allowedDistance('products')).toBe(2)
    })
  })

  describe('rankProducts', () => {
    it('ranks exact name matches above partial matches and partial matches above fuzzy matches', () => {
      const exact = product('1', 'iPhone')
      const partial = product('2', 'iPhone 15')
      const fuzzy = product('3', 'iphonf case')

      expect(rankProducts([fuzzy, partial, exact], 'iphone')).toEqual([exact, partial, fuzzy])
    })

    it('excludes products with no match', () => {
      const match = product('1', 'MacBook Pro')
      const unrelated = product('2', 'Desk Lamp')

      expect(rankProducts([match, unrelated], 'macbook')).toEqual([match])
    })

    it('keeps catalog order for ties', () => {
      const first = product('1', 'Laptop One', { brand: 'Acme' })
      const second = product('2', 'Laptop Two', { brand: 'ACME' })

      expect(rankProducts([first, second], 'acme')).toEqual([first, second])
    })

    it('returns no results for an empty query', () => {
      expect(rankProducts([product('1', 'MacBook Pro')], '   ')).toEqual([])
    })
  })

  describe('buildSuggestions', () => {
    it('returns popular terms except those already in history when the query is empty', () => {
      expect(buildSuggestions([], '', ['iphone', 'SONY'])).toEqual([
        'MacBook',
        'AirPods',
        'iPad',
        'Samsung',
      ])
    })

    it('excludes the exact query term', () => {
      expect(buildSuggestions([product('1', 'iPhone')], 'iphone', [])).toEqual([])
    })

    it('caps query suggestions at five', () => {
      const history = [
        'pro alpha',
        'pro beta',
        'pro gamma',
        'pro delta',
        'pro epsilon',
        'pro zeta',
      ]

      expect(buildSuggestions([], 'pro', history)).toHaveLength(5)
    })

    it('removes duplicate suggestions without regard to case', () => {
      const duplicate = product('1', 'iPhone', {
        brand: 'IPHONE',
        tags: ['iphone'],
      })

      expect(buildSuggestions([duplicate], 'iph', ['IPHONE'])).toEqual(['IPHONE'])
    })
  })
})
