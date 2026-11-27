// src/features/search/hooks/useSearch.ts

import { useState, useCallback, useEffect, useMemo } from 'react'
import { useProductsStore } from '@/features/products/store'
import type { Product } from '@/features/products/types'

const HISTORY_KEY = 'search_history'
const MAX_HISTORY = 10
const MAX_SUGGESTIONS = 5
const DEBOUNCE_MS = 300
const POPULAR_TERMS = ['iPhone', 'MacBook', 'AirPods', 'iPad', 'Samsung', 'Sony']

// ---------- Text helpers ----------

// Splits text into lowercase words. Non-letter and non-digit characters separate words.
const tokenize = (text: string): string[] =>
  text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)

// Number of single-character edits (insert, delete, substitute) to turn a into b.
// Classic dynamic programming over two rows instead of a full table.
const levenshtein = (a: string, b: string): number => {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j)

  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + cost)
    }
    previous = current
  }

  return previous[b.length]
}

// How many typos a word may contain. Short words must match exactly, which stops
// "ram" from matching "ram" in unrelated products and "sony" from matching "sonic".
const allowedDistance = (word: string): number => {
  if (word.length <= 3) return 0
  if (word.length <= 6) return 1
  return 2
}

// ---------- Matching and ranking ----------

// Returns 0 when there is no match. Otherwise returns a score between 5 and 15.
// Every query word must match some word in the fields, within its allowed distance.
const fuzzyScore = (query: string, fields: string[]): number => {
  const queryWords = tokenize(query)
  if (queryWords.length === 0) return 0

  const fieldWords = fields.flatMap(tokenize)
  let distanceTotal = 0

  for (const word of queryWords) {
    const best = Math.min(...fieldWords.map((fieldWord) => levenshtein(word, fieldWord)))
    if (best > allowedDistance(word)) return 0
    distanceTotal += best
  }

  return Math.max(5, 15 - distanceTotal)
}

// Scores one product against a lowercase query. Higher is more relevant. 0 means no match.
// The first matching rule wins, so exact matches always outrank partial and fuzzy ones.
const scoreProduct = (product: Product, q: string): number => {
  const name = product.name.toLowerCase()
  const brand = (product.brand ?? '').toLowerCase()
  const tags = product.tags.map((tag) => tag.toLowerCase())
  const description = product.description.toLowerCase()

  if (name === q) return 100
  if (name.startsWith(q)) return 80
  if (name.includes(q)) return 60
  if (brand === q || tags.includes(q)) return 50
  if (brand.includes(q) || tags.some((tag) => tag.includes(q))) return 40
  if (description.includes(q)) return 20

  return fuzzyScore(q, [name, brand, ...tags])
}

const rankProducts = (products: Product[], query: string): Product[] => {
  const q = query.trim().toLowerCase()
  if (!q) return []

  return products
    .map((product) => ({ product, score: scoreProduct(product, q) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score) // Array.sort is stable, so ties keep catalog order
    .map((item) => item.product)
}

// ---------- Suggestions ----------

// Removes blanks and case-insensitive duplicates, keeping the first spelling seen.
const uniqueTerms = (terms: string[]): string[] => {
  const seen = new Set<string>()
  const result: string[] = []

  for (const raw of terms) {
    const term = raw.trim()
    const key = term.toLowerCase()
    if (!term || seen.has(key)) continue
    seen.add(key)
    result.push(term)
  }

  return result
}

// Rank for one suggestion term. Lower is better. null means "do not suggest".
// Terms that contain the query rank 0. Otherwise the term is compared to the
// query by edit distance, and only close terms qualify. The query itself is excluded.
const termRank = (term: string, q: string): number | null => {
  if (term === q) return null
  if (term.includes(q)) return 0

  const best = Math.min(
    levenshtein(q, term),
    ...tokenize(term).map((word) => levenshtein(q, word))
  )

  // Suggestions use at least 1 typo, so a 3-letter query like "ipd" can still suggest "ipad".
  // This is looser than result matching on purpose: suggestions are offers, not results.
  return best <= Math.max(1, allowedDistance(q)) ? best : null
}

// No query: show popular terms that are not already in the history.
// With a query: rank names, brands, tags, and history terms, then take the best few.
const buildSuggestions = (products: Product[], activeQuery: string, history: string[]): string[] => {
  const q = activeQuery.trim().toLowerCase()

  if (!q) {
    const historyKeys = new Set(history.map((term) => term.toLowerCase()))
    return uniqueTerms(POPULAR_TERMS).filter((term) => !historyKeys.has(term.toLowerCase()))
  }

  const vocabulary = uniqueTerms([
    ...history,
    ...products.flatMap((product) => [product.name, product.brand ?? '', ...product.tags]),
  ])

  return vocabulary
    .map((term) => ({ term, rank: termRank(term.toLowerCase(), q) }))
    .filter((item): item is { term: string; rank: number } => item.rank !== null)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, MAX_SUGGESTIONS)
    .map((item) => item.term)
}

// ---------- Recent searches (localStorage) ----------

// Every storage call is wrapped, because localStorage can throw in private mode,
// when the quota is full, or when it is disabled. Corrupt data is ignored.
const readHistory = (): string[] => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .slice(0, MAX_HISTORY)
  } catch {
    return []
  }
}

const writeHistory = (terms: string[]) => {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(terms))
  } catch {
    // Storage unavailable: history still works for this session, it just is not saved.
  }
}

// ---------- Hook ----------

export const useSearch = () => {
  const allProducts = useProductsStore((state) => state.allProducts)

  // `query` is what the user typed. `debouncedQuery` is the value that actually drives results.
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<string[]>(readHistory)

  // Debounce: every change restarts the timer. Cleanup cancels the previous timer,
  // so only the last keystroke in a burst starts a search. Unmounting also cancels it.
  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) return

    const timer = setTimeout(() => setDebouncedQuery(trimmed), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query])

  // Public search function. Clearing the query applies immediately, without the debounce.
  const search = useCallback((value: string) => {
    setQuery(value)
    if (!value.trim()) setDebouncedQuery('')
  }, [])

  // Results are derived from debouncedQuery rather than stored. A result can only ever
  // belong to the query it was computed from, so an older search cannot overwrite a newer one.
  const searchResults = useMemo(
    () => rankProducts(allProducts, debouncedQuery),
    [allProducts, debouncedQuery]
  )

  // True while the typed text differs from the text that has been searched.
  const isSearching = query.trim() !== debouncedQuery

  const suggestions = useMemo(
    () => buildSuggestions(allProducts, debouncedQuery, recentSearches),
    [allProducts, debouncedQuery, recentSearches]
  )

  // Saves a term to history after the user acts on it. Moves repeats to the top.
  const commitSearch = useCallback(
    (term: string) => {
      const clean = term.trim()
      if (!clean) return

      const next = [
        clean,
        ...recentSearches.filter((item) => item.toLowerCase() !== clean.toLowerCase()),
      ].slice(0, MAX_HISTORY)

      writeHistory(next)
      setRecentSearches(next)
    },
    [recentSearches]
  )

  const removeRecentSearch = useCallback(
    (term: string) => {
      const next = recentSearches.filter((item) => item.toLowerCase() !== term.toLowerCase())
      writeHistory(next)
      setRecentSearches(next)
    },
    [recentSearches]
  )

  const clearRecentSearches = useCallback(() => {
    writeHistory([])
    setRecentSearches([])
  }, [])

  return {
    query,
    searchResults,
    isSearching,
    search,
    suggestions,
    recentSearches,
    commitSearch,
    removeRecentSearch,
    clearRecentSearches,
  }
}

export type SearchState = ReturnType<typeof useSearch>