<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { trackRepository } from '@/entities/track/api'
import type { Track } from '@/entities/track/model/types'
import TrackListItem from '@/entities/track/ui/TrackListItem.vue'
import { usePlayerStore } from '@/features/music/player/model/usePlayerStore'

const playerStore = usePlayerStore()

const tracks = ref<Track[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

async function loadTracks() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    tracks.value = await trackRepository.list()
  } catch {
    errorMessage.value = 'Не удалось загрузить список треков'
  } finally {
    isLoading.value = false
  }
}

const hasTracks = computed(() => tracks.value.length > 0)

watch(
  tracks,
  (value) => {
    if (value.length > 0) {
      playerStore.setPlaylist(value)
    }
  },
  { immediate: true },
)

onMounted(() => {
  loadTracks()
})
</script>

<template>
  <section
    class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col justify-center"
  >
    <header class="space-y-3 text-center mb-5">
      <h1 class="text-3xl font-bold text-white sm:text-4xl mt-2">Музыка</h1>
    </header>
    <p v-if="isLoading" class="text-sm text-white/60">Загрузка...</p>

    <p v-else-if="errorMessage" class="text-sm text-red-500">
      {{ errorMessage }}
    </p>

    <p v-else-if="!hasTracks" class="text-sm text-white/60">
      Пока нет доступных треков
    </p>

    <div v-else class="space-y-3 pb-2">
      <TrackListItem
        v-for="track in tracks"
        :key="track.id"
        :track="track"
        :is-current="playerStore.currentTrackId === track.id"
        :is-playing="playerStore.isPlaying"
        @toggle="playerStore.toggleTrack(track)"
      />
    </div>
  </section>
</template>
