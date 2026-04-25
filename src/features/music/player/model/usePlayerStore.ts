import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Track } from '@/entities/track/model/types'
import { usePlayerAutoplayStore } from '@/features/music/player/model/usePlayerAutoplayStore'

type PlayNextOptions = {
  wrap?: boolean
}

export const usePlayerStore = defineStore('player', () => {
  const playerAutoplayStore = usePlayerAutoplayStore()
  const currentTrack = ref<Track | null>(null)
  const isPlaying = ref(false)
  const playlist = ref<Track[]>([])
  const currentTimeSec = ref(0)
  const durationSec = ref(0)
  const volume = ref(1)

  const audio = new Audio()
  audio.volume = volume.value

  const currentTrackId = computed(() => currentTrack.value?.id ?? null)

  const currentTrackIndex = computed(() => {
    if (!currentTrack.value) return -1

    return playlist.value.findIndex(
      (track) => track.id === currentTrack.value?.id,
    )
  })

  const hasPrevious = computed(() => currentTrackIndex.value > 0)
  const hasNext = computed(() => {
    return (
      currentTrackIndex.value >= 0 &&
      currentTrackIndex.value < playlist.value.length - 1
    )
  })

  const progressPercent = computed(() => {
    if (!durationSec.value || durationSec.value <= 0) return 0
    return Math.min(100, (currentTimeSec.value / durationSec.value) * 100)
  })

  audio.addEventListener('loadedmetadata', () => {
    durationSec.value = Number.isFinite(audio.duration) ? audio.duration : 0
  })

  audio.addEventListener('timeupdate', () => {
    currentTimeSec.value = Number.isFinite(audio.currentTime)
      ? audio.currentTime
      : 0
  })

  audio.addEventListener('ended', async () => {
    currentTimeSec.value = durationSec.value

    if (playerAutoplayStore.isAutoplayEnabled && playlist.value.length > 0) {
      await playNext({ wrap: true })
      return
    }

    isPlaying.value = false
  })

  audio.addEventListener('error', () => {
    isPlaying.value = false
    console.error('Audio playback error')
  })

  function setPlaylist(tracks: Track[]) {
    playlist.value = tracks
  }

  async function playTrack(track: Track) {
    try {
      const isNewTrack = currentTrack.value?.id !== track.id

      if (isNewTrack) {
        audio.pause()
        isPlaying.value = false
        currentTimeSec.value = 0
        durationSec.value = track.durationSec

        audio.src = track.audioUrl
        currentTrack.value = track
      }

      await audio.play()
      isPlaying.value = true
    } catch (error) {
      isPlaying.value = false
      console.error('Failed to play track:', error)
    }
  }

  function pause() {
    audio.pause()
    isPlaying.value = false
  }

  async function toggleTrack(track: Track) {
    const isCurrentTrack = currentTrack.value?.id === track.id

    if (isCurrentTrack && isPlaying.value) {
      pause()
      return
    }

    await playTrack(track)
  }

  function getNextTrack(options: PlayNextOptions = {}) {
    if (playlist.value.length === 0) return null

    const nextTrack = playlist.value[currentTrackIndex.value + 1]
    if (nextTrack) return nextTrack

    if (options.wrap) {
      return playlist.value[0] ?? null
    }

    return null
  }

  async function playNext(options: PlayNextOptions = {}) {
    const nextTrack = getNextTrack(options)
    if (!nextTrack) return

    if (nextTrack.id === currentTrack.value?.id) {
      seek(0)
    }

    await playTrack(nextTrack)
  }

  async function playPrevious() {
    if (!hasPrevious.value) return

    const previousTrack = playlist.value[currentTrackIndex.value - 1]
    if (!previousTrack) return

    await playTrack(previousTrack)
  }

  function seek(nextTimeSec: number) {
    const safeTime = Math.max(0, Math.min(nextTimeSec, durationSec.value || 0))
    audio.currentTime = safeTime
    currentTimeSec.value = safeTime
  }

  function setVolume(nextVolume: number) {
    const safeVolume = Math.max(0, Math.min(nextVolume, 1))
    volume.value = safeVolume
    audio.volume = safeVolume
  }

  return {
    currentTrack,
    currentTrackId,
    currentTrackIndex,
    isPlaying,
    playlist,
    currentTimeSec,
    durationSec,
    volume,
    progressPercent,
    hasPrevious,
    hasNext,
    setPlaylist,
    playTrack,
    pause,
    toggleTrack,
    playNext,
    playPrevious,
    seek,
    setVolume,
  }
})
