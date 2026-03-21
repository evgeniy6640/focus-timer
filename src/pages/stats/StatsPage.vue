<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { sessionRepository } from '@/entities/session/api'
import { groupSessionsByTask } from '@/entities/session/lib/groupSessionsByTask'
import { filterSessionsByPeriod } from '@/entities/session/lib/filterSessionsByPeriod'
import type { FocusSession } from '@/entities/session/model/types'
import SessionListItem from '@/entities/session/ui/SessionListItem.vue'
import TaskStatsListItem from '@/entities/session/ui/TaskStatsListItem.vue'
import { formatDuration } from '@/shared/lib/time/formatDuration'
import type { StatsPeriod, StatsViewMode } from './model/types'

const sessions = ref<FocusSession[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

const viewMode = ref<StatsViewMode>('tasks')
const period = ref<StatsPeriod>('day')

async function loadSessions() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    sessions.value = await sessionRepository.listCompleted()
  } catch {
    errorMessage.value = 'Не удалось загрузить статистику'
  } finally {
    isLoading.value = false
  }
}

const filteredSessions = computed(() => {
  return filterSessionsByPeriod(sessions.value, period.value)
})

const groupedItems = computed(() => {
  return groupSessionsByTask(filteredSessions.value)
})

const totalDurationMs = computed(() => {
  return filteredSessions.value.reduce(
    (sum, session) => sum + session.durationMs,
    0,
  )
})

const summaryLabel = computed(() => {
  return period.value === 'day' ? 'За день' : 'За неделю'
})

const listTitle = computed(() => {
  return viewMode.value === 'tasks' ? 'Список задач' : 'Список сессий'
})

onMounted(() => {
  loadSessions()
})
</script>

<template>
  <section class="max-w-6xl p-6 m-auto">
    <header>
      <h1 class="text-2xl font-semibold">Статистика</h1>
    </header>

    <div class="grid gap-4 md:grid-cols-2 my-4">
      <div>
        <label class="mb-1 block text-sm">Вид</label>
        <select v-model="viewMode" class="w-full rounded-xl border px-3 py-2">
          <option value="tasks">По задачам</option>
          <option value="sessions">По сессиям</option>
        </select>
      </div>

      <div>
        <label class="mb-1 block text-sm">Период</label>
        <select v-model="period" class="w-full rounded-xl border px-3 py-2">
          <option value="day">За день</option>
          <option value="week">За неделю</option>
        </select>
      </div>
    </div>

    <article class="rounded-2xl border p-4">
      <p class="text-sm text-gray-500">Общее время</p>
      <p class="mt-2 text-3xl font-bold tabular-nums">
        {{ formatDuration(totalDurationMs) }}
      </p>
      <p class="mt-1 text-sm text-gray-500">
        {{ summaryLabel }}
      </p>
    </article>

    <div class="space-y-3">
      <h2 class="text-xl font-semibold">{{ listTitle }}</h2>

      <p v-if="isLoading" class="text-sm text-gray-500">Загрузка...</p>

      <p v-else-if="errorMessage" class="text-sm text-red-500">
        {{ errorMessage }}
      </p>

      <p
        v-else-if="filteredSessions.length === 0"
        class="text-sm text-gray-500"
      >
        Нет данных за выбранный период
      </p>

      <div v-else class="space-y-3">
        <template v-if="viewMode === 'tasks'">
          <TaskStatsListItem
            v-for="item in groupedItems"
            :key="item.key"
            :item="item"
          />
        </template>

        <template v-else>
          <SessionListItem
            v-for="session in filteredSessions"
            :key="session.id"
            :session="session"
          />
        </template>
      </div>
    </div>
  </section>
</template>
