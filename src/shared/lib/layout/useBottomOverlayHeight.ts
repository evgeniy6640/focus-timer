import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

export interface BottomOverlayExpose {
  getBottomOverlayElement: () => HTMLElement | null
}

function isHtmlElement(value: unknown): value is HTMLElement {
  return value instanceof HTMLElement
}

export function useBottomOverlayHeight(
  overlayResolvers: Array<() => HTMLElement | null>,
) {
  const bottomOverlayHeight = ref(0)

  let bottomOverlayObserver: ResizeObserver | null = null

  function updateBottomOverlayHeight() {
    const heights = overlayResolvers.map((resolveElement) => {
      return resolveElement()?.getBoundingClientRect().height ?? 0
    })

    bottomOverlayHeight.value = Math.ceil(Math.max(0, ...heights))
  }

  function observeBottomOverlays() {
    bottomOverlayObserver?.disconnect()

    if (typeof ResizeObserver === 'undefined') {
      updateBottomOverlayHeight()
      return
    }

    bottomOverlayObserver = new ResizeObserver(() => {
      updateBottomOverlayHeight()
    })

    overlayResolvers
      .map((resolveElement) => resolveElement())
      .filter(isHtmlElement)
      .forEach((element) => {
        bottomOverlayObserver?.observe(element)
      })

    updateBottomOverlayHeight()
  }

  async function refreshBottomOverlayHeight() {
    await nextTick()
    observeBottomOverlays()
  }

  onMounted(() => {
    void refreshBottomOverlayHeight()
    window.addEventListener('resize', updateBottomOverlayHeight)
  })

  onBeforeUnmount(() => {
    bottomOverlayObserver?.disconnect()
    window.removeEventListener('resize', updateBottomOverlayHeight)
  })

  return {
    bottomOverlayHeight,
    refreshBottomOverlayHeight,
  }
}
