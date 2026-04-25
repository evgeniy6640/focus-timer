function getLocalStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function readStorageItem(key: string): string | null {
  const storage = getLocalStorage()
  if (!storage) return null

  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorageItem(key: string, value: string): void {
  const storage = getLocalStorage()
  if (!storage) return

  try {
    storage.setItem(key, value)
  } catch {
    // Ignore persistence failures and keep runtime state usable.
  }
}

export function removeStorageItem(key: string): void {
  const storage = getLocalStorage()
  if (!storage) return

  try {
    storage.removeItem(key)
  } catch {
    // Ignore persistence failures and keep runtime state usable.
  }
}

export function readStringStorage<T extends string>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): T {
  const raw = readStorageItem(key)
  return isValid(raw) ? raw : fallback
}

export function readJsonStorage<T>(
  key: string,
  isValid: (value: unknown) => value is T,
  fallback: T,
): T {
  const raw = readStorageItem(key)
  if (!raw) return fallback

  try {
    const parsed: unknown = JSON.parse(raw)
    return isValid(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

export function writeJsonStorage(key: string, value: unknown): void {
  writeStorageItem(key, JSON.stringify(value))
}
