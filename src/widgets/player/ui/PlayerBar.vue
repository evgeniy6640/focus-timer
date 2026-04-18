<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-vue-next'
import { formatTrackDuration } from '@/shared/lib/time/formatTrackDuration'
import { formatPlayerTime } from '@/shared/lib/time/formatPlayerTime'
import { usePlayerStore } from '@/features/music/player/model/usePlayerStore'

const playerStore = usePlayerStore()
const isVolumeVisible = ref(false)
const playerBarRef = ref<HTMLElement | null>(null)
const volumeWrapperRef = ref<HTMLElement | null>(null)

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

function toggleVolume() {
  isVolumeVisible.value = !isVolumeVisible.value
}

function handleClickOutside(event: MouseEvent) {
  const target = event.target as Node | null

  if (!volumeWrapperRef.value || !target) return

  if (!volumeWrapperRef.value.contains(target)) {
    isVolumeVisible.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

defineExpose({
  getBottomOverlayElement: () => playerBarRef.value,
})
</script>

<template>
  <div
    ref="playerBarRef"
    class="fixed bg-grey-4 rounded-t-2xl z-40 backdrop-blur max-w-325 m-auto bottom-0 left-2.5 right-2.5 sm:left-7 sm:right-7 md:left-47.5 lg:left-47 lg:right-7 xl:right-47 pb-32 md:pb-0 sm:pb-35"
  >
    <div v-if="playerStore.currentTrack" class="rounded-2xl md:pb-8">
      <div class="space-y-3 mt-3 px-3 -mb-4">
        <div
          class="flex items-center border border-white/8 gap-3 sm:mb-2 pl-4 pr-4 sm:pr-6 py-3 bg-grey-1 rounded-[20px] mb-1 shadow-soft"
        >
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
            <p class="truncate text-xs text-white">
              {{ playerStore.currentTrack.artist }}
            </p>
            <p class="mt-1 text-xs text-gray-400">
              {{ formatTrackDuration(playerStore.currentTrack.durationSec) }}
            </p>
          </div>

          <div ref="volumeWrapperRef" class="flex items-center gap-2">
            <button
              class="relative rounded-xl border p-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer hover:bg-accent"
              :disabled="!playerStore.hasPrevious"
              @click="playerStore.playPrevious()"
            >
              <SkipBack class="h-4 w-4" />
            </button>

            <button
              class="rounded-xl bg-white p-2 text-black cursor-pointer hover:bg-accent"
              @click="handleToggle"
            >
              <Pause v-if="playerStore.isPlaying" class="h-4 w-4" />
              <Play v-else class="h-4 w-4" />
            </button>

            <button
              class="rounded-xl border p-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer hover:bg-accent"
              :disabled="!playerStore.hasNext"
              @click="playerStore.playNext()"
            >
              <SkipForward class="h-4 w-4" />
            </button>

            <button
              type="button"
              class="rounded-xl border p-2 cursor-pointer transition-colors"
              :class="
                isVolumeVisible ? 'bg-white shadow-sm' : 'hover:bg-accent'
              "
              @click.stop="toggleVolume"
            >
              <Volume2
                class="h-4 w-4"
                :class="isVolumeVisible ? 'text-black' : 'text-white'"
              />
            </button>

            <div
              v-if="isVolumeVisible"
              class="absolute -right-9.25 sm:-right-7.25 -top-20 px-4 py-2 pt-3 pb-2.5 border rounded-full bg-grey-1 -rotate-90 cursor-pointer z-30"
            >
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                :value="playerStore.volume"
                @input="handleVolumeChange"
                @click.stop
              />
            </div>
          </div>
        </div>

        <div class="space-y-1 p-1 sm:mb-0 mb-1">
          <input
            type="range"
            min="0"
            :max="
              playerStore.durationSec || playerStore.currentTrack.durationSec
            "
            :value="playerStore.currentTimeSec"
            class="w-full"
            @input="handleSeek"
          />

          <div
            class="flex items-center justify-between text-xs text-white px-2"
          >
            <span>{{ formatPlayerTime(playerStore.currentTimeSec) }}</span>
            <span>{{
              formatPlayerTime(
                playerStore.durationSec || playerStore.currentTrack.durationSec,
              )
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
