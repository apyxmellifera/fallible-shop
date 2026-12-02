// src/features/search/hooks/useSearch.ts

import { useState, useCallback, useEffect, useMemo } from 'react'
import { useProductsStore } from '@/features/products/store'
import { buildSuggestions, rankProducts } from '../utils/search.utils'

const HISTORY_KEY = 'search_history'
const MAX_HISTORY = 10
const DEBOUNCE_MS = 300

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
