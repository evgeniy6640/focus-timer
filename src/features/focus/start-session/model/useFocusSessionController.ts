import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { FocusSession, SessionMode } from '@/entities/session/model/types'
import { useCompletedSessionsStore } from '@/entities/session/model/useCompletedSessionsStore'
import { useActiveSessionStore } from './useActiveSessionStore'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'
import { formatDuration } from '@/shared/lib/time/formatDuration'
import { nowEpochMs } from '@/shared/lib/time/nowEpochMs'
import {
  playTimerCompletedSound,
  prepareTimerCompletedSound,
} from '@/shared/lib/audio/timerCompletedSound'
import {
  prepareTimerCompletedNotification,
  showTimerCompletedNotification,
} from '@/shared/lib/notifications/timerCompletedNotification'

export function useFocusSessionController() {
  const activeSessionStore = useActiveSessionStore()
  const completedSessionsStore = useCompletedSessionsStore()
  const modalStore = useModalStore()

  const now = ref(nowEpochMs())

  let intervalId: number | null = null

  const displayTime = computed(() => {
    if (!activeSessionStore.activeSession) {
      return '00:00:00'
    }

    if (activeSessionStore.activeSession.mode === 'timer') {
      return formatDuration(activeSessionStore.getRemainingMs(now.value))
    }

    return formatDuration(activeSessionStore.getElapsedMs(now.value))
  })

  function tick() {
    now.value = nowEpochMs()
  }

  function openSessionSaveErrorModal() {
    modalStore.openErrorModal({
      title: 'Не удалось сохранить сессию',
      message: 'Статистика не была обновлена. Попробуйте снова позже',
    })
  }

  function notifyTimerCompleted(completed: FocusSession) {
    modalStore.openModal({
      title: 'Таймер завершён',
      message: `Время вышло\n\nЗадача «${completed.taskTitle}» завершена`,
    })

    void playTimerCompletedSound()
    showTimerCompletedNotification(completed)
  }

  async function persistCompletedSession(
    completed: FocusSession,
    options: { notifyCompletion?: boolean } = {},
  ) {
    if (options.notifyCompletion) {
      notifyTimerCompleted(completed)
    }

    try {
      await completedSessionsStore.addCompleted(completed)
    } catch {
      openSessionSaveErrorModal()
    }
  }

  function handleStart(payload: {
    mode: SessionMode
    taskTitle: string
    plannedDurationMs?: number
  }) {
    try {
      activeSessionStore.startSession(payload)

      if (payload.mode === 'timer') {
        prepareTimerCompletedSound()
        void prepareTimerCompletedNotification()
      }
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
    const completed = activeSessionStore.finishSession()
    if (!completed) return

    await persistCompletedSession(completed)
  }

  async function autoFinishExpiredTimer() {
    if (!activeSessionStore.isTimerExpired(now.value)) return

    const completed = activeSessionStore.finishSession(now.value)
    if (!completed) return

    await persistCompletedSession(completed, { notifyCompletion: true })
  }

  onMounted(async () => {
    tick()
    activeSessionStore.hydrate()
    await autoFinishExpiredTimer()

    intervalId = window.setInterval(async () => {
      tick()

      if (
        activeSessionStore.activeSession?.mode === 'timer' &&
        activeSessionStore.isRunning
      ) {
        await autoFinishExpiredTimer()
      }
    }, 250)
  })

  onBeforeUnmount(() => {
    if (intervalId !== null) {
      window.clearInterval(intervalId)
    }
  })

  return {
    activeSessionStore,
    displayTime,
    handleStart,
    handleFinish,
  }
}
