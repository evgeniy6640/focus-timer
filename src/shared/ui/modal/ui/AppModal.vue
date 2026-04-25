<script setup lang="ts">
import { ref } from 'vue'
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'

const modalStore = useModalStore()
const isConfirming = ref(false)

function handleClose() {
  if (isConfirming.value) return

  modalStore.closeModal()
}

async function handleConfirm() {
  if (!modalStore.onConfirm || isConfirming.value) return

  isConfirming.value = true

  try {
    await modalStore.onConfirm()
  } finally {
    isConfirming.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modalStore.isOpen"
      class="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 text-center"
      @click="handleClose"
    >
      <div
        class="rounded-[28px] max-w-xl bg-grey-3 sm:py-6 sm:px-12 py-6 px-6 shadow-soft sm:m-0 m-4"
        @click.stop
      >
        <div class="mb-6">
          <h2
            class="sm:text-2xl text-xl text-white shadow-text whitespace-pre-line"
          >
            {{ modalStore.message }}
          </h2>
        </div>

        <div
          v-if="modalStore.variant === 'confirm'"
          class="mt-6 flex flex-col-reverse justify-center gap-3 sm:flex-row"
        >
          <button
            class="rounded-2xl border border-white/8 bg-white sm:text-2xl text-xl px-8 pt-2.5 pb-3 text-black cursor-pointer hover:bg-accent shadow-soft transition-colors disabled:cursor-not-allowed disabled:opacity-50 min-w-52.5"
            :disabled="isConfirming"
            @click="handleClose"
          >
            {{ modalStore.cancelLabel }}
          </button>
          <button
            class="rounded-2xl bg-grey-1 sm:text-2xl text-xl px-8 pt-2.5 pb-3 text-white cursor-pointer hover:bg-accent shadow-soft transition-colors disabled:cursor-not-allowed disabled:opacity-50 min-w-52.5"
            :disabled="isConfirming"
            @click="handleConfirm"
          >
            {{ modalStore.confirmLabel }}
          </button>
        </div>

        <div v-else class="mt-6 flex justify-center">
          <button
            class="rounded-2xl bg-white sm:text-2xl text-xl px-8 pt-2.5 pb-3 text-black cursor-pointer hover:bg-accent shadow-soft transition-colors"
            @click="handleClose"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
