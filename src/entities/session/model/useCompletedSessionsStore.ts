import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { FocusSession } from './types'
import { sessionRepository } from '@/entities/session/api'

function sortSessions(sessions: FocusSession[]): FocusSession[] {
  return [...sessions].sort((left, right) => right.endedAt - left.endedAt)
}

export const useCompletedSessionsStore = defineStore(
  'completed-sessions',
  () => {
    const sessions = ref<FocusSession[]>([])
    const isLoading = ref(false)
    const errorMessage = ref('')
    const hasLoaded = ref(false)

    async function loadSessions(force = false) {
      if (isLoading.value) return
      if (!force && hasLoaded.value) return

      isLoading.value = true
      errorMessage.value = ''

      try {
        sessions.value = await sessionRepository.listCompleted()
        hasLoaded.value = true
      } catch {
        errorMessage.value = 'Не удалось загрузить статистику'
      } finally {
        isLoading.value = false
      }
    }

    async function addCompleted(session: FocusSession) {
      await sessionRepository.addCompleted(session)

      if (hasLoaded.value) {
        sessions.value = sortSessions([...sessions.value, session])
      }
    }

    async function clearCompleted() {
      await sessionRepository.clearCompleted()
      sessions.value = []
      errorMessage.value = ''
      hasLoaded.value = true
    }

    return {
      sessions,
      isLoading,
      errorMessage,
      hasLoaded,
      loadSessions,
      addCompleted,
      clearCompleted,
    }
  },
)
