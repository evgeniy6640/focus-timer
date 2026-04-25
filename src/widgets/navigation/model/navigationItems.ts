import type { Component } from 'vue'
import { Timer, Music4, ChartColumn, Settings } from 'lucide-vue-next'

export interface NavigationItem {
  label: string
  to: string
  icon: Component
}

export const navigationItems: NavigationItem[] = [
  { label: 'Фокус', to: '/', icon: Timer },
  { label: 'Музыка', to: '/music', icon: Music4 },
  { label: 'Статистика', to: '/stats', icon: ChartColumn },
  { label: 'Настройки', to: '/settings', icon: Settings },
]
