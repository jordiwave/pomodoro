export type TimerMode = 'FOCUS' | 'SHORT_BREAK' | 'LONG_BREAK'

export interface TimerSettings {
  focusMinutes: number
  shortBreakMinutes: number
  longBreakMinutes: number
  autoStart: boolean
  longBreakInterval: number
}

export interface Task {
  id: string
  text: string
  completed: boolean
  pomodoros: number
}

export interface SoundItem {
  id: 'rain' | 'cafe' | 'ocean' | 'campfire'
  label: string
  icon: string
}

export const DEFAULT_SETTINGS: TimerSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  autoStart: false,
  longBreakInterval: 4,
}

export const MODE_LABELS: Record<TimerMode, { label: string; icon: string }> = {
  FOCUS: { label: 'Focus', icon: '🍅' },
  SHORT_BREAK: { label: 'Short Break', icon: '☕' },
  LONG_BREAK: { label: 'Long Break', icon: '🌙' },
}

export const SOUNDS: SoundItem[] = [
  { id: 'rain', label: 'Rain', icon: '🌧' },
  { id: 'cafe', label: 'Cafe', icon: '☕' },
  { id: 'ocean', label: 'Ocean', icon: '🌊' },
  { id: 'campfire', label: 'Campfire', icon: '🔥' },
]
