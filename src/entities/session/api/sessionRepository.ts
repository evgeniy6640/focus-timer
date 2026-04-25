import type { FocusSession } from '@/entities/session/model/types'

export interface SessionRepository {
  listCompleted(from?: number, to?: number): Promise<FocusSession[]>
  addCompleted(session: FocusSession): Promise<void>
  clearCompleted(): Promise<void>
}
