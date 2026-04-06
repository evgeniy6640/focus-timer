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
  <article
    class="rounded-[24px] border border-white/8 shadow-soft p-4 bg-grey-1"
  >
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <h3 class="truncate text-base font-bold underline underline-offset-3">
          {{ item.taskTitle }}
        </h3>

        <p class="mt-1 text-md text-white/60">
          {{ getModeLabel(item.mode) }}
        </p>

        <p class="mt-1 text-md text-white/60">
          Последняя сессия: {{ formatDateTime(item.lastEndedAt) }}
        </p>

        <p class="mt-1 text-md text-white/60">
          Сессий: {{ item.sessionsCount }}
        </p>
      </div>

      <div class="shrink-0 text-right">
        <span class="text-base font-bold tabular-nums">
          {{ formatDuration(item.totalDurationMs) }}
        </span>
      </div>
    </div>
  </article>
</template>
