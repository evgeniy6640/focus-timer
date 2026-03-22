<script setup lang="ts">
import type { Track } from '@/entities/track/model/types'
import { formatTrackDuration } from '@/shared/lib/time/formatTrackDuration'

defineProps<{
  track: Track
  isCurrent: boolean
  isPlaying: boolean
}>()

const emit = defineEmits<{
  toggle: []
}>()
</script>

<template>
  <article
    class="rounded-2xl border p-4 transition-colors"
    :class="isCurrent ? 'border-gray-900 bg-gray-50' : 'border-black/10'"
  >
    <div class="flex items-center gap-4">
      <img
        v-if="track.coverUrl"
        :src="track.coverUrl"
        :alt="track.title"
        class="h-16 w-16 rounded-xl object-cover"
      />

      <div
        v-else
        class="flex h-16 w-16 items-center justify-center rounded-xl bg-gray-100 text-xs text-gray-400"
      >
        No Cover
      </div>

      <div class="min-w-0 flex-1">
        <h3 class="truncate text-base font-semibold">
          {{ track.title }}
        </h3>

        <p class="mt-1 truncate text-sm text-gray-500">
          {{ track.artist }}
        </p>

        <p class="mt-1 text-sm text-gray-500">
          {{ formatTrackDuration(track.durationSec) }}
        </p>
      </div>

      <button
        class="rounded-xl border px-4 py-2 text-sm font-medium"
        @click="emit('toggle')"
      >
        {{ isCurrent && isPlaying ? 'Пауза' : 'Играть' }}
      </button>
    </div>
  </article>
</template>
