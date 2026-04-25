<script setup lang="ts">
import { useFocusSessionController } from '@/features/focus/start-session/model/useFocusSessionController'
import FocusStartCard from '@/widgets/focus/ui/FocusStartCard.vue'
import FocusActivePanel from '@/widgets/focus/ui/FocusActivePanel.vue'

const { activeSessionStore, displayTime, handleStart, handleFinish } =
  useFocusSessionController()
</script>

<template>
  <section class="max-w-xl m-auto">
    <FocusStartCard v-if="!activeSessionStore.isActive" @start="handleStart" />

    <FocusActivePanel
      v-else
      :title="activeSessionStore.activeSession?.taskTitle ?? ''"
      :display-time="displayTime"
      :is-running="!!activeSessionStore.isRunning"
      @pause="activeSessionStore.pauseSession()"
      @resume="activeSessionStore.resumeSession()"
      @cancel="activeSessionStore.cancelSession()"
      @finish="handleFinish"
    />
  </section>
</template>
