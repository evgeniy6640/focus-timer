import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Track } from '@/entities/track/model/types'

export const usePlayerStore = defineStore('player', () => {
  const currentTrack = ref<Track | null>(null)
  const isPlaying = ref(false)
  const playlist = ref<Track[]>([])
  const audio = new Audio()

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

  audio.addEventListener('ended', async () => {
    if (hasNext.value) {
      await playNext()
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

  async function playNext() {
    if (!hasNext.value) return

    const nextTrack = playlist.value[currentTrackIndex.value + 1]
    if (!nextTrack) return

    await playTrack(nextTrack)
  }

  async function playPrevious() {
    if (!hasPrevious.value) return

    const previousTrack = playlist.value[currentTrackIndex.value - 1]
    if (!previousTrack) return

    await playTrack(previousTrack)
  }

  return {
    currentTrack,
    currentTrackId,
    currentTrackIndex,
    isPlaying,
    playlist,
    hasPrevious,
    hasNext,
    setPlaylist,
    playTrack,
    pause,
    toggleTrack,
    playNext,
    playPrevious,
  }
})
