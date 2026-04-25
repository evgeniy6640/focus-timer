import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Track } from '@/entities/track/model/types'
import { createAudioPlayerController } from '@/features/music/player/lib/createAudioPlayerController'
import { usePlayerAutoplayStore } from '@/features/music/player/model/usePlayerAutoplayStore'

type PlayNextOptions = {
  wrap?: boolean
}

export const usePlayerStore = defineStore('player', () => {
  const playerAutoplayStore = usePlayerAutoplayStore()
  const currentTrack = ref<Track | null>(null)
  const playlist = ref<Track[]>([])
  const playerController = createAudioPlayerController({
    onEnded: async () => {
      if (playerAutoplayStore.isAutoplayEnabled && hasNext.value) {
        await playNext()
      }
    },
    onError: (error) => {
      console.error('Failed to play track:', error)
    },
  })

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

  function setPlaylist(tracks: Track[]) {
    playlist.value = tracks

    if (!currentTrackId.value) return

    const nextCurrentTrack =
      tracks.find((track) => track.id === currentTrackId.value) ?? null

  audio.addEventListener('ended', async () => {
    currentTimeSec.value = durationSec.value

    if (playerAutoplayStore.isAutoplayEnabled && playlist.value.length > 0) {
      await playNext({ wrap: true })
      return
    }

    currentTrack.value = null
    playerController.stop()
  }

  async function playTrack(track: Track) {
    try {
      const isNewTrack = currentTrack.value?.id !== track.id

      if (isNewTrack) {
        playerController.pause()
        playerController.setSource(track.audioUrl, track.durationSec)
        currentTrack.value = track
      }

      await playerController.play()
    } catch (error) {
      console.error('Failed to play track:', error)
    }
  }

  function pause() {
    playerController.pause()
  }

  async function toggleTrack(track: Track) {
    const isCurrentTrack = currentTrack.value?.id === track.id

    if (isCurrentTrack && playerController.isPlaying.value) {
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
    playerController.seek(nextTimeSec)
  }

  function setVolume(nextVolume: number) {
    playerController.setVolume(nextVolume)
  }

  return {
    currentTrack,
    currentTrackId,
    currentTrackIndex,
    isPlaying: playerController.isPlaying,
    playlist,
    currentTimeSec: playerController.currentTimeSec,
    durationSec: playerController.durationSec,
    volume: playerController.volume,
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
