import {
  Play,
  Pause,
  RefreshCw,
  SkipForward,
  Timer as TimerIcon,
} from 'lucide-react'
import { MODE_LABELS, TimerMode, TimerSettings } from '../types'

interface TimerProps {
  mode: TimerMode
  timeLeft: number
  isRunning: boolean
  pomodoroCount: number
  sessionPomodoros: number
  longBreakInterval: number
  start: () => void
  pause: () => void
  reset: () => void
  skip: () => void
  switchMode: (next: TimerMode) => void
  setMode: (next: TimerMode) => void
}

export default function Timer({
  mode,
  timeLeft,
  isRunning,
  pomodoroCount,
  sessionPomodoros,
  longBreakInterval,
  start,
  pause,
  reset,
  skip,
  switchMode,
  setMode,
}: TimerProps) {
  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60
  const { label, icon } = MODE_LABELS[mode]

  return (
    <section className="timer-card">
      <div className="modes">
        {(['FOCUS', 'SHORT_BREAK', 'LONG_BREAK'] as TimerMode[]).map((m) => (
          <button
            key={m}
            className={`modechip ${mode === m ? 'active' : ''}`}
            onClick={() => setMode(m)}
            title={MODE_LABELS[m].label}
          >
            {MODE_LABELS[m].icon} {MODE_LABELS[m].label}
          </button>
        ))}
      </div>
      <div className="timer-label">{label}</div>
      <div className="timer">
        <TimerIcon size={30} className="timer-icon" aria-hidden="true" />
        {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </div>
      <div className="controls">
        <button
          className="btn btn-primary"
          onClick={isRunning ? pause : start}
          disabled={timeLeft === 0}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
          {isRunning ? ' Pause' : ' Start'}
        </button>
        <button className="btn btn-outline" onClick={reset} title="Reset">
          <RefreshCw size={18} />
        </button>
        <button
          className="btn btn-outline"
          onClick={skip}
          disabled={timeLeft === 0}
          title="Skip"
        >
          <SkipForward size={18} />
        </button>
      </div>
      <div className="count">
        <span>🍅 {pomodoroCount} today</span>
        <span>· session {sessionPomodoros}/{longBreakInterval}</span>
      </div>
    </section>
  )
}
