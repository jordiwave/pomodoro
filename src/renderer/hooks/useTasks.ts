import { useState, useEffect, useCallback } from 'react'
import { Task } from '../types'

const KEY = 'pomodoro_tasks'

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    return parsed as Task[]
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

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
