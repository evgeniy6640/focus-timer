import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  readPlayerAutoplay,
  writePlayerAutoplay,
} from '@/features/music/player/model/playerAutoplayStorage'

export const usePlayerAutoplayStore = defineStore('player-autoplay', () => {
  const isAutoplayEnabled = ref(readPlayerAutoplay())

  function setAutoplayEnabled(isEnabled: boolean) {
    isAutoplayEnabled.value = isEnabled
    writePlayerAutoplay(isEnabled)
  }

  return {
    isAutoplayEnabled,
    setAutoplayEnabled,
  }
})
