"use client"

import { useState, useEffect, useCallback } from "react"

interface UseApiDataOptions<T> {
  /** Async function that fetches data from API */
  fetcher: () => Promise<T | null>
  /** Static fallback data to use if API returns null/empty */
  fallback?: T
  /** Dependencies array to re-fetch when changed */
  deps?: any[]
  /** Whether to skip fetching (e.g., when slug is not yet available) */
  skip?: boolean
  /** Custom check for whether the data is valid/non-empty */
  isValid?: (data: T) => boolean
}

interface UseApiDataResult<T> {
  /** The data - either from API or fallback */
  data: T | null
  /** True while the initial fetch is in progress */
  loading: boolean
  /** True if using fallback data (API returned nothing) */
  isFallback: boolean
  /** Error message if fetch failed */
  error: string | null
  /** Manually trigger a re-fetch */
  refetch: () => void
}

/**
 * Hook that fetches data from API with automatic fallback to static data.
 * Shows loading state while fetching, then renders API data if available,
 * or falls back to static data if API returns nothing.
 */
export function useApiData<T>({
  fetcher,
  fallback,
  deps = [],
  skip = false,
  isValid,
}: UseApiDataOptions<T>): UseApiDataResult<T> {
  const [data, setData] = useState<T | null>(fallback ?? null)
  const [loading, setLoading] = useState(!skip)
  const [isFallback, setIsFallback] = useState(!!fallback)
  const [error, setError] = useState<string | null>(null)

  const defaultIsValid = useCallback((d: T) => {
    if (d === null || d === undefined) return false
    if (Array.isArray(d)) return d.length > 0
    if (typeof d === "object") return Object.keys(d as object).length > 0
    return true
  }, [])

  const checkValid = isValid || defaultIsValid

  const doFetch = useCallback(async () => {
    if (skip) return

    setLoading(true)
    setError(null)

    try {
      const result = await fetcher()

      if (result && checkValid(result)) {
        setData(result)
        setIsFallback(false)
      } else if (fallback) {
        setData(fallback)
        setIsFallback(true)
      } else {
        setData(null)
        setIsFallback(false)
      }
    } catch (err: any) {
      console.warn("API fetch failed, using fallback:", err?.message)
      setError(err?.message || "Failed to fetch data")
      if (fallback) {
        setData(fallback)
        setIsFallback(true)
      }
    } finally {
      setLoading(false)
    }
  }, [skip, fetcher, fallback, checkValid])

  useEffect(() => {
    doFetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, skip])

  return { data, loading, isFallback, error, refetch: doFetch }
}
