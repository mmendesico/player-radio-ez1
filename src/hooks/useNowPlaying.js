import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FALLBACK_SONG, RADIO_CONFIG } from '@/config/radio'

const initialState = {
  data: null,
  error: null,
  isLoading: true,
  retryCount: 0,
}

export function useNowPlaying() {
  const abortRef = useRef(null)
  const retryTimeoutRef = useRef(null)
  const [state, setState] = useState(initialState)

  const fetchNowPlaying = useCallback(async ({ retryCount = 0 } = {}) => {
    abortRef.current?.abort()
    window.clearTimeout(retryTimeoutRef.current)

    const controller = new AbortController()
    abortRef.current = controller

    setState((current) => ({
      ...current,
      error: null,
      isLoading: !current.data,
    }))

    try {
      const response = await fetch(RADIO_CONFIG.nowPlayingUrl, {
        cache: 'no-store',
        signal: controller.signal,
      })

      if (!response.ok) {
        throw new Error(`Metadata request failed with ${response.status}`)
      }

      const data = await response.json()
      setState({ data, error: null, isLoading: false, retryCount: 0 })
      return data
    } catch (error) {
      if (error.name === 'AbortError') {
        return null
      }

      setState((current) => ({
        ...current,
        error,
        isLoading: false,
        retryCount,
      }))

      const nextRetryCount = Math.min(retryCount + 1, 6)
      const retryDelay = RADIO_CONFIG.metadataRetryMs * nextRetryCount
      retryTimeoutRef.current = window.setTimeout(() => {
        fetchNowPlaying({ retryCount: nextRetryCount })
      }, retryDelay)

      return null
    }
  }, [])

  useEffect(() => {
    fetchNowPlaying()
    const intervalId = window.setInterval(fetchNowPlaying, RADIO_CONFIG.metadataRefreshMs)

    return () => {
      abortRef.current?.abort()
      window.clearTimeout(retryTimeoutRef.current)
      window.clearInterval(intervalId)
    }
  }, [fetchNowPlaying])

  return useMemo(() => {
    const song = state.data?.now_playing?.song || FALLBACK_SONG
    const nextSong = state.data?.playing_next?.song || null

    return {
      data: state.data,
      duration: state.data?.now_playing?.duration || 0,
      elapsed: state.data?.now_playing?.elapsed || 0,
      error: state.error,
      fetchNowPlaying,
      isLoading: state.isLoading,
      listeners: state.data?.listeners?.total || 0,
      nextSong,
      retryCount: state.retryCount,
      song,
      stationName: state.data?.station?.name || RADIO_CONFIG.stationFallbackName,
    }
  }, [fetchNowPlaying, state])
}
