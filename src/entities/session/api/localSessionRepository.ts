import type { FocusSession } from '@/entities/session/model/types'
import type { SessionRepository } from './sessionRepository'

const STORAGE_KEY = 'focus-productivity.completed-sessions'

function isFocusSession(value: unknown): value is FocusSession {
  if (!value || typeof value !== 'object') return false

  const session = value as Record<string, unknown>

  return (
    typeof session.id === 'string' &&
    (session.mode === 'stopwatch' || session.mode === 'timer') &&
    typeof session.taskTitle === 'string' &&
    typeof session.startedAt === 'number' &&
    typeof session.endedAt === 'number' &&
    typeof session.durationMs === 'number' &&
    typeof session.createdAt === 'number' &&
    typeof session.updatedAt === 'number'
  )
}

function readAll(): FocusSession[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isFocusSession)
  } catch {
    return []
  }
}

function writeAll(sessions: FocusSession[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
}

export const localSessionRepository: SessionRepository = {
  async listCompleted(from?: number, to?: number) {
    const sessions = readAll()

    return sessions
      .filter((session) => {
        if (typeof from === 'number' && session.endedAt < from) return false
        if (typeof to === 'number' && session.endedAt > to) return false
        return true
      })
      .sort((a, b) => b.endedAt - a.endedAt)
  },

  async addCompleted(session: FocusSession) {
    const sessions = readAll()
    sessions.push(session)
    writeAll(sessions)
  },

  async clearCompleted() {
    writeAll([])
  },
}
