import type { Task } from '../../types'
import { TaskItem } from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  selected: Set<number>
  onToggle: (id: number) => void
}

export function TaskList({ tasks, selected, onToggle }: TaskListProps) {
  return (
    <ul className="tasks">
      {tasks.length === 0 && <li>All tasks cleared. Reload the page to reset.</li>}
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} selected={selected.has(t.id)} onToggle={onToggle} />
      ))}
    </ul>
  )
}
