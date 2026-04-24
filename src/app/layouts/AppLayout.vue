<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useAppThemeStore } from '@/app/useAppThemeStore'
import AppNavigation from '@/widgets/navigation/ui/AppNavigation.vue'
import PlayerBar from '@/widgets/player/ui/PlayerBar.vue'
import AppModal from '@/shared/ui/modal/ui/AppModal.vue'
import { usePlayerBarVisibilityStore } from '@/features/music/player/model/usePlayerBarVisibilityStore'

const appThemeStore = useAppThemeStore()
const playerBarVisibilityStore = usePlayerBarVisibilityStore()

type BottomOverlayExpose = {
  getBottomOverlayElement: () => HTMLElement | null
}

const navigationRef = ref<BottomOverlayExpose | null>(null)
const playerBarRef = ref<BottomOverlayExpose | null>(null)
const playerBarBackdropRef = ref<HTMLElement | null>(null)
const bottomOverlayHeight = ref(0)

let bottomOverlayObserver: ResizeObserver | null = null

function updateBottomOverlayHeight() {
  const navigationHeight =
    navigationRef.value?.getBottomOverlayElement()?.getBoundingClientRect()
      .height ?? 0
  const playerBarHeight =
    playerBarRef.value?.getBottomOverlayElement()?.getBoundingClientRect()
      .height ?? 0
  const playerBarBackdropHeight =
    playerBarBackdropRef.value?.getBoundingClientRect().height ?? 0

  bottomOverlayHeight.value = Math.ceil(
    Math.max(navigationHeight, playerBarHeight, playerBarBackdropHeight),
  )
}

function observeBottomOverlays() {
  bottomOverlayObserver?.disconnect()
  bottomOverlayObserver = new ResizeObserver(() => {
    updateBottomOverlayHeight()
  })

  const bottomOverlayElements = [
    navigationRef.value?.getBottomOverlayElement(),
    playerBarRef.value?.getBottomOverlayElement(),
    playerBarBackdropRef.value,
  ].filter((element): element is HTMLElement => element instanceof HTMLElement)

  bottomOverlayElements.forEach((element) => {
    bottomOverlayObserver?.observe(element)
  })

  updateBottomOverlayHeight()
}

onMounted(async () => {
  await nextTick()
  observeBottomOverlays()
  window.addEventListener('resize', updateBottomOverlayHeight)
})

onBeforeUnmount(() => {
  bottomOverlayObserver?.disconnect()
  window.removeEventListener('resize', updateBottomOverlayHeight)
})

watch(
  () => playerBarVisibilityStore.isPlayerBarVisible,
  async () => {
    await nextTick()
    observeBottomOverlays()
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
