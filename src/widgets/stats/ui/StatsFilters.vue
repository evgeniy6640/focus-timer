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
  <div class="grid gap-4 md:grid-cols-2">
    <div>
      <label class="mb-2 block text-md ml-3 font-bold">Вид</label>
      <div class="relative bg-grey-1 rounded-[15px]">
        <select
          :value="viewMode"
          class="w-full rounded-[15px] border px-3 py-2 bg-grey-1 appearance-none hover:bg-accent focus:outline-0"
          @change="
            emit(
              'update:viewMode',
              ($event.target as HTMLSelectElement).value as StatsViewMode,
            )
          "
        >
          <option class="bg-grey-1" value="tasks">По задачам</option>
          <option class="bg-grey-1" value="sessions">По сессиям</option>
        </select>
        <svg
          class="pointer-events-none absolute top-1/2 -translate-y-1/2 right-2 size-8"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>

    <div>
      <label class="mb-2 block text-md ml-3 font-bold">Период</label>
      <div class="relative bg-grey-1 rounded-[15px]">
        <select
          :value="period"
          class="w-full rounded-[15px] border px-3 py-2 bg-grey-1 appearance-none hover:bg-accent focus:outline-0"
          @change="
            emit(
              'update:period',
              ($event.target as HTMLSelectElement).value as StatsPeriod,
            )
          "
        >
          <option class="bg-grey-1" value="day">За день</option>
          <option class="bg-grey-1" value="week">За неделю</option>
        </select>
        <svg
          class="pointer-events-none absolute top-1/2 -translate-y-1/2 right-2 size-8"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
            clip-rule="evenodd"
          />
        </svg>
      </div>
    </div>
  </div>
</template>
