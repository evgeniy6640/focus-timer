<script setup lang="ts">
import type { FocusSession } from '@/entities/session/model/types'
import { formatDateTime } from '@/shared/lib/time/formatDateTime'
import { formatDuration } from '@/shared/lib/time/formatDuration'

defineProps<{
  session: FocusSession
}>()

function getModeLabel(mode: FocusSession['mode']): string {
  return mode === 'timer' ? 'Таймер' : 'Секундомер'
}
</script>

<template>
  <article class="rounded-2xl border p-4">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <h3 class="truncate text-base font-semibold">
          {{ session.taskTitle }}
        </h3>

        <p class="mt-1 text-sm text-gray-500">
          {{ getModeLabel(session.mode) }}
        </p>

        <p class="mt-1 text-sm text-gray-500">
          {{ formatDateTime(session.endedAt) }}
        </p>
      </div>

      <div class="shrink-0 text-right">
        <span class="text-base font-semibold tabular-nums">
          {{ formatDuration(session.durationMs) }}
        </span>
      </div>
    </div>
  </article>
</template>
