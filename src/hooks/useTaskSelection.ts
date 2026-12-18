import { useState } from 'react'
import type { Task } from '../types'
import type { TaskUpdate } from '../lib/taskActions'

export function useTaskSelection(initial: Task[]) {
  const [tasks, setTasks] = useState<Task[]>(initial)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [message, setMessage] = useState('')

  const allSelected = tasks.length > 0 && selected.size === tasks.length

  const toggle = (id: number) =>
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      return next
    })

  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(tasks.map((t) => t.id)))

  const apply = (label: string, update: TaskUpdate) => {
    const count = selected.size
    setTasks((prev) => update(prev, selected))
    setSelected(new Set())
    setMessage(`${label} ${count} ${count === 1 ? 'task' : 'tasks'}`)
  }

  return { tasks, selected, allSelected, message, toggle, toggleAll, apply }
}
