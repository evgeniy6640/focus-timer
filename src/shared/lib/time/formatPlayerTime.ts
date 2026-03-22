export function formatPlayerTime(timeSec: number): string {
  const totalSeconds = Math.max(0, Math.floor(timeSec))

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
