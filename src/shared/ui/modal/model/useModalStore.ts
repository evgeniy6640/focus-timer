import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false)
  const title = ref('')
  const message = ref('')

  function openModal(payload: { title?: string; message: string }) {
    title.value = payload.title ?? ''
    message.value = payload.message
    isOpen.value = true
  }

  function openErrorModal(payload: { title?: string; message: string }) {
    openModal({
      title: payload.title ?? 'Ошибка',
      message: payload.message,
    })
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
    openModal,
    openErrorModal,
    closeModal,
  }
})
