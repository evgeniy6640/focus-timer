<script setup lang="ts">
import { useModalStore } from '@/shared/ui/modal/model/useModalStore'

const modalStore = useModalStore()
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modalStore.isOpen"
      class="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 text-center"
      @click="modalStore.closeModal()"
    >
      <div
        class="rounded-[28px] max-w-md bg-grey-3 py-6 px-12 shadow-soft sm:m-0 m-4"
        @click.stop
      >
        <div class="mb-6">
          <h2 class="sm:text-2xl text-xl font-semibold text-white shadow-text">
            {{ modalStore.message }}
          </h2>
        </div>

        <div class="mt-6 flex justify-center">
          <button
            class="rounded-[16px] bg-white sm:text-2xl text-xl px-8 pt-2 pb-3 text-black cursor-pointer hover:bg-accent shadow-soft"
            @click="modalStore.closeModal()"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
