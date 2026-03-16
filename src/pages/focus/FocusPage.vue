<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useActiveSessionStore } from '@/features/focus/start-session/model/useActiveSessionStore'
import { formatDuration } from '@/shared/lib/time/formatDuration'
import type { SessionMode } from '@/entities/session/model/types'

const store = useActiveSessionStore()

const mode = ref<SessionMode>('stopwatch')
const taskTitle = ref('')
const hours = ref(0)
const minutes = ref(25)
const seconds = ref(0)

const now = ref(Date.now())
let intervalId: number | null = null

const plannedDurationMs = computed(() => {
  return (
    hours.value * 60 * 60 * 1000 +
    minutes.value * 60 * 1000 +
    seconds.value * 1000
  )
})

const displayTime = computed(() => {
  if (!store.activeSession) return '00:00:00'

  if (store.activeSession.mode === 'timer') {
    return formatDuration(store.getRemainingMs(now.value))
  }

  return formatDuration(store.getElapsedMs(now.value))
})

function handleStart() {
  store.startSession({
    mode: mode.value,
    taskTitle: taskTitle.value,
    plannedDurationMs:
      mode.value === 'timer' ? plannedDurationMs.value : undefined,
  })
}

function tick() {
  now.value = Date.now()
}

onMounted(() => {
  intervalId = window.setInterval(tick, 250)
})

onBeforeUnmount(() => {
  if (intervalId !== null) {
    window.clearInterval(intervalId)
  }
})
</script>

<template>
  <section class="max-w-xl p-6 m-auto">
    <div v-if="!store.isActive" class="space-y-4">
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

    <div v-else class="max-w-xl space-y-4">
      <h1 class="text-2xl font-semibold">
        {{ store.activeSession?.taskTitle }}
      </h1>

      <div class="text-5xl font-bold tabular-nums">
        {{ displayTime }}
      </div>

      <div class="flex gap-3">
        <button
          class="rounded-xl border px-4 py-2"
          @click="store.cancelSession()"
        >
          Отменить
        </button>

        <button
          v-if="store.isRunning"
          class="rounded-xl border px-4 py-2"
          @click="store.pauseSession()"
        >
          Пауза
        </button>

        <button
          v-else
          class="rounded-xl border px-4 py-2"
          @click="store.resumeSession()"
        >
          Продолжить
        </button>

        <button
          class="rounded-xl bg-black px-4 py-2 text-white"
          @click="store.finishSession()"
        >
          Завершить
        </button>
      </div>
    </div>
  </section>
</template>
