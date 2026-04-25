<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useTrackLibraryStore } from '@/entities/track/model/useTrackLibraryStore'
import TrackListItem from '@/entities/track/ui/TrackListItem.vue'
import { usePlayerStore } from '@/features/music/player/model/usePlayerStore'

const playerStore = usePlayerStore()
const trackLibraryStore = useTrackLibraryStore()
const { tracks, isLoading, errorMessage, hasTracks } =
  storeToRefs(trackLibraryStore)

watch(
  tracks,
  (value) => {
    playerStore.setPlaylist(value)
  },
  { immediate: true },
)

onMounted(() => {
  void trackLibraryStore.loadTracks()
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

    <div v-else class="space-y-3">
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
