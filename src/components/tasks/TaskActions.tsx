import { Button } from '../ui/Button'
import type { TaskUpdate } from '../../lib/taskActions'
import { deleteTasks, reassignTasks, rescheduleTasks } from '../../lib/taskActions'

interface TaskActionsProps {
  disabled: boolean
  onApply: (label: string, update: TaskUpdate) => void
}

export function TaskActions({ disabled, onApply }: TaskActionsProps) {
  return (
    <div className="bar">
      <Button size="sm" disabled={disabled} onClick={() => onApply('Rescheduled', rescheduleTasks)}>Reschedule</Button>
      <Button size="sm" disabled={disabled} onClick={() => onApply('Reassigned', reassignTasks)}>Reassign</Button>
      <Button size="sm" variant="ghost" style={{ margin: 0 }} disabled={disabled} onClick={() => onApply('Deleted', deleteTasks)}>Delete</Button>
    </div>
  )
}
