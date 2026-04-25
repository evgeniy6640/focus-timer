<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SessionMode } from '@/entities/session/model/types'
import AppDropdown from '@/shared/ui/dropdown/ui/AppDropdown.vue'
import FocusScreenHeader from '@/widgets/focus/ui/FocusScreenHeader.vue'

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

const modeOptions: Array<{ value: SessionMode; label: string }> = [
  { value: 'timer', label: 'Таймер' },
  { value: 'stopwatch', label: 'Секундомер' },
]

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
  <FocusScreenHeader />
  <div
    class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col justify-center gap-5 font-consolas text-3xl sm:text-4xl sm:pt-0 pt-30"
  >
    <AppDropdown
      v-model="mode"
      :options="modeOptions"
      variant="pill"
      align="center"
      aria-label="Режим фокус-сессии"
    />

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
