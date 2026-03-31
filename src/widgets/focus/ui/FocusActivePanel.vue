<script setup lang="ts">
import { Pause, Play } from 'lucide-vue-next'

defineProps<{
  title: string
  displayTime: string
  isRunning: boolean
}>()

const emit = defineEmits<{
  pause: []
  resume: []
  cancel: []
  finish: []
}>()
</script>

<template>
  <div
    class="min-h-[calc(100vh-80px)] flex flex-col justify-center gap-5 font-consolas text-3xl sm:text-4xl md:pb-0 sm:pb-40 pb-20 text-center"
  >
    <h1 class="bg-grey-1 rounded-full pt-4 pb-5 px-8">
      <span
        class="sm:text-5xl text-3xl font-semibold underline underline-offset-4 line-clamp-2"
      >
        {{ title }}
      </span>
    </h1>

    <div class="text-5xl font-bold tabular-nums">
      {{ displayTime }}
    </div>

    <div
      class="flex gap-3 bg-grey-1 rounded-full sm:px-6 px-4 py-4 text-2xl justify-between"
    >
      <button
        class="rounded-full bg-grey-2 px-5 sm:px-8 py-2 sm:text-2xl text-sm cursor-pointer hover:bg-accent transition-colors w-full"
        @click="emit('cancel')"
      >
        Отменить
      </button>

      <button
        v-if="isRunning"
        class="text-white cursor-pointer hover:text-accent transition-colors sm:px-2 px-1"
        @click="emit('pause')"
      >
        <svg
          class="sm:w-15 sm:h-15 w-12 h-12"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 6C2 4.11438 2 3.17157 2.58579 2.58579C3.17157 2 4.11438 2 6 2C7.88562 2 8.82843 2 9.41421 2.58579C10 3.17157 10 4.11438 10 6V18C10 19.8856 10 20.8284 9.41421 21.4142C8.82843 22 7.88562 22 6 22C4.11438 22 3.17157 22 2.58579 21.4142C2 20.8284 2 19.8856 2 18V6Z"
            fill="currnetColor"
          />
          <path
            d="M14 6C14 4.11438 14 3.17157 14.5858 2.58579C15.1716 2 16.1144 2 18 2C19.8856 2 20.8284 2 21.4142 2.58579C22 3.17157 22 4.11438 22 6V18C22 19.8856 22 20.8284 21.4142 21.4142C20.8284 22 19.8856 22 18 22C16.1144 22 15.1716 22 14.5858 21.4142C14 20.8284 14 19.8856 14 18V6Z"
            fill="currnetColor"
          />
        </svg>
      </button>

      <button
        v-else
        class="text-white cursor-pointer hover:text-accent transition-colors sm:px-2 px-1"
        @click="emit('resume')"
      >
        <svg
          class="sm:w-15 sm:h-15 w-12 h-12"
          width="800"
          height="800"
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M637.586 311.748L257.209 80.2114C193.526 41.4717 114.28 90.4845 114.28 168.473V631.523C114.28 709.613 193.526 758.525 257.209 719.785L637.586 488.365C701.746 449.32 701.746 350.792 637.586 311.748Z"
            fill="currentColor"
          />
        </svg>
      </button>

      <button
        class="rounded-full bg-grey-2 px-5 sm:px-8 py-2 sm:text-2xl text-sm text-white cursor-pointer hover:bg-accent transition-colors w-full"
        @click="emit('finish')"
      >
        Завершить
      </button>
    </div>
  </div>
</template>
