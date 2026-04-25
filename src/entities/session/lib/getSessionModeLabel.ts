import type { SessionMode } from '@/entities/session/model/types'

export function getSessionModeLabel(mode: SessionMode): string {
  return mode === 'timer' ? 'Таймер' : 'Секундомер'
}
