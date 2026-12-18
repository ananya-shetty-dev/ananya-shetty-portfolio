import type { Job } from '../types'

export const JOBS: Job[] = [
  { company: 'Salesloft', role: 'Software Engineer', period: '2025 – 2026', highlights: [
    'Built the task dashboard with bulk edit, reschedule, reassign and delete for up to 100 tasks at once.',
    'Zustand for shared state, React Query for fetching and caching, typed with generics.',
    'Wrote the bulk edit spec and workers that process updates in batches of 25.',
    'Led the Groove Productivity team through the transition to the India engineering team.' ] },
  { company: 'Clari', role: 'Software Engineer', period: '2023 – 2025', highlights: [
    'Cut Extension load time from about 60 seconds to 10 and fixed memory leaks and UI lag.',
    'Built Smart Contacts pages for the Extension (about 40K users) and Outlook add-in (about 25K).',
    'Created Sintara, a Ruby server app that ended frequent Salesforce disconnections.' ] },
  { company: 'Groove Labs', role: 'Software Engineer', period: '2022 – 2023', highlights: [
    'Shipped email and calendar sync across Google Workspace, Outlook and Salesforce.',
    'Fixed recurring-event sync failures, keeping about 10,000 users in sync.' ] },
  { company: 'AMD', role: 'Firmware Engineer II', period: '2020 – 2022', highlights: [
    'Built IOMMU features in C++, including TLB partitioning and interrupt remapping.' ] },
  { company: 'Accenture', role: 'Application Development Analyst', period: '2016 – 2019', highlights: [
    'Built AngularJS and ASP.NET front and back ends for a learning app used by 400,000+ employees.' ] },
]
