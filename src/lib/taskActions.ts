import type { Task } from '../types'

export type TaskUpdate = (tasks: Task[], ids: Set<number>) => Task[]

const patch = (changes: Partial<Task>): TaskUpdate => (tasks, ids) =>
  tasks.map((t) => (ids.has(t.id) ? { ...t, ...changes } : t))

export const rescheduleTasks = patch({ due: 'Next week' })
export const reassignTasks = patch({ owner: 'Jordan' })
export const deleteTasks: TaskUpdate = (tasks, ids) => tasks.filter((t) => !ids.has(t.id))
