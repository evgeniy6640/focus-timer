<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    coverUrl?: string
    sizeClass?: string
    roundedClass?: string
  }>(),
  {
    coverUrl: undefined,
    sizeClass: 'h-16 w-16',
    roundedClass: 'rounded-xl',
  },
)

const coverClasses = computed(() => {
  return `${props.sizeClass} ${props.roundedClass} object-cover`
})

const placeholderClasses = computed(() => {
  return `flex ${props.sizeClass} items-center justify-center ${props.roundedClass} bg-gray-100 text-xs text-gray-400`
})
</script>

<template>
  <img v-if="coverUrl" :src="coverUrl" :alt="title" :class="coverClasses" />

  <div v-else :class="placeholderClasses">No Cover</div>
</template>
