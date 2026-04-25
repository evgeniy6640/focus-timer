import { readJsonStorage, writeJsonStorage } from '@/shared/lib/browser/storage'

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
  return readJsonStorage(STORAGE_KEY, isPlayerAutoplaySnapshot, {
    isEnabled: true,
  }).isEnabled
}

export function writePlayerAutoplay(isEnabled: boolean): void {
  writeJsonStorage(STORAGE_KEY, { isEnabled })
}
