<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { navigationItems } from '@/widgets/navigation/model/navigationItems'

const route = useRoute()
const mobileNavigationRef = ref<HTMLElement | null>(null)

function isActive(path: string): boolean {
  return route.path === path
}

defineExpose({
  getBottomOverlayElement: () => mobileNavigationRef.value,
})
</script>

<template>
  <nav>
    <aside
      class="app-navigation-aside fixed left-10 top-1/2 -translate-y-1/2 z-50 hidden w-30 bg-grey-1 backdrop-blur md:block rounded-full py-8 shadow-soft"
    >
      <div class="flex h-full flex-col p-5">
        <div class="flex flex-col gap-2">
          <RouterLink
            v-for="item in navigationItems"
            :key="item.to"
            :to="item.to"
            class="group flex flex-col items-center gap-1 rounded-2xl px-4 py-3 text-sm font-medium text-white transition-colors"
          >
            <div
              class="rounded-full px-5 py-2 transition-colors shadow-soft"
              :class="
                isActive(item.to)
                  ? 'bg-white text-black'
                  : 'bg-grey-2 text-white group-hover:bg-white group-hover:text-black'
              "
            >
              <component :is="item.icon" class="h-5 w-5 shrink-0" />
            </div>
            <span class="text-shadow">{{ item.label }}</span>
          </RouterLink>
        </div>
      </div>
    </aside>

    <div
      ref="mobileNavigationRef"
      class="fixed bottom-4 left-5 right-5 z-50 border-t border-white/8 bg-grey-1 rounded-[28px] px-6 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur shadow-soft md:hidden sm:bottom-6 sm:left-10 sm:right-10"
    >
      <div class="grid grid-cols-4">
        <RouterLink
          v-for="item in navigationItems"
          :key="item.to"
          :to="item.to"
          class="group flex min-h-14 flex-col items-center justify-center gap-2 rounded-2xl px-2 py-2 text-white text-center text-[12px] font-medium transition-colors"
        >
          <div
            class="rounded-full px-5 py-2 transition-colors shadow-soft"
            :class="
              isActive(item.to)
                ? 'bg-white text-black'
                : 'bg-grey-2 text-white group-hover:bg-white group-hover:text-black'
            "
          >
            <component :is="item.icon" class="h-5 w-5 shrink-0" />
          </div>
          <span
            class="leading-none text-shadow transition-colors duration-300"
            >{{ item.label }}</span
          >
        </RouterLink>
      </div>
    </div>
  </nav>
</template>
