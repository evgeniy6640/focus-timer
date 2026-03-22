export function formatTrackDuration(durationSec: number): string {
  const minutes = Math.floor(durationSec / 60)
  const seconds = durationSec % 60

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
