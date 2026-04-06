<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'
import type { SessionMode } from '@/entities/session/model/types'

const emit = defineEmits<{
  start: [
    payload: {
      mode: SessionMode
      taskTitle: string
      plannedDurationMs?: number
    },
  ]
}>()

const mode = ref<SessionMode>('timer')
const taskTitle = ref('')
const hours = ref(0)
const minutes = ref(25)
const seconds = ref(0)

const options = {
  stopwatch: 'Секундомер',
  timer: 'Таймер',
}

const arrowLeft = ref('50%')
const selectedLabel = computed(() => options[mode.value])

function updateArrowPosition() {
  const text = selectedLabel.value

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.font = '400 30px monospace'

  const textWidth = ctx.measureText(text).width
  const gap = 12

  arrowLeft.value = `calc(50% + ${textWidth / 2 + gap}px)`
}

onMounted(updateArrowPosition)
watch(mode, updateArrowPosition)

const plannedDurationMs = computed(() => {
  return (
    hours.value * 60 * 60 * 1000 +
    minutes.value * 60 * 1000 +
    seconds.value * 1000
  )
})

function handleStart() {
  emit('start', {
    mode: mode.value,
    taskTitle: taskTitle.value,
    plannedDurationMs:
      mode.value === 'timer' ? plannedDurationMs.value : undefined,
  })
}
</script>

<template>
  <div
    class="min-h-[calc(100vh-80px)] flex flex-col justify-center gap-5 font-consolas text-3xl sm:text-4xl md:pb-0 sm:pb-40 pb-20"
  >
    <div class="relative">
      <select
        v-model="mode"
        class="w-full rounded-[28px] border border-white/8 pl-2 pr-8 sm:py-5 py-4 text-center shadow-soft bg-grey-1 appearance-none cursor-pointer transition-colors hover:bg-accent focus:outline-0"
      >
        <option class="bg-grey-1" value="timer">Таймер</option>
        <option class="bg-grey-1" value="stopwatch">Секундомер</option>
      </select>

      <svg
        class="pointer-events-none absolute top-1/2 -translate-y-1/2 sm:mt-1 mt-0.75 sm:right-0 sm:ml-0 sm:size-10 size-9 -ml-5"
        :style="{ left: arrowLeft }"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
          clip-rule="evenodd"
        />
      </svg>
    </div>

    <input
      v-model="taskTitle"
      type="text"
      class="w-full rounded-[28px] border px-4 sm:py-5 py-4 text-center shadow-soft focus:outline-0 focus:border-accent bg-grey-1 transition-colors"
      placeholder="Название задачи"
    />

    <div v-if="mode === 'timer'" class="grid grid-cols-3 gap-5 text-center">
      <div>
        <input
          v-model.number="hours"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Часы</label>
      </div>

      <div>
        <input
          v-model.number="minutes"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Минуты</label>
      </div>

      <div>
        <input
          v-model.number="seconds"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Секунды</label>
      </div>
    </div>

    <button
      class="rounded-[28px] bg-white px-4 sm:py-5 py-4 text-black cursor-pointer hover:bg-accent transition-colors"
      @click="handleStart"
    >
      Начать
    </button>
  </div>
</template>
