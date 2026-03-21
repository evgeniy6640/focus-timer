import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/focus/FocusPage.vue'),
  },
  {
    path: '/stats',
    name: 'statistics',
    component: () => import('../pages/stats/StatsPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
