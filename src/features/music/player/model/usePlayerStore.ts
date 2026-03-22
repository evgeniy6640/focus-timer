import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Track } from '@/entities/track/model/types'

export const usePlayerStore = defineStore('player', () => {
  const currentTrack = ref<Track | null>(null)
  const isPlaying = ref(false)
  const audio = new Audio()

  const currentTrackId = computed(() => currentTrack.value?.id ?? null)

  audio.addEventListener('ended', () => {
    isPlaying.value = false
  })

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

  return {
    currentTrack,
    currentTrackId,
    isPlaying,
    playTrack,
    pause,
    toggleTrack,
  }
})
