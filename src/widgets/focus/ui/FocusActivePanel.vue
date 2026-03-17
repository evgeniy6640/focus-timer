<script setup lang="ts">
defineProps<{
  title: string
  displayTime: string
  isRunning: boolean
}>()

const emit = defineEmits<{
  pause: []
  resume: []
  cancel: []
  finish: []
}>()
</script>

<template>
  <div class="max-w-xl space-y-4">
    <h1 class="text-2xl font-semibold">{{ title }}</h1>

    <div class="text-5xl font-bold tabular-nums">
      {{ displayTime }}
    </div>

    <div class="flex gap-3">
      <button class="rounded-xl border px-4 py-2" @click="emit('cancel')">
        Отменить
      </button>

      <button
        v-if="isRunning"
        class="rounded-xl border px-4 py-2"
        @click="emit('pause')"
      >
        Пауза
      </button>

      <button
        v-else
        class="rounded-xl border px-4 py-2"
        @click="emit('resume')"
      >
        Продолжить
      </button>

      <button
        class="rounded-xl bg-black px-4 py-2 text-white"
        @click="emit('finish')"
      >
        Завершить
      </button>
    </div>
  </div>
</template>
