export const RADIO_CONFIG = {
  stationFallbackName: 'Estação Pop',
  streamUrl: import.meta.env.VITE_RADIO_STREAM_URL || 'https://azura.ez1fm.com/listen/pop/radio.mp3',
  nowPlayingUrl: import.meta.env.VITE_RADIO_NOW_PLAYING_URL || 'https://azura.ez1fm.com/api/nowplaying/pop',
  metadataRefreshMs: 10000,
  metadataRetryMs: 5000,
  streamReconnectMs: 3000,
}

export const FALLBACK_SONG = {
  title: 'EZ1 FM',
  artist: 'Ao vivo',
  art: '/assets/ez1-logo.png',
}
