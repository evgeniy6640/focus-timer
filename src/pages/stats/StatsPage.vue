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
import StatsFilters from '@/widgets/stats/ui/StatsFilters.vue'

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
  <section class="max-w-3xl m-auto">
    <div
      class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col md:justify-center justify-start gap-5"
    >
      <header class="space-y-3 text-center">
        <h1 class="text-3xl font-bold text-white sm:text-4xl sm:-mt-10 mt-2">
          Статистика
        </h1>
      </header>
      <StatsFilters
        :view-mode="viewMode"
        :period="period"
        @update:view-mode="viewMode = $event"
        @update:period="period = $event"
      />

      <article
        class="rounded-3xl border border-white/8 shadow-soft p-4 bg-grey-1"
      >
        <p class="text-md text-white font-semibold">Общее время</p>
        <p class="mt-1 text-3xl font-bold tabular-nums">
          {{ formatDuration(totalDurationMs) }}
        </p>
        <p class="mt-1 text-md text-white/60">
          {{ summaryLabel }}
        </p>
      </article>

      <div class="space-y-3 pb-4">
        <h2 class="text-xl font-bold ml-3 text-center">{{ listTitle }}</h2>

        <p v-if="isLoading" class="text-md text-white">Загрузка...</p>

        <p v-else-if="errorMessage" class="text-md text-red-500">
          {{ errorMessage }}
        </p>

        <p
          v-else-if="filteredSessions.length === 0"
          class="text-md text-white ml-3 text-center"
        >
          Нет данных за выбранный период
        </p>

        <div v-else class="space-y-5">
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
    </div>
  </section>
</template>
