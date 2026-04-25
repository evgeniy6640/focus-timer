import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { Track } from './types'
import { trackRepository } from '@/entities/track/api'

export const useTrackLibraryStore = defineStore('track-library', () => {
  const tracks = ref<Track[]>([])
  const isLoading = ref(false)
  const errorMessage = ref('')
  const hasLoaded = ref(false)

  const hasTracks = computed(() => tracks.value.length > 0)

  async function loadTracks(force = false) {
    if (isLoading.value) return
    if (!force && hasLoaded.value) return

    isLoading.value = true
    errorMessage.value = ''

    try {
      tracks.value = await trackRepository.list()
      hasLoaded.value = true
    } catch {
      errorMessage.value = 'Не удалось загрузить список треков'
    } finally {
      isLoading.value = false
    }
  }

  return {
    tracks,
    isLoading,
    errorMessage,
    hasTracks,
    hasLoaded,
    loadTracks,
  }
})
