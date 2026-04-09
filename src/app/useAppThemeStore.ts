import { ref, watch } from 'vue'
import { defineStore } from 'pinia'
import {
  readAppTheme,
  writeAppTheme,
  type AppTheme,
} from '@/app/appThemeStorage'

function applyTheme(theme: AppTheme) {
  document.documentElement.dataset.theme = theme
}

export const useAppThemeStore = defineStore('app-theme', () => {
  const theme = ref<AppTheme>(readAppTheme())

  watch(
    theme,
    (nextTheme) => {
      applyTheme(nextTheme)
    },
    { immediate: true },
  )

  function setTheme(nextTheme: AppTheme) {
    theme.value = nextTheme
    writeAppTheme(nextTheme)
  }

  return {
    theme,
    setTheme,
  }
})
