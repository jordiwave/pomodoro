import { useState, useEffect, useCallback } from 'react'
import Timer from './components/Timer'
import TaskList from './components/TaskList'
import SoundPanel from './components/SoundPanel'
import Settings from './components/Settings'
import Navbar from './components/Navbar'
import { useTimer } from './hooks/useTimer'
import { useTasks } from './hooks/useTasks'
import { useSound } from './hooks/useSound'
import { useToast } from './hooks/useToast'
import { DEFAULT_SETTINGS, TimerSettings, TimerMode } from './types'
import './styles/index.css'

const SETTINGS_KEY = 'pomodoro_settings'

function loadSettings(): TimerSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (raw) return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {}
  return DEFAULT_SETTINGS
}

export default function App() {
  const [settings, setSettings] = useState<TimerSettings>(loadSettings)
  const [showSettings, setShowSettings] = useState(false)
  const [lang, setLang] = useState<'en' | 'zh'>('en')
  const [notificationPermission, setNotificationPermission] = useState<'default' | 'granted' | 'denied'>('default')
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {}
  }, [settings])

  const {
    tasks,
    addTask,
    toggleTask,
    removeTask,
    incrementPomodoro,
  } = useTasks()
  const { sounds, toggle: toggleSound, beep } = useSound()
  const { toast, showToast } = useToast()

  const onTimerComplete = useCallback(
    (completedMode: TimerMode) => {
      beep()
      showToast('Timer complete!', 3000)
      if (completedMode === 'FOCUS' && selectedTaskId) {
        incrementPomodoro(selectedTaskId)
      }
      ;(window as any).electronAPI?.showNotification(
      'Pomodoro Timer',
      `${
        completedMode === 'FOCUS'
          ? 'Focus session'
          : completedMode === 'SHORT_BREAK'
          ? 'Short break'
          : 'Long break'
      } finished!`
    )
  }, [beep, showToast, selectedTaskId, incrementPomodoro])

  const {
    mode,
    timeLeft,
    isRunning,
    pomodoroCount,
    sessionPomodoros,
    start,
    pause,
    reset,
    skip,
    setMode,
  } = useTimer(settings, 'FOCUS', onTimerComplete)

  const initialPlaying: Record<string, boolean> = {}
  const initialVolumes: Record<string, number> = {}
  sounds.forEach((s) => {
    initialPlaying[s.id] = false
    initialVolumes[s.id] = 0.5
  })

  const [playing, setPlaying] = useState<Record<string, boolean>>(() => initialPlaying)
  const [volumes, setVolumes] = useState<Record<string, number>>(() => initialVolumes)

  const handleToggleSound = useCallback(
    (id: string, playing: boolean, volume: number) => {
      toggleSound(id as any, playing, volume)
      setPlaying((p) => ({ ...p, [id]: playing }))
    },
    [toggleSound]
  )

  const handleVolumeChange = useCallback((id: string, value: number) => {
    setVolumes((v) => ({ ...v, [id]: value }))
    if (playing[id]) {
      toggleSound(id as any, true, value)
    }
  }, [playing, toggleSound])

  const handleRequestPermission = useCallback(async () => {
    const perm = await (window as any).electronAPI?.requestNotificationPermission()
    setNotificationPermission(perm ?? 'default')
  }, [])

  useEffect(() => {
    handleRequestPermission()
  }, [handleRequestPermission])

  const modeDurationMinutes =
    mode === 'FOCUS'
      ? settings.focusMinutes
      : mode === 'SHORT_BREAK'
      ? settings.shortBreakMinutes
      : settings.longBreakMinutes

  const selectedTask = tasks.find((task) => task.id === selectedTaskId)

  return (
    <div className="app">
      <Navbar
        lang={lang}
        toggleLang={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))}
        onSettings={() => setShowSettings(true)}
        onNotify={handleRequestPermission}
        permission={notificationPermission}
      />
      <main className="main">
        <Timer
          mode={mode}
          timeLeft={timeLeft}
          modeDuration={modeDurationMinutes * 60}
          isRunning={isRunning}
          pomodoroCount={pomodoroCount}
          sessionPomodoros={sessionPomodoros}
          longBreakInterval={settings.longBreakInterval}
          start={start}
          pause={pause}
          reset={reset}
          skip={skip}
          setMode={setMode}
          selectedTask={selectedTask?.text}
        />
        <aside className="sidebar">
          <TaskList
            tasks={tasks}
            selectedTaskId={selectedTaskId}
            onSelect={setSelectedTaskId}
            onAdd={addTask}
            onToggle={toggleTask}
            onRemove={removeTask}
          />
          <SoundPanel
            sounds={sounds}
            playing={playing}
            volumes={volumes}
            onToggle={handleToggleSound}
            onVolumeChange={handleVolumeChange}
          />
        </aside>
      </main>
      {showSettings && (
        <Settings
          settings={settings}
          onChange={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
      {toast && <div className="toast show">{toast.msg}</div>}
    </div>
  )
}
