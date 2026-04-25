import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type {
  ActiveSession,
  FocusSession,
  SessionMode,
} from '@/entities/session/model/types'
import {
  clearActiveSession,
  readActiveSession,
  writeActiveSession,
} from '@/entities/session/api/activeSessionStorage'
import { nowEpochMs } from '@/shared/lib/time/nowEpochMs'

function uuid(): string {
  return crypto.randomUUID()
}

export const useActiveSessionStore = defineStore('active-session', () => {
  const activeSession = ref<ActiveSession | null>(null)

  const isActive = computed(() => activeSession.value !== null)
  const isPaused = computed(() => activeSession.value?.state === 'paused')
  const isRunning = computed(() => activeSession.value?.state === 'running')

  function persist() {
    if (activeSession.value) {
      writeActiveSession(activeSession.value)
      return
    }

    clearActiveSession()
  }

  function hydrate() {
    activeSession.value = readActiveSession()
  }

  function startSession(params: {
    mode: SessionMode
    taskTitle: string
    plannedDurationMs?: number
  }) {
    const taskTitle = params.taskTitle.trim()

    if (!taskTitle) {
      throw new Error('Название задачи обязательно')
    }

    if (
      params.mode === 'timer' &&
      (!params.plannedDurationMs || params.plannedDurationMs <= 0)
    ) {
      throw new Error('Для таймера нужно указать время больше 0')
    }

    if (activeSession.value) {
      throw new Error('Сессия уже запущена')
    }

    activeSession.value = {
      mode: params.mode,
      taskTitle,
      plannedDurationMs:
        params.mode === 'timer' ? params.plannedDurationMs : undefined,
      state: 'running',
      startedAtEpochMs: nowEpochMs(),
      pausedTotalMs: 0,
      pausedAtEpochMs: undefined,
    }

    persist()
  }

  function pauseSession() {
    if (!activeSession.value || activeSession.value.state !== 'running') return

    activeSession.value.state = 'paused'
    activeSession.value.pausedAtEpochMs = nowEpochMs()

    persist()
  }

  function resumeSession() {
    if (!activeSession.value || activeSession.value.state !== 'paused') return
    if (!activeSession.value.pausedAtEpochMs) return

    const pauseDuration = nowEpochMs() - activeSession.value.pausedAtEpochMs

    activeSession.value.pausedTotalMs += pauseDuration
    activeSession.value.pausedAtEpochMs = undefined
    activeSession.value.state = 'running'

    persist()
  }

  function cancelSession() {
    activeSession.value = null
    persist()
  }

  function getElapsedMs(currentNow = nowEpochMs()): number {
    if (!activeSession.value) return 0

    const session = activeSession.value

    if (session.state === 'paused' && session.pausedAtEpochMs) {
      return (
        session.pausedAtEpochMs -
        session.startedAtEpochMs -
        session.pausedTotalMs
      )
    }

    return currentNow - session.startedAtEpochMs - session.pausedTotalMs
  }

  function getRemainingMs(currentNow = nowEpochMs()): number {
    if (!activeSession.value) return 0
    if (activeSession.value.mode !== 'timer') return 0

    const planned = activeSession.value.plannedDurationMs ?? 0
    return Math.max(0, planned - getElapsedMs(currentNow))
  }

  function isTimerExpired(currentNow = nowEpochMs()): boolean {
    if (!activeSession.value) return false
    if (activeSession.value.mode !== 'timer') return false

    return getRemainingMs(currentNow) <= 0
  }

  function finishSession(endedAt = nowEpochMs()): FocusSession | null {
    if (!activeSession.value) return null

    const durationMs = getElapsedMs(endedAt)

    const completed: FocusSession = {
      id: uuid(),
      mode: activeSession.value.mode,
      taskTitle: activeSession.value.taskTitle,
      startedAt: activeSession.value.startedAtEpochMs,
      endedAt,
      durationMs,
      plannedDurationMs: activeSession.value.plannedDurationMs,
      createdAt: endedAt,
      updatedAt: endedAt,
    }

    activeSession.value = null
    persist()

    return completed
  }

  return {
    activeSession,
    isActive,
    isPaused,
    isRunning,
    hydrate,
    startSession,
    pauseSession,
    resumeSession,
    cancelSession,
    finishSession,
    getElapsedMs,
    getRemainingMs,
    isTimerExpired,
  }
})
