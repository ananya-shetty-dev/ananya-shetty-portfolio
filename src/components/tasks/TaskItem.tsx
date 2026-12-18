import type { Task } from '../../types'

interface TaskItemProps {
  task: Task
  selected: boolean
  onToggle: (id: number) => void
}

export function TaskItem({ task, selected, onToggle }: TaskItemProps) {
  return (
    <li className={selected ? 's' : ''}>
      <input type="checkbox" checked={selected} onChange={() => onToggle(task.id)} aria-label={task.title} />
      {task.title}
      <span className="m">{task.due} · {task.owner}</span>
    </li>
  )
}
