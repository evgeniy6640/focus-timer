import type { ActiveSession } from '@/entities/session/model/types'
import {
  readJsonStorage,
  removeStorageItem,
  writeJsonStorage,
} from '@/shared/lib/browser/storage'

const STORAGE_KEY = 'focus-productivity.active-session'

function isActiveSession(value: unknown): value is ActiveSession {
  if (!value || typeof value !== 'object') return false

  const session = value as Record<string, unknown>

  return (
    (session.mode === 'stopwatch' || session.mode === 'timer') &&
    typeof session.taskTitle === 'string' &&
    (session.state === 'running' || session.state === 'paused') &&
    typeof session.startedAtEpochMs === 'number' &&
    typeof session.pausedTotalMs === 'number' &&
    (session.plannedDurationMs === undefined ||
      typeof session.plannedDurationMs === 'number') &&
    (session.pausedAtEpochMs === undefined ||
      typeof session.pausedAtEpochMs === 'number')
  )
}

export function readActiveSession(): ActiveSession | null {
  return readJsonStorage<ActiveSession | null>(
    STORAGE_KEY,
    (value): value is ActiveSession | null =>
      value === null || isActiveSession(value),
    null,
  )
}

export function writeActiveSession(session: ActiveSession): void {
  writeJsonStorage(STORAGE_KEY, session)
}

export function clearActiveSession(): void {
  removeStorageItem(STORAGE_KEY)
}
