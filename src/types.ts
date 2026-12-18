export interface Job {
  company: string
  role: string
  period: string
  highlights: string[]
}

export interface Task {
  id: number
  title: string
  due: string
  owner: string
}
