export type AppTheme = 'dark' | 'light'

const STORAGE_KEY = 'focus-productivity.app-theme'

function isAppTheme(value: unknown): value is AppTheme {
  return value === 'dark' || value === 'light'
}

export function readAppTheme(): AppTheme {
  const raw = localStorage.getItem(STORAGE_KEY)
  return isAppTheme(raw) ? raw : 'dark'
}

export function writeAppTheme(theme: AppTheme): void {
  localStorage.setItem(STORAGE_KEY, theme)
}
