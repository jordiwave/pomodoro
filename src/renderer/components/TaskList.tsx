import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  selectedTaskId: string | null
  onSelect: (id: string | null) => void
  onAdd: (text: string) => void
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export default function TaskList({
  tasks,
  selectedTaskId,
  onSelect,
  onAdd,
  onToggle,
  onRemove,
}: TaskListProps) {
  const [input, setInput] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    onAdd(input)
    setInput('')
  }

  const completedCount = tasks.filter((t) => t.completed).length
  const totalPomodoros = tasks.reduce((sum, t) => sum + t.pomodoros, 0)

  return (
    <section className="panel">
      <div className="panel-title">
        <span>📋</span> Tasks
      </div>
      <form className="task-input" onSubmit={handleAdd}>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task…"
        />
        <button className="btn btn-primary" type="submit" disabled={!input.trim()}>
          <Plus size={16} />
        </button>
      </form>
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty">No tasks yet. Add one to start focusing.</div>
        ) : (
          tasks.map((task) => {
            const isSelected = selectedTaskId === task.id
            return (
              <div
                key={task.id}
                className={`task-item ${task.completed ? 'completed' : ''} ${
                  isSelected ? 'selected' : ''
                }`}
                onClick={() => onSelect(task.id)}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                />
                <span className="task-text">{task.text}</span>
                {task.pomodoros > 0 && (
                  <span className="task-pom">{task.pomodoros} 🍅</span>
                )}
                <button
                  className="btn-del"
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemove(task.id)
                  }}
                  title="Delete"
                >
                  ✕
                </button>
              </div>
            )
          })
        )}
      </div>
      <div className="count">
        <span>{completedCount}/{tasks.length} completed</span>
        {totalPomodoros > 0 && <span> · {totalPomodoros} 🍅 total</span>}
      </div>
    </section>
  )
}
