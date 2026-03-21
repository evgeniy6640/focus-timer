import type { ActiveSession } from '@/entities/session/model/types'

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
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    const parsed: unknown = JSON.parse(raw)
    return isActiveSession(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function writeActiveSession(session: ActiveSession): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearActiveSession(): void {
  localStorage.removeItem(STORAGE_KEY)
}
