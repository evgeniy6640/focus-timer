import type { FocusSession } from '@/entities/session/model/types'

const TIMER_COMPLETED_NOTIFICATION_TAG = 'focus-timer-completed'
const APP_FAVICON_URL = `${import.meta.env.BASE_URL}favicon.svg`

function hasNotificationSupport() {
  return typeof window !== 'undefined' && 'Notification' in window
}

export async function prepareTimerCompletedNotification() {
  if (!hasNotificationSupport()) return
  if (Notification.permission !== 'default') return

  try {
    await Notification.requestPermission()
  } catch (error) {
    console.error('Failed to request notification permission:', error)
  }
}

export function showTimerCompletedNotification(completed: FocusSession) {
  if (!hasNotificationSupport()) return
  if (Notification.permission !== 'granted') return

  const notification = new Notification('Таймер завершён', {
    body: `Задача «${completed.taskTitle}» выполнена`,
    tag: TIMER_COMPLETED_NOTIFICATION_TAG,
    icon: APP_FAVICON_URL,
  })

  notification.onclick = () => {
    window.focus()
    notification.close()
  }
}
