<script setup lang="ts">
import type { StatsPeriod, StatsViewMode } from '@/pages/stats/model/types'
import AppDropdown from '@/shared/ui/dropdown/ui/AppDropdown.vue'

defineProps<{
  viewMode: StatsViewMode
  period: StatsPeriod
}>()

const emit = defineEmits<{
  'update:viewMode': [value: StatsViewMode]
  'update:period': [value: StatsPeriod]
}>()

const viewModeOptions: Array<{ value: StatsViewMode; label: string }> = [
  { value: 'tasks', label: 'По задачам' },
  { value: 'sessions', label: 'По сессиям' },
]

const periodOptions: Array<{ value: StatsPeriod; label: string }> = [
  { value: 'day', label: 'За день' },
  { value: 'week', label: 'За неделю' },
]

function handleViewModeChange(value: string | number) {
  emit('update:viewMode', value as StatsViewMode)
}

function handlePeriodChange(value: string | number) {
  emit('update:period', value as StatsPeriod)
}
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2">
    <div>
      <label class="mb-2 block text-md ml-3 font-bold">Вид</label>
      <AppDropdown
        :model-value="viewMode"
        :options="viewModeOptions"
        aria-label="Вид статистики"
        @update:model-value="handleViewModeChange"
      />
    </div>

    <div>
      <label class="mb-2 block text-md ml-3 font-bold">Период</label>
      <AppDropdown
        :model-value="period"
        :options="periodOptions"
        aria-label="Период статистики"
        @update:model-value="handlePeriodChange"
      />
    </div>
  </div>
</template>
