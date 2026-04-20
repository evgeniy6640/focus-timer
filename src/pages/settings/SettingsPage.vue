<script setup lang="ts">
import type { Component } from 'vue'
import { reactive } from 'vue'
import { AudioLines, MoonStar, PlayCircle, Trash2 } from 'lucide-vue-next'
import { useAppThemeStore } from '@/app/useAppThemeStore'
import { sessionRepository } from '@/entities/session/api'
import { usePlayerAutoplayStore } from '@/features/music/player/model/usePlayerAutoplayStore'
import { usePlayerBarVisibilityStore } from '@/features/music/player/model/usePlayerBarVisibilityStore'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'

interface SettingItem {
  key: 'theme' | 'autoplay' | 'playerBar'
  title: string
  description: string
  icon: Component
  selectedOption: string
  options: [string, string]
}

const appThemeStore = useAppThemeStore()
const playerAutoplayStore = usePlayerAutoplayStore()
const playerBarVisibilityStore = usePlayerBarVisibilityStore()
const modalStore = useModalStore()

const settingsItems = reactive<SettingItem[]>([
  {
    key: 'theme',
    title: 'Тема приложения',
    description: 'Переключение между светлым и темным оформлением интерфейса',
    icon: MoonStar,
    selectedOption: 'Темная',
    options: ['Темная', 'Светлая'],
  },
  {
    key: 'autoplay',
    title: 'Автопроигрывание',
    description:
      'Автоматический запуск следующего трека после завершения текущего',
    icon: PlayCircle,
    selectedOption: 'Вкл',
    options: ['Вкл', 'Выкл'],
  },
  {
    key: 'playerBar',
    title: 'Аудиоплеер',
    description: 'Отображение и доступность встроенного музыкального плеера',
    icon: AudioLines,
    selectedOption: 'Вкл',
    options: ['Вкл', 'Выкл'],
  },
])

function getSelectedOption(item: SettingItem): string {
  if (item.key === 'theme') {
    return appThemeStore.theme === 'dark' ? item.options[0] : item.options[1]
  }

  if (item.key === 'autoplay') {
    return playerAutoplayStore.isAutoplayEnabled
      ? item.options[0]
      : item.options[1]
  }

  if (item.key === 'playerBar') {
    return playerBarVisibilityStore.isPlayerBarVisible
      ? item.options[0]
      : item.options[1]
  }

  return item.selectedOption
}

function setSelectedOption(item: SettingItem, option: string) {
  if (item.key === 'theme') {
    appThemeStore.setTheme(option === item.options[0] ? 'dark' : 'light')
    return
  }

  if (item.key === 'autoplay') {
    playerAutoplayStore.setAutoplayEnabled(option === item.options[0])
    return
  }

  if (item.key === 'playerBar') {
    playerBarVisibilityStore.setPlayerBarVisibility(option === item.options[0])
    return
  }

  item.selectedOption = option
}

function handleClearStatsClick() {
  modalStore.openConfirmModal({
    message: 'Очистить всю статистику?\n\nВсе завершённые сессии будут удалены',
    confirmLabel: 'Подтвердить',
    cancelLabel: 'Отмена',
    onConfirm: handleConfirmClearStats,
  })
}

async function handleConfirmClearStats() {
  try {
    await sessionRepository.clearCompleted()
    modalStore.closeModal()
  } catch {
    modalStore.openErrorModal({
      title: 'Не удалось очистить статистику',
      message: 'Попробуйте снова',
    })
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl">
    <div
      class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col md:justify-center justify-start gap-6"
    >
      <header class="space-y-3 text-center">
        <h1 class="text-3xl font-bold text-white sm:text-4xl sm:-mt-10 mt-2">
          Настройки
        </h1>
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
              class="relative grid grid-cols-2 overflow-hidden rounded-2xl border border-white/8 bg-grey-3 p-1 shadow-soft max-w-50 w-100 sm:0 m-auto"
            >
              <span
                class="pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-xl bg-white shadow-soft transition-transform duration-300 ease-out"
                :class="
                  getSelectedOption(item) === item.options[1]
                    ? 'translate-x-full'
                    : 'translate-x-0'
                "
                aria-hidden="true"
              />

              <button
                v-for="option in item.options"
                :key="option"
                type="button"
                class="relative z-10 min-w-25 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                :class="
                  option === getSelectedOption(item)
                    ? 'text-black'
                    : 'bg-transparent text-white/70'
                "
                :aria-pressed="option === getSelectedOption(item)"
                @click="setSelectedOption(item, option)"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </article>

        <article
          class="rounded-[28px] border border-white/8 bg-grey-1 p-4 shadow-soft sm:p-5"
        >
          <div
            class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="flex items-center gap-4">
              <div
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-grey-2 text-white"
              >
                <Trash2 class="h-5 w-5" />
              </div>

              <div class="space-y-1">
                <h2 class="text-lg font-semibold text-white">
                  Очистить статистику
                </h2>
                <p class="max-w-xl text-sm leading-6 text-white/60">
                  Удаляет все завершённые сессии из локальной статистики
                </p>
              </div>
            </div>

            <button
              type="button"
              class="rounded-2xl border border-white/8 bg-grey-3 px-5 py-3 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              @click="handleClearStatsClick"
            >
              Очистить
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
