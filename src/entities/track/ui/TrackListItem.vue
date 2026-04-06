<script setup lang="ts">
import type { Track } from '@/entities/track/model/types'
import { Pause, Play } from 'lucide-vue-next'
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
    class="rounded-[28px] border border-white/8 py-4 pl-5 pr-6 bg-grey-1 shadow-soft transition-colors"
    :class="
      isCurrent ? 'border-gray-900 bg-white text-black' : 'border-black/10'
    "
  >
    <div class="flex items-center gap-4">
      <img
        v-if="track.coverUrl"
        :src="track.coverUrl"
        :alt="track.title"
        class="h-16 w-16 rounded-[16px] object-cover"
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

        <p class="mt-1 truncate text-sm">
          {{ track.artist }}
        </p>

        <p class="mt-1 text-sm text-white/60">
          {{ formatTrackDuration(track.durationSec) }}
        </p>
      </div>

      <button
        class="rounded-[14px] border p-3 text-sm font-medium cursor-pointer hover:bg-accent transition-colors"
        :aria-label="isCurrent && isPlaying ? 'Пауза' : 'Играть'"
        :class="isCurrent ? 'bg-grey-2 text-white' : 'bg-white text-black'"
        @click="emit('toggle')"
      >
        <Pause v-if="isCurrent && isPlaying" class="h-5 w-5" />
        <Play v-else class="h-5 w-5" />
      </button>
    </div>
  </article>
</template>
