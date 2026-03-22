<script setup lang="ts">
import { Pause, Play, SkipBack, SkipForward } from 'lucide-vue-next'
import { formatTrackDuration } from '@/shared/lib/time/formatTrackDuration'
import { usePlayerStore } from '@/features/music/player/model/usePlayerStore'

const playerStore = usePlayerStore()

async function handleToggle() {
  if (!playerStore.currentTrack) return

  await playerStore.toggleTrack(playerStore.currentTrack)
}
</script>

<template>
  <div
    v-if="playerStore.currentTrack"
    class="fixed bottom-22 left-3 right-3 z-40 rounded-2xl border border-black/5 bg-white/95 p-3 shadow-sm backdrop-blur md:bottom-6 md:left-76 md:right-6"
  >
    <div class="flex items-center gap-3">
      <img
        v-if="playerStore.currentTrack.coverUrl"
        :src="playerStore.currentTrack.coverUrl"
        :alt="playerStore.currentTrack.title"
        class="h-12 w-12 rounded-xl object-cover"
      />

      <div
        v-else
        class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 text-xs text-gray-400"
      >
        No Cover
      </div>

      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold">
          {{ playerStore.currentTrack.title }}
        </p>
        <p class="truncate text-xs text-gray-500">
          {{ playerStore.currentTrack.artist }}
        </p>
        <p class="mt-1 text-xs text-gray-400">
          {{ formatTrackDuration(playerStore.currentTrack.durationSec) }}
        </p>
      </div>

      <div class="flex items-center gap-2">
        <button
          class="rounded-xl border p-2 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!playerStore.hasPrevious"
          @click="playerStore.playPrevious()"
        >
          <SkipBack class="h-4 w-4" />
        </button>

        <button
          class="rounded-xl bg-gray-900 p-2 text-white"
          @click="handleToggle"
        >
          <Pause v-if="playerStore.isPlaying" class="h-4 w-4" />
          <Play v-else class="h-4 w-4" />
        </button>

        <button
          class="rounded-xl border p-2 disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="!playerStore.hasNext"
          @click="playerStore.playNext()"
        >
          <SkipForward class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>
