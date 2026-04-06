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
  <article class="rounded-2xl border border-white/8 shadow-soft p-4 bg-grey-1">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <h3 class="truncate text-base font-bold underline underline-offset-3">
          {{ session.taskTitle }}
        </h3>

        <p class="mt-1 text-md text-white/60">
          {{ getModeLabel(session.mode) }}
        </p>

        <p class="mt-1 text-md text-white/60">
          {{ formatDateTime(session.endedAt) }}
        </p>
      </div>

      <div class="shrink-0 text-right">
        <span class="text-base font-bold tabular-nums">
          {{ formatDuration(session.durationMs) }}
        </span>
      </div>
    </div>
  </article>
</template>
