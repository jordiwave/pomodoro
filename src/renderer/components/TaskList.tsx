import { useState } from 'react'
import { Check, ListTodo, Plus, Trash2 } from 'lucide-react'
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
      <div className="panel-heading">
        <div className="panel-title">
          <span className="panel-icon">
            <ListTodo size={18} />
          </span>
          <div>
            <h2>Tasks</h2>
            <p>Pick your next focus</p>
          </div>
        </div>
        <span className="panel-count">{completedCount}/{tasks.length}</span>
      </div>
      <form className="task-input" onSubmit={handleAdd}>
        <input
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs your attention?"
          aria-label="New task"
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
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(task.id)
                  }
                }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                  aria-label={`Mark ${task.text} as ${
                    task.completed ? 'incomplete' : 'complete'
                  }`}
                />
                <span className="task-text">{task.text}</span>
                {task.pomodoros > 0 && (
                  <span className="task-pom">{task.pomodoros} sessions</span>
                )}
                <button
                  className="btn-del"
                  onClick={(e) => {
                    e.stopPropagation()
                    onRemove(task.id)
                  }}
                  title="Delete"
                  aria-label={`Delete ${task.text}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            )
          })
        )}
      </div>
      <div className="panel-footer">
        <span>
          <Check size={14} /> {completedCount} completed
        </span>
        {totalPomodoros > 0 && <span>{totalPomodoros} focus sessions</span>}
      </div>
    </section>
  )
}
