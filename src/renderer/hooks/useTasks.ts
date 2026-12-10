import { useState, useEffect, useCallback } from 'react'
import { Task } from '../types'

const KEY = 'pomodoro_tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setTasks(JSON.parse(raw))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks))
    } catch {}
  }, [tasks])

  const addTask = useCallback((text: string) => {
    if (!text.trim()) return
    const task: Task = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      pomodoros: 0,
    }
    setTasks((prev) => [task, ...prev])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }, [])

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const incrementPomodoro = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, pomodoros: t.pomodoros + 1 } : t
      )
    )
  }, [])

  return { tasks, addTask, toggleTask, removeTask, incrementPomodoro }
}
