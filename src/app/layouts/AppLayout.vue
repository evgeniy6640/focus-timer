<script setup lang="ts">
import AppNavigation from '@/widgets/navigation/ui/AppNavigation.vue'
import PlayerBar from '@/widgets/player/ui/PlayerBar.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <AppNavigation />
    <PlayerBar />

    <main class="min-h-screen pb-42 md:pb-0 md:pl-70">
      <div class="mx-auto w-full max-w-7xl p-4 md:p-6 xl:p-8">
        <div
          class="min-h-[calc(100vh-2rem)] rounded-[28px] bg-white shadow-sm ring-1 ring-black/5 md:min-h-[calc(100vh-3rem)]"
        >
          <router-view />
        </div>
      </div>
    </main>
  </div>
</template>
