<script setup lang="ts">
import type { StatsPeriod, StatsViewMode } from '@/pages/stats/model/types'

defineProps<{
  viewMode: StatsViewMode
  period: StatsPeriod
}>()

const emit = defineEmits<{
  'update:viewMode': [value: StatsViewMode]
  'update:period': [value: StatsPeriod]
}>()
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2 my-4">
    <div>
      <label class="mb-1 block text-sm">Вид</label>
      <select
        :value="viewMode"
        class="w-full rounded-xl border px-3 py-2"
        @change="
          emit(
            'update:viewMode',
            ($event.target as HTMLSelectElement).value as StatsViewMode,
          )
        "
      >
        <option value="tasks">По задачам</option>
        <option value="sessions">По сессиям</option>
      </select>
    </div>

    <div>
      <label class="mb-1 block text-sm">Период</label>
      <select
        :value="period"
        class="w-full rounded-xl border px-3 py-2"
        @change="
          emit(
            'update:period',
            ($event.target as HTMLSelectElement).value as StatsPeriod,
          )
        "
      >
        <option value="day">За день</option>
        <option value="week">За неделю</option>
      </select>
    </div>
  </div>
</template>
