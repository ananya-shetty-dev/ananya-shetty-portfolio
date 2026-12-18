import type { SkillGroup } from '../types'

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'AngularJS'] },
  { title: 'State Management & Data', items: ['Zustand', 'React Query / TanStack Query', 'API caching'] },
  { title: 'Testing', items: ['Jest', 'React Testing Library', 'Component Testing'] },
  { title: 'Backend & Database', span: 3, items: ['Ruby on Rails', 'Ruby', 'Node.js', 'C#', 'ASP.NET', 'PostgreSQL', 'MySQL', 'DynamoDB', 'REST APIs'] },
  { title: 'Extensions & Add-ins', span: 3, items: ['Microsoft add-ins', 'Google extensions', 'Add-in manifests', 'Extension build files', 'Release management'] },
  { title: 'Cloud, CI/CD & Tools', span: 6, items: ['Heroku', 'CircleCI', 'AWS', 'GCP', 'Docker', 'Jenkins', 'Git', 'VS Code', 'Jira', 'Splunk', 'Postman', 'Figma', 'Claude', 'Augment'] },
]

export const FEATURED_SKILLS: readonly string[] = ['React', 'TypeScript', 'Zustand', 'React Query / TanStack Query', 'Heroku', 'CircleCI']
