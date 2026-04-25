import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/app/layouts/AppLayout.vue'),
    children: [
      {
        path: '',
        name: 'focus',
        component: () => import('@/pages/focus/FocusPage.vue'),
      },
      {
        path: 'music',
        name: 'music',
        component: () => import('@/pages/music/MusicPage.vue'),
      },
      {
        path: 'stats',
        name: 'statistics',
        component: () => import('@/pages/stats/StatsPage.vue'),
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/pages/settings/SettingsPage.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
