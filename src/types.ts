export interface CareerEntry {
  company: string
  role: string
  period: string
  focus: string
}

export interface Task {
  id: number
  title: string
  due: string
  owner: string
}

export interface Project {
  title: string
  company: string
  period: string
  summary: string
  metric?: { value: string; label: string }
  highlights: string[]
  stack: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
  span?: 2 | 3 | 6
}
