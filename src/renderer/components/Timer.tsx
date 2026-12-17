import type { CSSProperties } from 'react'
import {
  Coffee,
  Moon,
  Pause,
  Play,
  RefreshCw,
  SkipForward,
} from 'lucide-react'
import { MODE_LABELS, TimerMode } from '../types'

interface TimerProps {
  mode: TimerMode
  timeLeft: number
  modeDuration: number
  isRunning: boolean
  pomodoroCount: number
  sessionPomodoros: number
  longBreakInterval: number
  start: () => void
  pause: () => void
  reset: () => void
  skip: () => void
  setMode: (next: TimerMode) => void
  selectedTask?: string
}

export default function Timer({
  mode,
  timeLeft,
  modeDuration,
  isRunning,
  pomodoroCount,
  sessionPomodoros,
  longBreakInterval,
  start,
  pause,
  reset,
  skip,
  setMode,
  selectedTask,
}: TimerProps) {
  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60
  const { label } = MODE_LABELS[mode]
  const progress = Math.min(
    100,
    Math.max(0, ((modeDuration - timeLeft) / modeDuration) * 100)
  )
  const timerStyle = { '--progress': `${progress}%` } as CSSProperties

  return (
    <section className={`timer-card mode-${mode.toLowerCase()}`}>
      <div className="timer-card-header">
        <div>
          <span className="eyebrow">Make space for focus</span>
          <h1>Your focus session</h1>
        </div>
        <div className={`status-pill ${isRunning ? 'running' : ''}`}>
          <span />
          {isRunning ? 'In progress' : 'Ready'}
        </div>
      </div>

      <div className="modes">
        {(['FOCUS', 'SHORT_BREAK', 'LONG_BREAK'] as TimerMode[]).map((m) => (
          <button
            key={m}
            className={`modechip ${mode === m ? 'active' : ''}`}
            onClick={() => setMode(m)}
            title={MODE_LABELS[m].label}
            aria-pressed={mode === m}
          >
            {m === 'FOCUS' && <span className="mode-dot" />}
            {m === 'SHORT_BREAK' && <Coffee size={15} />}
            {m === 'LONG_BREAK' && <Moon size={15} />}
            {MODE_LABELS[m].label}
          </button>
        ))}
      </div>

      <div className="timer-ring" style={timerStyle}>
        <div className="timer-ring-inner">
          <div className="timer-label">{label}</div>
          <div className="timer" aria-live="polite">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <p className="timer-caption">
            {selectedTask || 'Choose one task. Do one thing well.'}
          </p>
        </div>
      </div>

      <div className="controls">
        <button
          className="btn btn-primary btn-start"
          onClick={isRunning ? pause : start}
          disabled={timeLeft === 0}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
          {isRunning ? 'Pause session' : 'Start focusing'}
        </button>
        <button
          className="btn btn-outline btn-icon"
          onClick={reset}
          title="Reset"
          aria-label="Reset timer"
        >
          <RefreshCw size={18} />
        </button>
        <button
          className="btn btn-outline btn-icon"
          onClick={skip}
          disabled={timeLeft === 0}
          title="Skip"
          aria-label="Skip session"
        >
          <SkipForward size={18} />
        </button>
      </div>

      <div className="session-stats">
        <div>
          <strong>{pomodoroCount}</strong>
          <span>Pomodoros today</span>
        </div>
        <div className="stat-divider" />
        <div>
          <strong>
            {sessionPomodoros}/{longBreakInterval}
          </strong>
          <span>Until a long break</span>
        </div>
      </div>
    </section>
  )
}
