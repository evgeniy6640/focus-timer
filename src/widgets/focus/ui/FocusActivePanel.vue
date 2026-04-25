<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Pause, Play } from 'lucide-vue-next'
import FocusScreenHeader from '@/widgets/focus/ui/FocusScreenHeader.vue'

const props = defineProps<{
  title: string
  displayTime: string
  isRunning: boolean
}>()

const emit = defineEmits<{
  pause: []
  resume: []
  cancel: []
  finish: []
}>()

type FlipClockItem = {
  key: number
  type: 'digit' | 'separator'
  current: string
  previous: string
  isFlipping: boolean
}

const FLIP_DURATION_MS = 650
const timeUnitLabels = ['Часы', 'Минуты', 'Секунды'] as const
const flipClockItems = ref<FlipClockItem[]>([])
const flipTimeouts = new Map<number, number>()

const timeGroups = computed(() => {
  const groups: Array<{
    key: string
    label: string
    items: FlipClockItem[]
    separator: string | null
  }> = []

  let currentGroup: FlipClockItem[] = []
  let groupIndex = 0

  flipClockItems.value.forEach((item) => {
    if (item.type === 'separator') {
      groups.push({
        key: `time-group-${groupIndex}`,
        label: timeUnitLabels[groupIndex] ?? '',
        items: currentGroup,
        separator: item.current,
      })
      currentGroup = []
      groupIndex += 1
      return
    }

    currentGroup.push(item)
  })

  if (currentGroup.length > 0) {
    groups.push({
      key: `time-group-${groupIndex}`,
      label: timeUnitLabels[groupIndex] ?? '',
      items: currentGroup,
      separator: null,
    })
  }

  return groups
})

function createFlipClockItems(value: string): FlipClockItem[] {
  return value.split('').map((char, index) => ({
    key: index,
    type: char === ':' ? 'separator' : 'digit',
    current: char,
    previous: char,
    isFlipping: false,
  }))
}

function clearFlipTimeout(index: number) {
  const timeoutId = flipTimeouts.get(index)

  if (timeoutId === undefined) return

  window.clearTimeout(timeoutId)
  flipTimeouts.delete(index)
}

function resetFlipClock(value: string) {
  flipTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId))
  flipTimeouts.clear()
  flipClockItems.value = createFlipClockItems(value)
}

function hasSameStructure(value: string) {
  if (flipClockItems.value.length !== value.length) return false

  return value
    .split('')
    .every(
      (char, index) =>
        flipClockItems.value[index]?.type ===
        (char === ':' ? 'separator' : 'digit'),
    )
}

function syncFlipClock(value: string) {
  if (!hasSameStructure(value)) {
    resetFlipClock(value)
    return
  }

  value.split('').forEach((char, index) => {
    const item = flipClockItems.value[index]

    if (!item) return

    if (item.type === 'separator') {
      item.current = char
      item.previous = char
      item.isFlipping = false
      return
    }

    if (item.current === char) return

    clearFlipTimeout(index)
    item.previous = item.current
    item.current = char
    item.isFlipping = true

    const timeoutId = window.setTimeout(() => {
      const target = flipClockItems.value[index]

      if (!target) return

      target.previous = target.current
      target.isFlipping = false
      flipTimeouts.delete(index)
    }, FLIP_DURATION_MS)

    flipTimeouts.set(index, timeoutId)
  })
}

watch(
  () => props.displayTime,
  (value) => {
    if (flipClockItems.value.length === 0) {
      resetFlipClock(value)
      return
    }

    syncFlipClock(value)
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  flipTimeouts.forEach((timeoutId) => window.clearTimeout(timeoutId))
  flipTimeouts.clear()
})
</script>

<template>
  <FocusScreenHeader />
  <div
    class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col justify-center sm:gap-10 gap-6 font-consolas text-3xl sm:text-4xl text-center sm:pt-0 pt-30"
  >
    <h1 class="bg-grey-1 rounded-[28px] pt-4 pb-5 px-8">
      <span
        class="sm:text-5xl text-3xl underline underline-offset-4 line-clamp-2"
      >
        {{ title }}
      </span>
    </h1>

    <div
      class="flex flex-nowrap items-start justify-center gap-[clamp(0.18rem,1.2vw,0.6rem)] tabular-nums"
      role="timer"
      aria-live="off"
      :aria-label="`Таймер: ${props.displayTime}`"
    >
      <template v-for="group in timeGroups" :key="group.key">
        <div class="flex flex-col items-center gap-2">
          <div
            class="flex items-center justify-center gap-[clamp(0.18rem,1.2vw,0.6rem)]"
          >
            <div
              v-for="item in group.items"
              :key="item.key"
              class="relative h-[clamp(3.3rem,15vw,6rem)] w-[clamp(2.4rem,11vw,4.4rem)] rounded-xl [perspective:900px] after:absolute after:inset-x-0 after:top-1/2 after:z-[5] after:h-[2px] after:-translate-y-1/2 after:bg-grey-3 after:content-[''] sm:after:h-[4px] bg-white"
            >
              <div
                class="absolute left-0 top-0 flex h-1/2 w-full justify-center overflow-hidden rounded-t-xl text-black [-webkit-backface-visibility:hidden] [backface-visibility:hidden]"
              >
                <span
                  class="absolute bottom-[-0.5em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.current }}
                </span>
              </div>

              <div
                class="absolute bottom-0 left-0 flex h-[calc(50%+1px)] w-[calc(100%+0.5px)] justify-center overflow-hidden rounded-b-xl border-t-1 border-grey-3 bg-white text-black shadow-[inset_0_-4px_6px_-4px_rgba(0,0,0,0.5)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] sm:w-[calc(100%-1px)]"
              >
                <span
                  class="absolute top-[-0.49em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.previous }}
                </span>
              </div>

              <div
                v-if="item.isFlipping"
                class="animate-flip-top absolute left-0 top-0 z-[6] flex h-1/2 w-full justify-center overflow-hidden rounded-t-xl border-b-1 border-grey-3 bg-white text-black shadow-[inset_0_4px_6px_-4px_rgba(0,0,0,0.5)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform-origin:bottom]"
              >
                <span
                  class="absolute bottom-[-0.5em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.previous }}
                </span>
              </div>

              <div
                v-if="item.isFlipping"
                class="animate-flip-bottom absolute bottom-0 left-0 z-[7] flex h-1/2 w-[calc(100%+0.5px)] justify-center overflow-hidden rounded-b-xl border-t-1 border-r-0 border-l-0 border-grey-3 bg-white text-black shadow-[inset_0_-4px_6px_-4px_rgba(0,0,0,0.5)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateX(90deg)] [transform-origin:top] sm:w-full sm:border-t-2"
              >
                <span
                  class="absolute top-[-0.51em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:top-[-0.52em] sm:left-[calc(50%)] sm:translate-y-0"
                >
                  {{ item.current }}
                </span>
              </div>
            </div>
          </div>

          <span
            class="mt-2 -mb-2 text-[clamp(0.65rem,2vw,1rem)] font-semibold leading-none tracking-[0.18em] uppercase text-white"
          >
            {{ group.label }}
          </span>
        </div>

        <span
          v-if="group.separator"
          class="flex h-[clamp(3.3rem,15vw,6rem)] min-w-[clamp(0.5rem,2.4vw,0.9rem)] -translate-y-[0.08em] items-center justify-center text-[clamp(2.4rem,10vw,4.1rem)] leading-none font-bold text-white"
        >
          {{ group.separator }}
        </span>
      </template>
    </div>

    <div
      class="flex justify-between gap-3 rounded-[28px] bg-grey-1 px-4 py-4 text-2xl sm:px-6"
    >
      <button
        class="w-full rounded-[21px] bg-grey-2 px-5 py-2 text-sm cursor-pointer transition-colors hover:bg-accent sm:px-8 sm:text-2xl"
        @click="emit('cancel')"
      >
        Отменить
      </button>

      <button
        v-if="isRunning"
        class="cursor-pointer px-1 transition-colors hover:text-accent sm:px-2"
        @click="emit('pause')"
      >
        <svg
          class="sm:w-15 sm:h-15 w-12 h-12"
          width="800px"
          height="800px"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 6C2 4.11438 2 3.17157 2.58579 2.58579C3.17157 2 4.11438 2 6 2C7.88562 2 8.82843 2 9.41421 2.58579C10 3.17157 10 4.11438 10 6V18C10 19.8856 10 20.8284 9.41421 21.4142C8.82843 22 7.88562 22 6 22C4.11438 22 3.17157 22 2.58579 21.4142C2 20.8284 2 19.8856 2 18V6Z"
            fill="currnetColor"
          />
          <path
            d="M14 6C14 4.11438 14 3.17157 14.5858 2.58579C15.1716 2 16.1144 2 18 2C19.8856 2 20.8284 2 21.4142 2.58579C22 3.17157 22 4.11438 22 6V18C22 19.8856 22 20.8284 21.4142 21.4142C20.8284 22 19.8856 22 18 22C16.1144 22 15.1716 22 14.5858 21.4142C14 20.8284 14 19.8856 14 18V6Z"
            fill="currnetColor"
          />
        </svg>
      </button>

      <button
        v-else
        class="cursor-pointer px-1 transition-colors hover:text-accent sm:px-2"
        @click="emit('resume')"
      >
        <Play class="h-12 w-12 fill-current sm:h-15 sm:w-15" />
      </button>

      <button
        class="w-full rounded-[21px] bg-grey-2 px-5 py-2 text-sm cursor-pointer transition-colors hover:bg-accent sm:px-8 sm:text-2xl"
        @click="emit('finish')"
      >
        Завершить
      </button>
    </div>
  </div>
</template>
