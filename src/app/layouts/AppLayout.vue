<script setup lang="ts">
import { useAppThemeStore } from '@/app/useAppThemeStore'
import AppNavigation from '@/widgets/navigation/ui/AppNavigation.vue'
import PlayerBar from '@/widgets/player/ui/PlayerBar.vue'
import AppModal from '@/shared/ui/modal/ui/AppModal.vue'
import { usePlayerBarVisibilityStore } from '@/features/music/player/model/usePlayerBarVisibilityStore'

const appThemeStore = useAppThemeStore()
const playerBarVisibilityStore = usePlayerBarVisibilityStore()
</script>

<template>
  <div
    class="min-h-screen bg-grey-3 text-white"
    :data-theme="appThemeStore.theme"
  >
    <AppNavigation />
    <PlayerBar v-if="playerBarVisibilityStore.isPlayerBarVisible" />
    <AppModal />

    <main
      class="relative min-h-screen px-5 sm:px-10 xl:px-50 lg:pl-50 lg:pr-10 md:pl-50 md:pr-10 sm:py-10 py-5"
    >
      <div class="mx-auto w-full max-w-4xl xl:static relative">
        <router-view />
      </div>
    </main>
  </div>
</template>
