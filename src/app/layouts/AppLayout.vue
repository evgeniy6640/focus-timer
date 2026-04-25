<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAppThemeStore } from '@/app/useAppThemeStore'
import {
  type BottomOverlayExpose,
  useBottomOverlayHeight,
} from '@/shared/lib/layout/useBottomOverlayHeight'
import AppNavigation from '@/widgets/navigation/ui/AppNavigation.vue'
import PlayerBar from '@/widgets/player/ui/PlayerBar.vue'
import AppModal from '@/shared/ui/modal/ui/AppModal.vue'
import { usePlayerBarVisibilityStore } from '@/features/music/player/model/usePlayerBarVisibilityStore'

const appThemeStore = useAppThemeStore()
const playerBarVisibilityStore = usePlayerBarVisibilityStore()

const navigationRef = ref<BottomOverlayExpose | null>(null)
const playerBarRef = ref<BottomOverlayExpose | null>(null)
const playerBarBackdropRef = ref<HTMLElement | null>(null)
const { bottomOverlayHeight, refreshBottomOverlayHeight } =
  useBottomOverlayHeight([
    () => navigationRef.value?.getBottomOverlayElement() ?? null,
    () => playerBarRef.value?.getBottomOverlayElement() ?? null,
    () => playerBarBackdropRef.value,
  ])

watch(
  () => playerBarVisibilityStore.isPlayerBarVisible,
  () => {
    void refreshBottomOverlayHeight()
  },
)
</script>

<template>
  <div
    class="app-layout-shell bg-grey-3 text-white"
    :data-theme="appThemeStore.theme"
    :style="{ '--app-bottom-overlay-height': `${bottomOverlayHeight}px` }"
  >
    <div
      v-if="!playerBarVisibilityStore.isPlayerBarVisible"
      ref="playerBarBackdropRef"
      aria-hidden="true"
      class="pointer-events-none fixed bottom-0 left-2.5 right-2.5 z-40 m-auto max-w-325 rounded-t-2xl bg-grey-4 pb-32 backdrop-blur sm:left-7 sm:right-7 sm:pb-35 md:hidden"
    />
    <AppNavigation ref="navigationRef" />
    <PlayerBar
      v-if="playerBarVisibilityStore.isPlayerBarVisible"
      ref="playerBarRef"
    />
    <AppModal />

    <main
      class="app-layout-main relative px-5 pt-5 sm:px-10 sm:pt-10 xl:px-50 lg:pl-50 lg:pr-10 md:pl-50 md:pr-10"
    >
      <div class="mx-auto w-full max-w-4xl xl:static relative">
        <router-view />
      </div>
    </main>
  </div>
</template>
