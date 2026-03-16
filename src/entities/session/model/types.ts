export type SessionMode = 'stopwatch' | 'timer';
export type ActiveSessionState = 'running' | 'paused';

export interface ActiveSession {
  mode: SessionMode;
  taskTitle: string;
  plannedDurationMs?: number; // только для timer

  state: ActiveSessionState;

  startedAtEpochMs: number;
  pausedTotalMs: number;
  pausedAtEpochMs?: number;
}

export interface FocusSession {
  id: string;
  mode: SessionMode;
  taskTitle: string;

  startedAt: number;
  endedAt: number;
  durationMs: number;

  plannedDurationMs?: number;

  createdAt: number;
  updatedAt: number;
}