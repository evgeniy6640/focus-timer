<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { SessionMode } from '@/entities/session/model/types'
import { sessionRepository } from '@/entities/session/api'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'
import { useActiveSessionStore } from '@/features/focus/start-session/model/useActiveSessionStore'
import { formatDuration } from '@/shared/lib/time/formatDuration'
import FocusStartCard from '@/widgets/focus/ui/FocusStartCard.vue'
import FocusActivePanel from '@/widgets/focus/ui/FocusActivePanel.vue'

const store = useActiveSessionStore()
const modalStore = useModalStore()

const now = ref(Date.now())
let intervalId: number | null = null

const displayTime = computed(() => {
  if (!store.activeSession) return '00:00:00'

  if (store.activeSession.mode === 'timer') {
    return formatDuration(store.getRemainingMs(now.value))
  }

  return formatDuration(store.getElapsedMs(now.value))
})

function handleStart(payload: {
  mode: SessionMode
  taskTitle: string
  plannedDurationMs?: number
}) {
  try {
    store.startSession(payload)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Не удалось запустить сессию'

    modalStore.openErrorModal({
      title: 'Не удалось запустить сессию',
      message,
    })
  }
}

async function handleFinish() {
  const completed = store.finishSession()
  if (!completed) return

  await sessionRepository.addCompleted(completed)
}

async function autoFinishExpiredTimer() {
  if (!store.isTimerExpired(now.value)) return

  const completed = store.finishSession(now.value)
  if (!completed) return

  await sessionRepository.addCompleted(completed)
}

function tick() {
  now.value = Date.now()
}

onMounted(async () => {
  now.value = Date.now()
  store.hydrate()
  await autoFinishExpiredTimer()

  intervalId = window.setInterval(async () => {
    tick()

    if (store.activeSession?.mode === 'timer' && store.isRunning) {
      await autoFinishExpiredTimer()
    }
  }, 250)
})

onBeforeUnmount(() => {
  if (intervalId !== null) {
    window.clearInterval(intervalId)
  }
})
</script>

<template>
  <section class="max-w-lg m-auto">
    <FocusStartCard v-if="!store.isActive" @start="handleStart" />

    <FocusActivePanel
      v-else
      :title="store.activeSession?.taskTitle ?? ''"
      :display-time="displayTime"
      :is-running="!!store.isRunning"
      @pause="store.pauseSession()"
      @resume="store.resumeSession()"
      @cancel="store.cancelSession()"
      @finish="handleFinish"
    />
  </section>
</template>
