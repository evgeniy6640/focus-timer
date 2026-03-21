import type { FocusSession } from '@/entities/session/model/types'
import { getStartOfToday, getStartOfWeek } from '@/shared/lib/time/dateRanges'
import type { StatsPeriod } from '@/pages/stats/model/types'

export function filterSessionsByPeriod(
  sessions: FocusSession[],
  period: StatsPeriod,
): FocusSession[] {
  const from = period === 'day' ? getStartOfToday() : getStartOfWeek()

  return sessions.filter((session) => session.endedAt >= from)
}
