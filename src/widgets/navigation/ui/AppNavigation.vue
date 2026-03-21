<script setup lang="ts">
import { useRoute } from 'vue-router'
import { navigationItems } from '@/widgets/navigation/model/navigationItems'

const route = useRoute()

function isActive(path: string): boolean {
  return route.path === path
}
</script>

<template>
  <nav>
    <aside
      class="fixed left-0 top-0 z-50 hidden h-screen w-70 border-r border-black/5 bg-white/95 backdrop-blur md:block"
    >
      <div class="flex h-full flex-col p-5">
        <div class="mb-8">
          <div
            class="text-xs font-medium uppercase tracking-[0.18em] text-gray-400"
          >
            Productivity
          </div>
          <div class="mt-2 text-xl font-semibold text-gray-900">
            Focus & Productivity
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <RouterLink
            v-for="item in navigationItems"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-gray-900 text-white'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            "
          >
            <component :is="item.icon" class="h-5 w-5 shrink-0" />
            <span>{{ item.label }}</span>
          </RouterLink>
        </div>

        <div class="mt-auto rounded-2xl bg-gray-50 p-4 text-sm text-gray-500">
          Навигация приложения
        </div>
      </div>
    </aside>

    <div
      class="fixed bottom-0 left-0 right-0 z-50 border-t border-black/5 bg-white/95 px-3 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur md:hidden"
    >
      <div class="grid grid-cols-4 gap-2">
        <RouterLink
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          class="flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-center text-[11px] font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-gray-900 text-white'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          "
        >
          <component :is="item.icon" class="h-4 w-4 shrink-0" />
          <span class="leading-none">{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>
