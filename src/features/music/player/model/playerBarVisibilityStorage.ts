import { readJsonStorage, writeJsonStorage } from '@/shared/lib/browser/storage'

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
  return readJsonStorage(STORAGE_KEY, isPlayerBarVisibilitySnapshot, {
    isVisible: true,
  }).isVisible
}

export function writePlayerBarVisibility(isVisible: boolean): void {
  writeJsonStorage(STORAGE_KEY, { isVisible })
}
