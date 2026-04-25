import {
  readStringStorage,
  writeStorageItem,
} from '@/shared/lib/browser/storage'

export type AppTheme = 'dark' | 'light'

const STORAGE_KEY = 'focus-productivity.app-theme'

function isAppTheme(value: unknown): value is AppTheme {
  return value === 'dark' || value === 'light'
}

export function readAppTheme(): AppTheme {
  return readStringStorage(STORAGE_KEY, isAppTheme, 'dark')
}

export function writeAppTheme(theme: AppTheme): void {
  writeStorageItem(STORAGE_KEY, theme)
}
