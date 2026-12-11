// Single source of truth for everything shown on the portfolio.
// Edit this file to update content — no component changes needed.

export const profile = {
  name: 'Naveen Thurimella',
  firstName: 'Naveen',
  role: 'Senior QA Automation Engineer',
  tagline: 'Playwright · TypeScript · AI-assisted testing',
  location: 'Hyderabad, India',
  email: 'naveen.qa1998@gmail.com',
  phone: '+91 97004 41187',
  linkedin: 'https://www.linkedin.com/in/naveen-thurimella/',
  github: 'https://github.com/naveen-thurimella-sdet',
  whatsapp: '919700441187',
  photo: `${import.meta.env.BASE_URL}naveen.jpg`,
  resume: `${import.meta.env.BASE_URL}Naveen_Thurimella_Resume.pdf`,
  openToWork: true,
  // Shown in the chat when a recruiter asks. Leave '' to ask them to confirm with you directly.
  noticePeriod: '', // e.g. '30 days' or 'Immediate joiner'
  relocation: '', // e.g. 'Open to relocation and remote roles'
  summary:
    'Automation Test Engineer with 5+ years of QA experience in US healthcare software. I build Playwright + TypeScript frameworks from scratch and use them to keep EHR, patient portal and claims workflows reliable from release to release.',
  about: [
    'I spend most of my time on healthcare products, where a broken workflow can stop a patient from booking a visit or a claim from being paid. That shapes how I test: I follow the complete flow, from patient registration and scheduling through documentation, billing and follow-up, rather than checking screens one at a time.',
    'At Edvak I built the Playwright + TypeScript framework from the ground up (Page Object Model, fixtures, reusable utilities, test data handling and parallel runs), and I test AI features such as the AI Receptionist and Darwin AI speech-to-text documentation. Before that, at Inovalon, I covered the full medical claims lifecycle across UI, API and database layers.',
  ],
} as const

export const stats = [
  { value: '5+', label: 'Years in QA' },
  { value: '3', label: 'US healthcare products' },
  { value: '3', label: 'Layers tested: UI · API · SQL' },
  { value: 'AI', label: 'Receptionist & speech-to-text tested' },
] as const

export type SkillGroup = {
  title: string
  icon: 'code' | 'database' | 'cloud' | 'gauge' | 'workflow' | 'sparkles'
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Test Automation',
    icon: 'code',
    items: ['Playwright', 'TypeScript', 'JavaScript', 'Page Object Model', 'Fixtures', 'Parallel execution', 'BrowserStack'],
  },
  {
    title: 'API & Data',
    icon: 'database',
    items: ['Postman', 'Swagger / OpenAPI', 'REST APIs', 'SQL', 'Snowflake', 'Databricks'],
  },
  {
    title: 'CI/CD & DevOps',
    icon: 'cloud',
    items: ['Git', 'GitHub Actions', 'Jenkins', 'Azure DevOps', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    title: 'Performance & Monitoring',
    icon: 'gauge',
    items: ['k6 load testing', 'Datadog', 'PagerDuty'],
  },
  {
    title: 'AI-Assisted QA',
    icon: 'sparkles',
    items: ['Claude', 'GitHub Copilot', 'Playwright MCP', 'AI Receptionist testing', 'Speech-to-text (Darwin AI)', 'AI response validation'],
  },
  {
    title: 'Testing & Process',
    icon: 'workflow',
    items: ['Functional', 'Regression', 'Integration', 'End-to-end', 'Jira', 'VS Code'],
  },
]

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  current?: boolean
  highlights: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    company: 'Edvak EHR',
    role: 'Senior QA Automation Engineer',
    period: 'Jun 2026 – Present',
    location: 'Hyderabad',
    current: true,
    highlights: [
      'Set up the Playwright + TypeScript automation framework from scratch: POM, fixtures, reusable utilities, test data handling and parallel execution.',
      'Designed and automated end-to-end provider workflows covering patient creation, appointment booking, tasks, rooms, intake forms and other practice management features.',
      'Automated CRUD operations for key EHR modules and ran them in parallel to cut execution time and widen coverage.',
      'Tested complete patient and appointment journeys, from registration and scheduling through visits, documentation and follow-up.',
      'Tested AI Receptionist workflows: patient interactions, booking, rescheduling, cancellations and AI-driven responses across scenarios.',
      'Created and ran functional, regression, integration and end-to-end suites in Playwright, finding defects and confirming fixes across releases.',
      'Validated data consistency across patients, appointments, providers, tasks, rooms, intake forms, clinical workflows and billing.',
    ],
    tags: ['Playwright', 'TypeScript', 'POM', 'AI testing', 'EHR'],
  },
  {
    company: 'Inovalon',
    role: 'Associate Software Development Engineer',
    period: 'Sep 2021 – Nov 2025',
    location: 'Hyderabad',
    highlights: [
      'Designed and ran end-to-end tests across provider registration, eligibility, insurance verification, claims submission, processing, adjudication, approvals, denials and reimbursement.',
      'Developed and maintained Playwright + TypeScript automation using POM, fixtures and reusable utilities for critical healthcare workflows.',
      'Tested claims, provider, eligibility and payment APIs in Postman, checking request/response data and business rules.',
      'Validated claims, provider, patient and transaction data with SQL in Snowflake across backend systems.',
      'Integrated automated runs into Azure DevOps CI/CD pipelines and analysed Playwright reports, screenshots and failures.',
      'Worked with development and business teams to find, reproduce and resolve defects.',
    ],
    tags: ['Playwright', 'Postman', 'Snowflake', 'Azure DevOps', 'Claims'],
  },
]

export type Project = { name: string; kind: string; summary: string; points: string[]; tags: string[] }

export const projects: Project[] = [
  {
    name: 'EDVAK EHR',
    kind: 'US healthcare · Provider platform',
    summary:
      'An end-to-end EHR for US practices: patients, appointments, clinical documentation, billing, inventory and telemedicine in one application.',
    points: [
      'Includes Darwin AI, which turns speech into clinical documentation during in-office and telemedicine visits.',
      'I own the Playwright framework and the end-to-end provider workflow suites.',
    ],
    tags: ['EHR', 'Darwin AI', 'Telemedicine', 'Playwright'],
  },
  {
    name: 'Patient Portal (eCareHub)',
    kind: 'US healthcare · Patient-facing',
    summary:
      'A secure portal where patients manage their own care online: appointment requests, health records, clinical documents and messaging with providers.',
    points: ['Covers patient self-service flows that connect back to the provider-side EHR.'],
    tags: ['Patient portal', 'Security', 'Self-service'],
  },
  {
    name: 'Claims Processing & Provider Management',
    kind: 'US healthcare · Insurance & RCM',
    summary:
      'An enterprise platform for the full medical claims lifecycle used by providers, hospitals and insurers.',
    points: [
      'Eligibility and benefits, claims submission, adjudication, payment, denial management and claim status tracking.',
      'Tested across UI, APIs (Postman) and data (Snowflake SQL).',
    ],
    tags: ['Claims', 'Adjudication', 'Revenue cycle', 'API', 'SQL'],
  },
]

export const education = {
  degree: 'Bachelor of Technology',
  school: 'RK College of Engineering',
  period: '2016 – 2020',
}

export const certifications = [{ name: 'JavaScript | Playwright', issuer: 'Udemy & LinkedIn Learning' }]

/** Social links shown as icons in the footer. Entries with an empty URL are hidden. */
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  { id: 'github', label: 'GitHub', href: profile.github },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: profile.whatsapp
      ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.firstName}, I came across your portfolio and would like to connect.`)}`
      : '',
  },
] as const
