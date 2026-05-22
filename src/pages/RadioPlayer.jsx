import React, { useEffect, useMemo, useState } from 'react'
import AdBanner from '@/components/radio/AdBanner'
import NextSong from '@/components/radio/NextSong'
import NowPlaying from '@/components/radio/NowPlaying'
import ProgressBar from '@/components/radio/ProgressBar'
import RadioClock from '@/components/radio/RadioClock'
import RadioControls from '@/components/radio/RadioControls'
import RadioHeader from '@/components/radio/RadioHeader'
import SocialNotification from '@/components/radio/SocialNotification'
import { useAudioPlayer } from '@/hooks/useAudioPlayer'
import { useNowPlaying } from '@/hooks/useNowPlaying'

export default function RadioPlayer() {
  const {
    duration,
    elapsed: serverElapsed,
    error: metadataError,
    fetchNowPlaying,
    isLoading,
    nextSong,
    song,
    stationName,
  } = useNowPlaying()
  const [elapsed, setElapsed] = useState(serverElapsed)
  const { isPlaying, setVolume, streamError, togglePlay, volume } = useAudioPlayer({
    onPlayRequested: fetchNowPlaying,
  })

  useEffect(() => {
    setElapsed(serverElapsed)
  }, [serverElapsed, song?.title, song?.artist])

  useEffect(() => {
    if (!isPlaying) return undefined

    const timerId = window.setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [isPlaying])

  const artUrl = song?.art || '/assets/ez1-logo.png'
  const statusMessage = useMemo(() => {
    if (streamError) return 'Reconectando transmissão...'
    if (metadataError) return 'Metadata temporariamente indisponível'
    if (isLoading) return 'Carregando metadata...'
    return null
  }, [isLoading, metadataError, streamError])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-inter select-none">
      {artUrl && (
        <div className="absolute inset-0 z-0">
          <img
            key={artUrl}
            src={artUrl}
            alt=""
            className="w-full h-full object-cover scale-110 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        </div>
      )}

      {!artUrl && (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
      )}

      <RadioHeader stationName={stationName} />

      {statusMessage && (
        <div className="absolute top-[112px] md:top-[132px] left-1/2 -translate-x-1/2 z-20 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white/60 backdrop-blur">
          {statusMessage}
        </div>
      )}

      <SocialNotification />
      <RadioClock elapsed={elapsed} duration={duration} />
      <NowPlaying song={song} />
      <NextSong song={nextSong ? { title: nextSong.title, artist: nextSong.artist, art: nextSong.art } : null} />
      <ProgressBar elapsed={elapsed} duration={duration} />
      <AdBanner />
      <RadioControls
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        volume={volume}
        onVolumeChange={setVolume}
      />
    </div>
  )
}
