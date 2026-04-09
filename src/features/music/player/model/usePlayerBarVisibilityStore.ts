import { ref } from 'vue'
import { defineStore } from 'pinia'
import {
  readPlayerBarVisibility,
  writePlayerBarVisibility,
} from '@/features/music/player/model/playerBarVisibilityStorage'

export const usePlayerBarVisibilityStore = defineStore(
  'player-bar-visibility',
  () => {
    const isPlayerBarVisible = ref(readPlayerBarVisibility())

    function setPlayerBarVisibility(isVisible: boolean) {
      isPlayerBarVisible.value = isVisible
      writePlayerBarVisibility(isVisible)
    }

    return {
      isPlayerBarVisible,
      setPlayerBarVisibility,
    }
  },
)
