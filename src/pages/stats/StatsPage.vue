<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { sessionRepository } from '@/entities/session/api'
import type { FocusSession } from '@/entities/session/model/types'
import TaskStatsListItem from '@/entities/session/ui/TaskStatsListItem.vue'
import { groupSessionsByTask } from '@/entities/session/lib/groupSessionsByTask'
import { getStartOfToday, getStartOfWeek } from '@/shared/lib/time/dateRanges'
import { formatDuration } from '@/shared/lib/time/formatDuration'

const sessions = ref<FocusSession[]>([])
const isLoading = ref(false)
const errorMessage = ref('')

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

const groupedItems = computed(() => groupSessionsByTask(sessions.value))

const totalTodayMs = computed(() => {
  const startOfToday = getStartOfToday()

  return sessions.value
    .filter((session) => session.endedAt >= startOfToday)
    .reduce((sum, session) => sum + session.durationMs, 0)
})

const totalWeekMs = computed(() => {
  const startOfWeek = getStartOfWeek()

  return sessions.value
    .filter((session) => session.endedAt >= startOfWeek)
    .reduce((sum, session) => sum + session.durationMs, 0)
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

    <div class="grid gap-4 md:grid-cols-2">
      <article class="rounded-2xl border p-4">
        <p class="text-sm text-gray-500">Общее время за день</p>
        <p class="mt-2 text-3xl font-bold tabular-nums">
          {{ formatDuration(totalTodayMs) }}
        </p>
      </article>

      <article class="rounded-2xl border p-4">
        <p class="text-sm text-gray-500">Общее время за неделю</p>
        <p class="mt-2 text-3xl font-bold tabular-nums">
          {{ formatDuration(totalWeekMs) }}
        </p>
      </article>
    </div>

    <div class="space-y-3">
      <h2 class="text-xl font-semibold">Список задач</h2>

      <p v-if="isLoading" class="text-sm text-gray-500">Загрузка...</p>

      <p v-else-if="errorMessage" class="text-sm text-red-500">
        {{ errorMessage }}
      </p>

      <p v-else-if="groupedItems.length === 0" class="text-sm text-gray-500">
        Пока нет завершённых сессий
      </p>

      <div v-else class="space-y-3">
        <TaskStatsListItem
          v-for="item in groupedItems"
          :key="item.key"
          :item="item"
        />
      </div>
    </div>
  </section>
</template>
