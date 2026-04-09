const STORAGE_KEY = 'focus-productivity.player-bar-visible'

interface PlayerBarVisibilitySnapshot {
  isVisible: boolean
}

function isPlayerBarVisibilitySnapshot(
  value: unknown,
): value is PlayerBarVisibilitySnapshot {
  if (!value || typeof value !== 'object') return false

  const snapshot = value as Record<string, unknown>

  return typeof snapshot.isVisible === 'boolean'
}

export function readPlayerBarVisibility(): boolean {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return true

  try {
    const parsed: unknown = JSON.parse(raw)
    return isPlayerBarVisibilitySnapshot(parsed) ? parsed.isVisible : true
  } catch {
    return true
  }
}

export function writePlayerBarVisibility(isVisible: boolean): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ isVisible }))
}
