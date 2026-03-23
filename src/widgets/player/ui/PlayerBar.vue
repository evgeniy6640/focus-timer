<script setup lang="ts">
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-vue-next'
import { formatTrackDuration } from '@/shared/lib/time/formatTrackDuration'
import { formatPlayerTime } from '@/shared/lib/time/formatPlayerTime'
import { usePlayerStore } from '@/features/music/player/model/usePlayerStore'

const playerStore = usePlayerStore()

async function handleToggle() {
  if (!playerStore.currentTrack) return

  await playerStore.toggleTrack(playerStore.currentTrack)
}

function handleSeek(event: Event) {
  const target = event.target as HTMLInputElement
  playerStore.seek(Number(target.value))
}

function handleVolumeChange(event: Event) {
  const target = event.target as HTMLInputElement
  playerStore.setVolume(Number(target.value))
}
</script>

<template>
  <div
    v-if="playerStore.currentTrack"
    class="fixed bottom-32 sm:bottom-35 sm:left-10 sm:right-10 left-5 right-5 z-40 rounded-2xl border border-black/5 bg-white/95 p-3 shadow-sm backdrop-blur lg:left-50 xl:right-50 lg:right-10 md:left-50 max-w-7xl m-auto"
  >
    <div class="space-y-3">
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

      <div class="space-y-2">
        <input
          type="range"
          min="0"
          :max="playerStore.durationSec || playerStore.currentTrack.durationSec"
          :value="playerStore.currentTimeSec"
          class="w-full"
          @input="handleSeek"
        />

        <div class="flex items-center justify-between text-xs text-gray-500">
          <span>{{ formatPlayerTime(playerStore.currentTimeSec) }}</span>
          <span>{{
            formatPlayerTime(
              playerStore.durationSec || playerStore.currentTrack.durationSec,
            )
          }}</span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <Volume2 class="h-4 w-4 text-gray-500" />

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          :value="playerStore.volume"
          class="w-full md:max-w-40"
          @input="handleVolumeChange"
        />
      </div>
    </div>
  </div>
</template>
