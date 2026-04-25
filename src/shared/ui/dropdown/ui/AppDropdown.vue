<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

type DropdownValue = string | number

type DropdownOption = {
  value: DropdownValue
  label: string
}

const props = withDefaults(
  defineProps<{
    modelValue: DropdownValue
    options: DropdownOption[]
    variant?: 'pill' | 'field'
    align?: 'center' | 'start'
    ariaLabel?: string
  }>(),
  {
    variant: 'field',
    align: 'start',
    ariaLabel: 'Выберите значение',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: DropdownValue]
}>()

const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLButtonElement | null>(null)
const optionRefs = ref<(HTMLButtonElement | null)[]>([])
const isOpen = ref(false)
const listboxId = `app-dropdown-${Math.random().toString(36).slice(2, 9)}`

const selectedIndex = computed(() => {
  return props.options.findIndex((option) => option.value === props.modelValue)
})

const selectedLabel = computed(() => {
  return (
    props.options[selectedIndex.value]?.label ?? props.options[0]?.label ?? ''
  )
})

const triggerClasses = computed(() => {
  const baseClasses =
    'w-full border border-white/8 bg-grey-1 shadow-soft transition-colors focus:outline-0 focus:border-accent cursor-pointer'

  if (props.variant === 'pill') {
    return `${baseClasses} rounded-[28px] pl-6 pr-2 py-4 sm:py-5 hover:bg-accent`
  }

  return `${baseClasses} rounded-[15px] px-3 py-2 hover:bg-accent`
})

const contentClasses = computed(() => {
  if (props.align === 'center') {
    return 'justify-center gap-2 text-center'
  }

  return 'justify-between gap-3 text-left'
})

const menuClasses = computed(() => {
  const baseClasses =
    'absolute left-0 right-0 z-30 border border-white/8 bg-grey-1 p-2 shadow-soft flex flex-col gap-2'

  if (props.variant === 'pill') {
    return `${baseClasses} top-[calc(100%+12px)] rounded-[28px]`
  }

  return `${baseClasses} top-[calc(100%+8px)] rounded-[18px]`
})

const optionClasses = computed(() => {
  const baseClasses =
    'w-full rounded-[14px] px-4 py-3 transition-colors cursor-pointer focus:outline-0 focus:bg-white hover:bg-accent'

  if (props.align === 'center') {
    return `${baseClasses} text-center`
  }

  return `${baseClasses} text-left`
})

function setOptionRef(element: HTMLButtonElement | null, index: number) {
  optionRefs.value[index] = element
}

function focusOption(index: number) {
  nextTick(() => {
    optionRefs.value[index]?.focus()
  })
}

function openMenu(target: 'selected' | 'first' | 'last' = 'selected') {
  if (props.options.length === 0) return

  isOpen.value = true

  let index = selectedIndex.value >= 0 ? selectedIndex.value : 0

  if (target === 'first') {
    index = 0
  }

  if (target === 'last') {
    index = props.options.length - 1
  }

  focusOption(index)
}

function closeMenu(restoreFocus = false) {
  isOpen.value = false

  if (restoreFocus) {
    nextTick(() => {
      triggerRef.value?.focus()
    })
  }
}

function toggleMenu() {
  if (isOpen.value) {
    closeMenu()
    return
  }

  openMenu()
}

function selectOption(value: DropdownValue) {
  emit('update:modelValue', value)
  closeMenu(true)
}

function handleDocumentClick(event: MouseEvent) {
  const target = event.target as Node | null

  if (!target || !rootRef.value) return

  if (!rootRef.value.contains(target)) {
    closeMenu()
  }
}

function handleTriggerKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    openMenu('selected')
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    openMenu('last')
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    toggleMenu()
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu()
  }
}

function handleOptionKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusOption((index + 1) % props.options.length)
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    focusOption((index - 1 + props.options.length) % props.options.length)
    return
  }

  if (event.key === 'Home') {
    event.preventDefault()
    focusOption(0)
    return
  }

  if (event.key === 'End') {
    event.preventDefault()
    focusOption(props.options.length - 1)
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    selectOption(props.options[index].value)
    return
  }

  if (event.key === 'Escape' || event.key === 'Tab') {
    closeMenu(event.key === 'Escape')
  }
}

onMounted(() => {
  document.addEventListener('click', handleDocumentClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick)
})
</script>

<template>
  <div ref="rootRef" class="relative">
    <button
      ref="triggerRef"
      type="button"
      :class="triggerClasses"
      :aria-expanded="isOpen"
      :aria-haspopup="'listbox'"
      :aria-controls="listboxId"
      :aria-label="ariaLabel"
      @click="toggleMenu"
      @keydown="handleTriggerKeydown"
    >
      <span class="flex w-full items-center ml-1" :class="contentClasses">
        <span class="truncate sm:mb-0 -mb-1">{{ selectedLabel }}</span>
        <svg
          class="size-8 shrink-0 transition-transform mt-1.5 mr-1"
          :class="isOpen ? 'rotate-180' : ''"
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
      </span>
    </button>

    <div v-if="isOpen" :id="listboxId" :class="menuClasses" role="listbox">
      <button
        v-for="(option, index) in options"
        :ref="
          (element) => setOptionRef(element as HTMLButtonElement | null, index)
        "
        :key="option.value"
        type="button"
        role="option"
        :aria-selected="option.value === modelValue"
        :class="[
          optionClasses,
          option.value === modelValue ? 'bg-white text-black' : '',
        ]"
        @click="selectOption(option.value)"
        @keydown="handleOptionKeydown($event, index)"
      >
        {{ option.label }}
      </button>
    </div>
  </div>
</template>
