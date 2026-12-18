import { Card } from '../ui/Card'
import { SectionHeading } from '../ui/SectionHeading'
import { TaskActions } from './TaskActions'
import { TaskList } from './TaskList'
import { INITIAL_TASKS } from '../../data/tasks'
import { useTaskSelection } from '../../hooks/useTaskSelection'

export function TaskDemoCard() {
  const { tasks, selected, allSelected, message, toggle, toggleAll, apply } = useTaskSelection(INITIAL_TASKS)
  return (
    <Card className="c-demo">
      <SectionHeading
        kicker="Try it"
        title="Bulk edit"
        intro="A small version of the Salesloft task dashboard. Select tasks and act on them together."
      />
      <label style={{ display: 'flex', gap: 10, alignItems: 'center', fontWeight: 600, fontSize: 14, padding: '0 12px' }}>
        <input type="checkbox" checked={allSelected} onChange={toggleAll} />
        Select all ({selected.size})
      </label>
      <TaskList tasks={tasks} selected={selected} onToggle={toggle} />
      <TaskActions disabled={selected.size === 0} onApply={apply} />
      <div className="toast" role="status">{message}</div>
    </Card>
  )
}
