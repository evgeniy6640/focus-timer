import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false)
  const title = ref('')
  const message = ref('')

  function openErrorModal(payload: { title?: string; message: string }) {
    title.value = payload.title ?? 'Ошибка'
    message.value = payload.message
    isOpen.value = true
  }

  function closeModal() {
    isOpen.value = false
    title.value = ''
    message.value = ''
  }

  return {
    isOpen,
    title,
    message,
    openErrorModal,
    closeModal,
  }
})
