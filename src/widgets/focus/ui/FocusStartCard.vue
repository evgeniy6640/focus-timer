<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'
import type { SessionMode } from '@/entities/session/model/types'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'

const emit = defineEmits<{
  start: [
    payload: {
      mode: SessionMode
      taskTitle: string
      plannedDurationMs?: number
    },
  ]
}>()

const mode = ref<SessionMode>('timer')
const taskTitle = ref('')
const hours = ref(0)
const minutes = ref(25)
const seconds = ref(0)
const modalStore = useModalStore()

const options = {
  stopwatch: 'Секундомер',
  timer: 'Таймер',
}

const arrowLeft = ref('50%')
const selectedLabel = computed(() => options[mode.value])

function updateArrowPosition() {
  const text = selectedLabel.value

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.font = '400 30px monospace'

  const textWidth = ctx.measureText(text).width
  const gap = 12

  arrowLeft.value = `calc(50% + ${textWidth / 2 + gap}px)`
}

onMounted(updateArrowPosition)
watch(mode, updateArrowPosition)

const plannedDurationMs = computed(() => {
  return (
    hours.value * 60 * 60 * 1000 +
    minutes.value * 60 * 1000 +
    seconds.value * 1000
  )
})

function handleStart() {
  emit('start', {
    mode: mode.value,
    taskTitle: taskTitle.value,
    plannedDurationMs:
      mode.value === 'timer' ? plannedDurationMs.value : undefined,
  })
}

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
    class="min-h-[calc(var(--app-content-viewport-height)-80px)] flex flex-col justify-center gap-5 font-consolas text-3xl sm:text-4xl sm:pt-0 pt-30"
  >
    <div class="relative">
      <select
        v-model="mode"
        class="w-full rounded-[28px] border border-white/8 pl-2 pr-8 sm:py-5 py-4 text-center shadow-soft bg-grey-1 appearance-none cursor-pointer transition-colors hover:bg-accent focus:outline-0"
      >
        <option class="bg-grey-1" value="timer">Таймер</option>
        <option class="bg-grey-1" value="stopwatch">Секундомер</option>
      </select>

      <svg
        class="pointer-events-none absolute top-1/2 -translate-y-1/2 sm:mt-1 mt-0.75 sm:right-0 sm:ml-0 sm:size-10 size-9 -ml-5"
        :style="{ left: arrowLeft }"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
          clip-rule="evenodd"
        />
      </svg>
    </div>

    <input
      v-model="taskTitle"
      type="text"
      class="w-full rounded-[28px] border px-4 sm:py-5 py-4 text-center shadow-soft focus:outline-0 focus:border-accent bg-grey-1 transition-colors"
      placeholder="Название задачи"
    />

    <div v-if="mode === 'timer'" class="grid grid-cols-3 gap-5 text-center">
      <div>
        <input
          v-model.number="hours"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Часы</label>
      </div>

      <div>
        <input
          v-model.number="minutes"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Минуты</label>
      </div>

      <div>
        <input
          v-model.number="seconds"
          type="number"
          min="0"
          class="w-full rounded-[28px] border px-3 sm:py-5 py-4 bg-grey-1 text-center no-spinner transition-colors focus:outline-0 focus:border-accent"
        />
        <label class="mt-2 -mb-2 block text-xl">Секунды</label>
      </div>
    </div>

    <button
      class="rounded-[28px] bg-white px-4 sm:py-5 py-4 text-black cursor-pointer hover:bg-accent transition-colors"
      @click="handleStart"
    >
      Начать
    </button>
  </div>
</template>
