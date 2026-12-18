import type { Task } from '../types'

const ROWS: [string, string][] = [
  ['Follow up with Northwind', 'Today'],
  ['Send renewal quote', 'Mon'],
  ['Log call with Acme', 'Tue'],
  ['Intro email to Brightly', 'Tue'],
  ['Prep QBR notes', 'Wed'],
  ['Update Salesforce contact', 'Thu'],
  ['Check in with Fabrikam', 'Fri'],
]

export const INITIAL_TASKS: Task[] = ROWS.map(([title, due], id) => ({ id, title, due, owner: 'Ananya' }))
