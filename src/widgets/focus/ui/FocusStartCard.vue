<script setup lang="ts">
import { computed, ref } from 'vue'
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

const mode = ref<SessionMode>('stopwatch')
const taskTitle = ref('')
const hours = ref(0)
const minutes = ref(25)
const seconds = ref(0)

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
  <div class="max-w-xl space-y-4">
    <h1 class="text-2xl font-semibold">Фокус</h1>

    <div>
      <label class="mb-1 block text-sm">Режим</label>
      <select v-model="mode" class="w-full rounded-xl border px-3 py-2">
        <option value="stopwatch">Секундомер</option>
        <option value="timer">Таймер</option>
      </select>
    </div>

    <div>
      <label class="mb-1 block text-sm">Название задачи</label>
      <input
        v-model="taskTitle"
        type="text"
        class="w-full rounded-xl border px-3 py-2"
        placeholder="Например: Подготовка отчёта"
      />
    </div>

    <div v-if="mode === 'timer'" class="grid grid-cols-3 gap-3">
      <div>
        <label class="mb-1 block text-sm">Часы</label>
        <input
          v-model.number="hours"
          type="number"
          min="0"
          class="w-full rounded-xl border px-3 py-2"
        />
      </div>

      <div>
        <label class="mb-1 block text-sm">Минуты</label>
        <input
          v-model.number="minutes"
          type="number"
          min="0"
          class="w-full rounded-xl border px-3 py-2"
        />
      </div>

      <div>
        <label class="mb-1 block text-sm">Секунды</label>
        <input
          v-model.number="seconds"
          type="number"
          min="0"
          class="w-full rounded-xl border px-3 py-2"
        />
      </div>
    </div>

    <button
      class="rounded-xl bg-black px-4 py-2 text-white"
      @click="handleStart"
    >
      Начать
    </button>
  </div>
</template>
