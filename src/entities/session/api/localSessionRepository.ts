import type { FocusSession } from '@/entities/session/model/types'
import type { SessionRepository } from './sessionRepository'
import { readJsonStorage, writeJsonStorage } from '@/shared/lib/browser/storage'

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
  return readJsonStorage(
    STORAGE_KEY,
    (value): value is FocusSession[] =>
      Array.isArray(value) && value.every(isFocusSession),
    [],
  )
}

function writeAll(sessions: FocusSession[]): void {
  writeJsonStorage(STORAGE_KEY, sessions)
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
