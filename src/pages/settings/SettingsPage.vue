<script setup lang="ts">
import type { Component } from 'vue'
import { AudioLines, MoonStar, PlayCircle } from 'lucide-vue-next'

interface SettingItem {
  title: string
  description: string
  icon: Component
  selectedOption: string
  options: [string, string]
}

const settingsItems: SettingItem[] = [
  {
    title: 'Тема приложения',
    description: 'Переключение между светлым и темным оформлением интерфейса.',
    icon: MoonStar,
    selectedOption: 'Темная',
    options: ['Темная', 'Светлая'],
  },
  {
    title: 'Автопроигрывание',
    description:
      'Автоматический запуск следующего трека после завершения текущего.',
    icon: PlayCircle,
    selectedOption: 'Выкл',
    options: ['Вкл', 'Выкл'],
  },
  {
    title: 'Аудиоплеер',
    description: 'Отображение и доступность встроенного музыкального плеера.',
    icon: AudioLines,
    selectedOption: 'Вкл',
    options: ['Вкл', 'Выкл'],
  },
]
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <div class="min-h-[calc(100vh-80px)] flex flex-col justify-center gap-6">
      <header class="space-y-3 text-center">
        <h1 class="text-3xl font-bold text-white sm:text-4xl">Настройки</h1>
      </header>

      <div class="space-y-4">
        <article
          v-for="item in settingsItems"
          :key="item.title"
          class="rounded-[28px] border border-white/8 bg-grey-1 p-4 shadow-soft sm:p-5"
        >
          <div
            class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-center gap-4">
              <div
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-grey-2 text-white"
              >
                <component :is="item.icon" class="h-5 w-5" />
              </div>

              <div class="space-y-1">
                <h2 class="text-lg font-semibold text-white">
                  {{ item.title }}
                </h2>
                <p class="max-w-xl text-sm leading-6 text-white/60">
                  {{ item.description }}
                </p>
              </div>
            </div>

            <div
              class="grid grid-cols-2 rounded-2xl border border-white/8 bg-grey-3 p-1 shadow-soft"
            >
              <button
                v-for="option in item.options"
                :key="option"
                type="button"
                class="min-w-27 rounded-xl px-4 py-3 text-sm font-semibold transition-colors"
                :class="
                  option === item.selectedOption
                    ? 'bg-white text-black'
                    : 'bg-transparent text-white/70'
                "
                :aria-pressed="option === item.selectedOption"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
