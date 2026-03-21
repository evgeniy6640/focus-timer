import type { SessionMode } from './types'

export interface TaskStatsItem {
  key: string
  taskTitle: string
  mode: SessionMode
  totalDurationMs: number
  sessionsCount: number
  lastEndedAt: number
}
