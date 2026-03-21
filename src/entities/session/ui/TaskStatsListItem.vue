<script setup lang="ts">
import type { TaskStatsItem } from '@/entities/session/model/taskStats'
import { formatDateTime } from '@/shared/lib/time/formatDateTime'
import { formatDuration } from '@/shared/lib/time/formatDuration'

defineProps<{
  item: TaskStatsItem
}>()

function getModeLabel(mode: TaskStatsItem['mode']): string {
  return mode === 'timer' ? 'Таймер' : 'Секундомер'
}
</script>

<template>
  <article class="rounded-2xl border p-4">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <h3 class="truncate text-base font-semibold">
          {{ item.taskTitle }}
        </h3>

        <p class="mt-1 text-sm text-gray-500">
          {{ getModeLabel(item.mode) }}
        </p>

        <p class="mt-1 text-sm text-gray-500">
          Последняя сессия: {{ formatDateTime(item.lastEndedAt) }}
        </p>

        <p class="mt-1 text-sm text-gray-500">
          Сессий: {{ item.sessionsCount }}
        </p>
      </div>

      <div class="shrink-0 text-right">
        <span class="text-base font-semibold tabular-nums">
          {{ formatDuration(item.totalDurationMs) }}
        </span>
      </div>
    </div>
  </article>
</template>
