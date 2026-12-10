import { useState, useEffect, useRef, useCallback } from 'react'
import { TimerSettings, TimerMode } from '../types'

const DEFAULTS: TimerSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  autoStart: false,
  longBreakInterval: 4,
}

function secondsFor(mode: TimerMode, s: TimerSettings) {
  if (mode === 'FOCUS') return s.focusMinutes * 60
  if (mode === 'SHORT_BREAK') return s.shortBreakMinutes * 60
  return s.longBreakMinutes * 60
}

interface UseTimerResult {
  mode: TimerMode
  timeLeft: number
  isRunning: boolean
  pomodoroCount: number
  sessionPomodoros: number
  start: () => void
  pause: () => void
  reset: () => void
  skip: () => void
  switchMode: (next: TimerMode) => void
  setMode: (next: TimerMode) => void
}

export function useTimer(
  initialSettings: TimerSettings,
  initialMode: TimerMode,
  onComplete: (mode: TimerMode) => void
): UseTimerResult {
  const settingsRef = useRef(initialSettings)
  settingsRef.current = initialSettings

  const [mode, setMode] = useState<TimerMode>(initialMode)
  const [timeLeft, setTimeLeft] = useState(() => secondsFor(mode, initialSettings))
  const [isRunning, setIsRunning] = useState(false)
  const [pomodoroCount, setPomodoroCount] = useState(0)
  const [sessionPomodoros, setSessionPomodoros] = useState(0)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    clear()
    setIsRunning(false)
    setTimeLeft(secondsFor(mode, settingsRef.current))
  }, [mode, clear])

  const switchMode = useCallback(
    (next: TimerMode) => {
      clear()
      setIsRunning(false)
      setMode(next)
      setTimeLeft(secondsFor(next, settingsRef.current))
    },
    [clear]
  )

  const handleComplete = useCallback(() => {
    if (mode === 'FOCUS') {
      setPomodoroCount((c) => c + 1)
      setSessionPomodoros((s) => s + 1)
    }
    const interval = settingsRef.current.longBreakInterval
    const next =
      mode === 'FOCUS'
        ? sessionPomodoros + 1 >= interval
          ? 'LONG_BREAK'
          : 'SHORT_BREAK'
        : 'FOCUS'
    if (settingsRef.current.autoStart) {
      switchMode(next)
      setIsRunning(true)
    } else {
      switchMode(next)
    }
    onComplete(mode)
  }, [mode, sessionPomodoros, switchMode, settingsRef, onComplete])

  const tick = useCallback(() => {
    setTimeLeft((t) => {
      if (t <= 1) {
        clear()
        handleComplete()
        return 0
      }
      return t - 1
    })
  }, [clear, handleComplete])

  useEffect(() => {
    if (!isRunning) return
    intervalRef.current = setInterval(tick, 1000)
    return clear
  }, [isRunning, tick, clear])

  // When settings change and the timer is not running, resync the display
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(secondsFor(mode, settingsRef.current))
    }
  }, [initialSettings, mode, isRunning])

  const start = useCallback(() => setIsRunning(true), [])
  const pause = useCallback(() => setIsRunning(false), [])

  const skip = useCallback(() => {
    if (mode === 'FOCUS') {
      setPomodoroCount((c) => c + 1)
      setSessionPomodoros((s) => s + 1)
    }
    const interval = settingsRef.current.longBreakInterval
    const next =
      sessionPomodoros + 1 >= interval && mode === 'FOCUS'
        ? 'LONG_BREAK'
        : mode === 'FOCUS'
        ? 'SHORT_BREAK'
        : 'FOCUS'
    switchMode(next)
  }, [mode, sessionPomodoros, switchMode])

  return {
    mode,
    timeLeft,
    isRunning,
    pomodoroCount,
    sessionPomodoros,
    start,
    pause,
    reset,
    skip,
    switchMode,
    setMode,
  }
}
