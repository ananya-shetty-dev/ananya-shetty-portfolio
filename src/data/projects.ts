import type { Project } from '../types'

export const PROJECTS: Project[] = [
  {
    title: 'Task Dashboard', company: 'Salesloft', period: '2025 – 2026',
    summary: 'A task dashboard where reps can change many tasks at once instead of one by one.',
    metric: { value: '100', label: 'tasks per bulk operation' },
    highlights: [
      'Bulk edit, reschedule, reassign and delete in a single action.',
      'Zustand for shared client state, React Query for fetching and caching.',
      'Background workers apply updates in batches of 25.',
      'Wrote the bulk edit tech spec.',
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'React Query / TanStack Query', 'Jest', 'React Testing Library'],
  },
  {
    title: 'Extension & Add-in Delivery', company: 'Groove · Clari · Salesloft', period: '2022 – 2026',
    summary: 'Owned how the Google and Microsoft extension and add-in shipped, from build to production.',
    metric: { value: '65K', label: 'users across extension and add-in' },
    highlights: [
      'Managed the add-in manifest and the extension build files for every release.',
      'Deployed and maintained the apps on Heroku using CircleCI pipelines.',
      'Standardized Splunk logging to watch error rates after each release.',
    ],
    stack: ['CircleCI', 'Heroku', 'Add-in manifests', 'Extension build files', 'Splunk'],
  },
  {
    title: 'Extension Performance', company: 'Clari', period: '2023 – 2025',
    summary: 'Took the browser Extension from painfully slow to responsive.',
    metric: { value: '60s → 10s', label: 'load time' },
    highlights: [
      'Optimized React Hooks to cut wasted work.',
      'Fixed UI lag and memory leaks.',
      'Cleaned up event listeners that were never released.',
    ],
    stack: ['React', 'TypeScript', 'React Hooks', 'Splunk'],
  },
  {
    title: 'Sintara', company: 'Clari', period: '2023 – 2025',
    summary: 'A Ruby server app that replaced direct client-side Salesforce calls.',
    highlights: [
      'Ended frequent disconnections and unhandled exceptions.',
      'Moved session details to the database, and added error handling, caching and autoscaling.',
      'Splunk logging to find orgs with slow Salesforce fetches.',
    ],
    stack: ['Ruby', 'Salesforce', 'Splunk', 'API caching'],
  },
  {
    title: 'Smart Contacts', company: 'Clari', period: '2023 – 2025',
    summary: 'New Extension pages that surface the right contacts while reps work.',
    metric: { value: '40K', label: 'Extension users' },
    highlights: [
      'Contact creation modals.',
      'Cards showing related contacts returned by backend checks.',
      'Turned Figma designs into working interfaces with Product and UX.',
    ],
    stack: ['React', 'TypeScript', 'Zustand', 'React Query / TanStack Query', 'Ruby on Rails', 'Figma'],
  },
  {
    title: 'Email & Calendar Integrations', company: 'Groove Labs', period: '2022 – 2023',
    summary: 'Sync that keeps email and calendars matched with Salesforce.',
    metric: { value: '10K', label: 'users kept in sync' },
    highlights: [
      'Integrated Google Workspace, Outlook and Salesforce.',
      'Fixed recurring-event failures from “this and following” edits by handling changing event IDs.',
      'Reliable background sync jobs with queues, retries and exception handling.',
    ],
    stack: ['React', 'TypeScript', 'Ruby on Rails', 'Google Workspace', 'Outlook', 'Salesforce'],
  },
]
