import { ref } from 'vue'
import { defineStore } from 'pinia'

type ModalConfirmHandler = () => void | Promise<void>

type ModalVariant = 'default' | 'confirm'

export const useModalStore = defineStore('modal', () => {
  const isOpen = ref(false)
  const title = ref('')
  const message = ref('')
  const variant = ref<ModalVariant>('default')
  const confirmLabel = ref('Подтвердить')
  const cancelLabel = ref('Отмена')
  const onConfirm = ref<ModalConfirmHandler | null>(null)

  function openModal(payload: { title?: string; message: string }) {
    title.value = payload.title ?? ''
    message.value = payload.message
    variant.value = 'default'
    confirmLabel.value = 'Подтвердить'
    cancelLabel.value = 'Отмена'
    onConfirm.value = null
    isOpen.value = true
  }

  function openErrorModal(payload: { title?: string; message: string }) {
    openModal({
      title: payload.title ?? 'Ошибка',
      message: payload.message,
    })
  }

  function openConfirmModal(payload: {
    title?: string
    message: string
    confirmLabel?: string
    cancelLabel?: string
    onConfirm: ModalConfirmHandler
  }) {
    title.value = payload.title ?? ''
    message.value = payload.message
    variant.value = 'confirm'
    confirmLabel.value = payload.confirmLabel ?? 'Подтвердить'
    cancelLabel.value = payload.cancelLabel ?? 'Отмена'
    onConfirm.value = payload.onConfirm
    isOpen.value = true
  }

  function closeModal() {
    isOpen.value = false
    title.value = ''
    message.value = ''
    variant.value = 'default'
    confirmLabel.value = 'Подтвердить'
    cancelLabel.value = 'Отмена'
    onConfirm.value = null
  }

  return {
    isOpen,
    title,
    message,
    variant,
    confirmLabel,
    cancelLabel,
    onConfirm,
    openModal,
    openErrorModal,
    openConfirmModal,
    closeModal,
  }
})
