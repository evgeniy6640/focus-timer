export function getStartOfToday(): number {
  const now = new Date()
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  return start.getTime()
}

export function getStartOfWeek(): number {
  const now = new Date()
  const currentDay = now.getDay() // 0 = Sunday, 1 = Monday
  const diffToMonday = currentDay === 0 ? 6 : currentDay - 1

  const start = new Date(now)
  start.setDate(now.getDate() - diffToMonday)
  start.setHours(0, 0, 0, 0)

  return start.getTime()
}
