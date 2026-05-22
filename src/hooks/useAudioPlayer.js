import { useCallback, useEffect, useRef, useState } from 'react'
import { RADIO_CONFIG } from '@/config/radio'

const VOLUME_STORAGE_KEY = 'ez1fm_volume'

function getInitialVolume() {
  const savedVolume = window.localStorage.getItem(VOLUME_STORAGE_KEY)
  const parsedVolume = Number(savedVolume)
  return Number.isFinite(parsedVolume) ? Math.min(Math.max(parsedVolume, 0), 1) : 0.8
}

export function useAudioPlayer({ onPlayRequested } = {}) {
  const audioRef = useRef(null)
  const reconnectTimeoutRef = useRef(null)
  const shouldReconnectRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [streamError, setStreamError] = useState(null)
  const [volume, setVolumeState] = useState(getInitialVolume)
  const initialVolumeRef = useRef(volume)

  const stopReconnectTimer = useCallback(() => {
    window.clearTimeout(reconnectTimeoutRef.current)
    reconnectTimeoutRef.current = null
  }, [])

  const startStream = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      stopReconnectTimer()
      setStreamError(null)
      shouldReconnectRef.current = true
      audio.src = RADIO_CONFIG.streamUrl
      await audio.play()
      setIsPlaying(true)
      onPlayRequested?.()
    } catch (error) {
      setIsPlaying(false)
      setStreamError(error)
    }
  }, [onPlayRequested, stopReconnectTimer])

  const stopStream = useCallback(() => {
    const audio = audioRef.current
    shouldReconnectRef.current = false
    stopReconnectTimer()

    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }

    setIsPlaying(false)
  }, [stopReconnectTimer])

  const reconnectStream = useCallback(() => {
    if (!shouldReconnectRef.current || reconnectTimeoutRef.current) return

    reconnectTimeoutRef.current = window.setTimeout(() => {
      reconnectTimeoutRef.current = null
      startStream()
    }, RADIO_CONFIG.streamReconnectMs)
  }, [startStream])

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = initialVolumeRef.current
    audioRef.current = audio

    const handlePlaying = () => {
      setIsPlaying(true)
      setStreamError(null)
    }
    const handlePause = () => setIsPlaying(false)
    const handleError = () => {
      setIsPlaying(false)
      setStreamError(new Error('Stream unavailable'))
      reconnectStream()
    }
    const handleEnded = () => reconnectStream()
    const handleStalled = () => reconnectStream()

    audio.addEventListener('playing', handlePlaying)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('error', handleError)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('stalled', handleStalled)

    return () => {
      shouldReconnectRef.current = false
      stopReconnectTimer()
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
      audio.removeEventListener('playing', handlePlaying)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('error', handleError)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('stalled', handleStalled)
    }
  }, [reconnectStream, stopReconnectTimer])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
    window.localStorage.setItem(VOLUME_STORAGE_KEY, String(volume))
  }, [volume])

  const setVolume = useCallback((nextVolume) => {
    setVolumeState(Math.min(Math.max(nextVolume, 0), 1))
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      stopStream()
    } else {
      startStream()
    }
  }, [isPlaying, startStream, stopStream])

  return {
    audioRef,
    isPlaying,
    setVolume,
    streamError,
    togglePlay,
    volume,
  }
}
