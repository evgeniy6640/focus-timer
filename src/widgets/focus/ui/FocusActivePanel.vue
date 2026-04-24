<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'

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
const modalStore = useModalStore()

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
function handleHelpClick() {
  modalStore.openModal({
    title: 'Помощь',
    message:
      'Это приложение помогает фокусироваться на задачах и отслеживать активность \n \n' +
      'В нём можно запускать таймер или секундомер для работы, включать музыку для концентрации и смотреть статистику по завершённым сессиям',
  })
}
</script>

<template>
  <header class="w-max flex text-white">
    <div
      class="absolute xl:top-10 xl:left-15.5 bg-grey-1 rounded-full p-4 shadow-soft top-0 left-0"
    >
      <svg
        class="sm:size-10.25 size-7.5"
        width="41"
        height="41"
        viewBox="0 0 41 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M41 20.5C41 25.9369 38.8402 31.1512 34.9957 34.9957C31.1512 38.8402 25.9369 41 20.5 41C15.0631 41 9.84881 38.8402 6.00431 34.9957C2.15982 31.1512 0 25.9369 0 20.5C0 20.0469 0.179985 19.6124 0.500359 19.292C0.820734 18.9717 1.25526 18.7917 1.70833 18.7917C2.16141 18.7917 2.59593 18.9717 2.91631 19.292C3.23668 19.6124 3.41667 20.0469 3.41667 20.5C3.41667 23.8788 4.41859 27.1817 6.29573 29.991C8.17287 32.8003 10.8409 34.9899 13.9625 36.2829C17.0841 37.5759 20.519 37.9142 23.8328 37.2551C27.1466 36.5959 30.1906 34.9689 32.5797 32.5797C34.9689 30.1906 36.5959 27.1466 37.2551 23.8328C37.9142 20.519 37.5759 17.0841 36.2829 13.9625C34.9899 10.8409 32.8003 8.17287 29.991 6.29573C27.1817 4.41859 23.8788 3.41667 20.5 3.41667C20.0469 3.41667 19.6124 3.23668 19.292 2.91631C18.9717 2.59593 18.7917 2.16141 18.7917 1.70833C18.7917 1.25526 18.9717 0.820734 19.292 0.500359C19.6124 0.179985 20.0469 0 20.5 0C25.9351 0.00587851 31.146 2.16758 34.9892 6.0108C38.8324 9.85403 40.9941 15.0649 41 20.5ZM17.5565 18.7917H13.6667C13.2136 18.7917 12.7791 18.9717 12.4587 19.292C12.1383 19.6124 11.9583 20.0469 11.9583 20.5C11.9583 20.9531 12.1383 21.3876 12.4587 21.708C12.7791 22.0283 13.2136 22.2083 13.6667 22.2083H17.5565C17.8174 22.6614 18.1791 23.0484 18.6136 23.3392C19.0481 23.6301 19.5436 23.817 20.062 23.8856C20.5803 23.9541 21.1074 23.9024 21.6026 23.7345C22.0977 23.5666 22.5476 23.287 22.9173 22.9173C23.287 22.5476 23.5666 22.0977 23.7345 21.6026C23.9024 21.1074 23.9541 20.5803 23.8856 20.062C23.817 19.5436 23.6301 19.0481 23.3392 18.6136C23.0484 18.1791 22.6614 17.8174 22.2083 17.5565V11.9583C22.2083 11.5053 22.0283 11.0707 21.708 10.7504C21.3876 10.43 20.9531 10.25 20.5 10.25C20.0469 10.25 19.6124 10.43 19.292 10.7504C18.9717 11.0707 18.7917 11.5053 18.7917 11.9583V17.5565C18.2799 17.8543 17.8543 18.2799 17.5565 18.7917ZM3.12113 15.006C3.459 15.006 3.78929 14.9058 4.07022 14.7181C4.35116 14.5304 4.57012 14.2636 4.69942 13.9514C4.82872 13.6393 4.86255 13.2958 4.79663 12.9644C4.73072 12.633 4.56801 12.3286 4.3291 12.0897C4.09018 11.8508 3.78579 11.6881 3.4544 11.6222C3.12302 11.5562 2.77953 11.5901 2.46737 11.7194C2.15522 11.8487 1.88841 12.0676 1.7007 12.3486C1.51298 12.6295 1.41279 12.9598 1.41279 13.2977C1.41279 13.7507 1.59278 14.1853 1.91315 14.5056C2.23353 14.826 2.66805 15.006 3.12113 15.006ZM7.21088 8.89529C7.54875 8.89529 7.87904 8.7951 8.15997 8.60739C8.44091 8.41967 8.65987 8.15287 8.78917 7.84071C8.91847 7.52855 8.9523 7.18506 8.88638 6.85368C8.82047 6.52229 8.65776 6.2179 8.41885 5.97898C8.17993 5.74007 7.87554 5.57737 7.54415 5.51145C7.21277 5.44553 6.86928 5.47936 6.55712 5.60866C6.24497 5.73796 5.97816 5.95693 5.79045 6.23786C5.60273 6.51879 5.50254 6.84908 5.50254 7.18696C5.50254 7.64004 5.68253 8.07456 6.0029 8.39493C6.32328 8.71531 6.7578 8.89529 7.21088 8.89529ZM13.2891 4.85338C13.627 4.85338 13.9573 4.75318 14.2382 4.56547C14.5192 4.37776 14.7381 4.11095 14.8674 3.79879C14.9967 3.48664 15.0306 3.14315 14.9646 2.81176C14.8987 2.48038 14.736 2.17598 14.4971 1.93707C14.2582 1.69815 13.9538 1.53545 13.6224 1.46953C13.291 1.40362 12.9475 1.43745 12.6354 1.56675C12.3232 1.69605 12.0564 1.91501 11.8687 2.19594C11.681 2.47688 11.5808 2.80717 11.5808 3.14504C11.5808 3.59812 11.7608 4.03264 12.0812 4.35302C12.4015 4.67339 12.836 4.85338 13.2891 4.85338Z"
          fill="currentColor"
        />
      </svg>
    </div>
    <span
      class="absolute xl:top-14 left-1/2 -translate-x-1/2 sm:text-4xl top-4 text-2xl"
      >focus-timer</span
    >
    <button
      type="button"
      class="absolute xl:top-10 xl:right-15.5 bg-grey-1 rounded-full p-5 shadow-soft top-0 right-0 cursor-pointer hover:bg-accent transition-colors"
      aria-label="Открыть подсказку"
      @click="handleHelpClick"
    >
      <svg
        class="sm:size-8.25 size-5.5"
        width="33"
        height="33"
        viewBox="0 0 19 31"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.29134 29H9.31061M2.00049 7.20114C3.04217 4.17452 5.913 2 9.29134 2C13.5489 2 17.0005 5.4538 17.0005 9.71429C17.0005 12.909 15.0599 15.65 12.2941 16.8215C10.8663 17.4263 10.1525 17.7287 9.90267 17.9622C9.60529 18.2403 9.54882 18.3255 9.4089 18.708C9.29134 19.0291 9.29134 19.5242 9.29134 20.5143V23.2143"
          stroke="currentColor"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </header>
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
              class="relative h-[clamp(3.3rem,15vw,6rem)] w-[clamp(2.4rem,11vw,4.4rem)] rounded-xl [perspective:900px] after:absolute after:inset-x-0 after:top-1/2 after:z-[5] sm:after:h-[4px] after:h-[2px] after:-translate-y-1/2 after:bg-grey-3 after:content-[''] bg-white"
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
                class="absolute bottom-0 left-0 flex sm:h-[calc(50%+1px)] h-[calc(50%+1px)] sm:w-[calc(100%-1px)] w-[calc(100%+0.5px)] justify-center overflow-hidden rounded-b-xl 0,0,0,0.14), text-black [-webkit-backface-visibility:hidden] [backface-visibility:hidden] border-grey-3 border-t-1 bg-white shadow-[inset_0_-4px_6px_-4px_rgba(0,0,0,0.5)]"
              >
                <span
                  class="absolute top-[-0.49em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.previous }}
                </span>
              </div>

              <div
                v-if="item.isFlipping"
                class="animate-flip-top absolute left-0 top-0 z-[6] flex h-1/2 w-full justify-center overflow-hidden rounded-t-xl text-black [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform-origin:bottom] shadow-[inset_0_4px_6px_-4px_rgba(0,0,0,0.5)] border-grey-3 border-b-1 bg-white"
              >
                <span
                  class="absolute bottom-[-0.5em] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.previous }}
                </span>
              </div>

              <div
                v-if="item.isFlipping"
                class="animate-flip-bottom absolute bottom-0 left-0 z-[7] flex h-1/2 sm:w-full w-[calc(100%+0.5px)] justify-center overflow-hidden rounded-b-xl 0,0,0,0.14), text-black [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateX(90deg)] [transform-origin:top] shadow-[inset_0_-4px_6px_-4px_rgba(0,0,0,0.5)] border-grey-3 sm:border-t-2 border-t-1 border-r-0 border-l-0 bg-white"
              >
                <span
                  class="absolute sm:top-[-0.52em] top-[-0.51em] sm:left-[calc(50%)] left-1/2 translate-y-[3px] text-[clamp(2.7rem,12vw,4.8rem)] leading-none font-bold text-black -translate-x-1/2 sm:translate-y-0"
                >
                  {{ item.current }}
                </span>
              </div>
            </div>
          </div>

          <span
            class="text-[clamp(0.65rem,2vw,1rem)] font-semibold leading-none tracking-[0.18em] uppercase text-white mt-2 -mb-2"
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
      class="flex gap-3 bg-grey-1 rounded-[28px] sm:px-6 px-4 py-4 text-2xl justify-between"
    >
      <button
        class="rounded-[21px] bg-grey-2 px-5 sm:px-8 py-2 sm:text-2xl text-sm cursor-pointer hover:bg-accent transition-colors w-full"
        @click="emit('cancel')"
      >
        Отменить
      </button>

      <button
        v-if="isRunning"
        class="cursor-pointer hover:text-accent transition-colors sm:px-2 px-1"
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
        class="cursor-pointer hover:text-accent transition-colors sm:px-2 px-1"
        @click="emit('resume')"
      >
        <svg
          class="sm:w-15 sm:h-15 w-12 h-12"
          width="800"
          height="800"
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M637.586 311.748L257.209 80.2114C193.526 41.4717 114.28 90.4845 114.28 168.473V631.523C114.28 709.613 193.526 758.525 257.209 719.785L637.586 488.365C701.746 449.32 701.746 350.792 637.586 311.748Z"
            fill="currentColor"
          />
        </svg>
      </button>

      <button
        class="rounded-[21px] bg-grey-2 px-5 sm:px-8 py-2 sm:text-2xl text-sm cursor-pointer hover:bg-accent transition-colors w-full"
        @click="emit('finish')"
      >
        Завершить
      </button>
    </div>
  </div>
</template>
