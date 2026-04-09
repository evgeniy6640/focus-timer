const STORAGE_KEY = 'focus-productivity.player-autoplay'

interface PlayerAutoplaySnapshot {
  isEnabled: boolean
}

function isPlayerAutoplaySnapshot(
  value: unknown,
): value is PlayerAutoplaySnapshot {
  if (!value || typeof value !== 'object') return false

  const snapshot = value as Record<string, unknown>

  return typeof snapshot.isEnabled === 'boolean'
}

export function readPlayerAutoplay(): boolean {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return true

  try {
    const parsed: unknown = JSON.parse(raw)
    return isPlayerAutoplaySnapshot(parsed) ? parsed.isEnabled : true
  } catch {
    return true
  }
}

export function writePlayerAutoplay(isEnabled: boolean): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ isEnabled }))
}
