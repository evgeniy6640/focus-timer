import type { FocusSession } from '@/entities/session/model/types'
import type { TaskStatsItem } from '@/entities/session/model/taskStats'

export function groupSessionsByTask(sessions: FocusSession[]): TaskStatsItem[] {
  const map = new Map<string, TaskStatsItem>()

  for (const session of sessions) {
    const normalizedTitle = session.taskTitle.trim()
    const key = `${normalizedTitle}__${session.mode}`

    const existing = map.get(key)

    if (existing) {
      existing.totalDurationMs += session.durationMs
      existing.sessionsCount += 1

      if (session.endedAt > existing.lastEndedAt) {
        existing.lastEndedAt = session.endedAt
      }

      continue
    }

    map.set(key, {
      key,
      taskTitle: normalizedTitle,
      mode: session.mode,
      totalDurationMs: session.durationMs,
      sessionsCount: 1,
      lastEndedAt: session.endedAt,
    })
  }

  return Array.from(map.values()).sort((a, b) => b.lastEndedAt - a.lastEndedAt)
}
