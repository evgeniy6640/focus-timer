export interface NavigationItem {
  label: string
  to: string
}

export const navigationItems: NavigationItem[] = [
  { label: 'Фокус', to: '/' },
  { label: 'Музыка', to: '/music' },
  { label: 'Статистика', to: '/stats' },
  { label: 'Настройки', to: '/settings' },
]
