// A small, offline "ask me" engine. It matches the question against topics
// and answers only from profile.ts, so it never invents facts and needs no API key.
import { certifications, education, experience, profile, projects, skillGroups } from '../data/profile'

type Topic = { id: string; keywords: string[]; answer: () => string }

const [current, previous] = experience

const topics: Topic[] = [
  {
    id: 'summary',
    keywords: ['who', 'about', 'summary', 'introduce', 'yourself', 'tell me', 'overview', 'background'],
    answer: () => `${profile.summary}`,
  },
  {
    id: 'playwright',
    keywords: ['playwright', 'framework', 'pom', 'page object', 'fixture', 'parallel', 'typescript', 'javascript', 'automation'],
    answer: () =>
      `Playwright + TypeScript is ${profile.firstName}'s core stack. At ${current.company}, ${profile.firstName} set up the framework from scratch with the Page Object Model, fixtures, reusable utilities, test data handling and parallel execution. At ${previous.company}, the work was developing and maintaining Playwright automation for critical claims workflows and running it in Azure DevOps CI/CD.`,
  },
  {
    id: 'ai',
    keywords: ['ai', 'artificial', 'llm', 'receptionist', 'darwin', 'speech', 'machine learning', 'claude', 'copilot', 'mcp', 'playwright mcp', 'genai'],
    answer: () =>
      `${profile.firstName} tests AI features in production healthcare software: the AI Receptionist (patient conversations, booking, rescheduling, cancellations and AI-driven responses across scenarios) and the EHR's Darwin AI speech-to-text clinical documentation for in-office and telemedicine visits. Day to day, ${profile.firstName} also works with AI tools: Claude, GitHub Copilot and Playwright MCP.`,
  },
  {
    id: 'api',
    keywords: ['api', 'postman', 'swagger', 'openapi', 'rest', 'backend', 'service'],
    answer: () =>
      `At ${previous.company}, ${profile.firstName} tested claims, provider, eligibility and payment APIs in Postman, checking request/response data and business rules. Tooling includes Postman and Swagger / OpenAPI.`,
  },
  {
    id: 'sql',
    keywords: ['sql', 'database', 'snowflake', 'databricks', 'data'],
    answer: () =>
      `${profile.firstName} validates backend data with SQL in Snowflake: claims, provider, patient and transaction records across systems. At ${current.company} that extends to checking data consistency between EHR modules. Data tooling also includes Databricks.`,
  },
  {
    id: 'cicd',
    keywords: ['ci', 'cd', 'pipeline', 'azure', 'devops', 'docker', 'aws', 'browserstack', 'cloud', 'jenkins', 'github actions', 'actions', 'kubernetes', 'k8s', 'git'],
    answer: () =>
      `${profile.firstName} has integrated automated runs into Azure DevOps CI/CD pipelines and analysed Playwright reports, screenshots and failures. CI/CD and DevOps tooling also includes GitHub Actions, Jenkins, Git, Docker, Kubernetes, AWS and BrowserStack.`,
  },
  {
    id: 'performance',
    keywords: ['performance', 'load', 'k6', 'stress', 'monitoring', 'observability', 'datadog', 'pagerduty', 'incident', 'alert'],
    answer: () =>
      `For performance and reliability, ${profile.firstName}'s toolkit includes k6 for load testing, Datadog for monitoring and PagerDuty for incident alerting.`,
  },
  {
    id: 'healthcare',
    keywords: ['healthcare', 'domain', 'ehr', 'emr', 'claims', 'insurance', 'patient', 'hipaa', 'medical', 'eligibility'],
    answer: () =>
      `All of ${profile.firstName}'s 5+ years are in US healthcare: an EHR (patients, appointments, clinical documentation, billing, telemedicine), a patient portal (eCareHub), and an enterprise claims platform covering eligibility, submission, adjudication, denials and reimbursement.`,
  },
  {
    id: 'experience',
    keywords: ['experience', 'years', 'work', 'job', 'company', 'companies', 'career', 'edvak', 'inovalon', 'role'],
    answer: () =>
      `5+ years in QA. Currently ${current.role} at ${current.company} (${current.period}). Before that, ${previous.role} at ${previous.company} (${previous.period}).`,
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'product', 'built', 'portal', 'ecarehub'],
    answer: () => `Recent projects: ${projects.map((p) => p.name).join(', ')}. Scroll to the Projects section for details.`,
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'stack', 'tools', 'tech', 'technologies', 'know'],
    answer: () => `Main skills: ${skillGroups.flatMap((g) => g.items.slice(0, 3)).join(', ')}.`,
  },
  {
    id: 'education',
    keywords: ['education', 'degree', 'college', 'study', 'certification', 'certified', 'course', 'udemy'],
    answer: () =>
      `${education.degree}, ${education.school} (${education.period}). Certification: ${certifications.map((c) => `${c.name} (${c.issuer})`).join(', ')}.`,
  },
  {
    id: 'contact',
    keywords: ['contact', 'touch', 'connect', 'whatsapp', 'github', 'email', 'phone', 'reach', 'hire', 'available', 'availability', 'call', 'linkedin', 'interview', 'notice'],
    answer: () =>
      `The quickest way is email: ${profile.email}${profile.phone ? `, or phone / WhatsApp ${profile.phone}` : ''}.${profile.linkedin ? ` You can also connect on LinkedIn: ${profile.linkedin}.` : ''} ${profile.firstName} is based in ${profile.location}.`,
  },
  {
    id: 'location',
    keywords: ['where', 'location', 'based', 'city', 'remote', 'relocate', 'hyderabad'],
    answer: () =>
      `${profile.firstName} is based in ${profile.location}. For questions about remote work or relocation, email ${profile.email}.`,
  },
]

export const suggestions = [
  `What is ${profile.firstName}'s Playwright experience?`,
  'Which AI features have been tested?',
  'Which healthcare domains are covered?',
  'How can I get in touch?',
]

// Broad words that appear in many questions ("Swagger experience?") count for little,
// so a specific tool or topic name wins.
const GENERIC = new Set(['experience', 'work', 'know', 'skill', 'skills', 'tools', 'tech', 'about', 'tell me', 'data'])

export function ask(question: string): string {
  const q = ` ${question.toLowerCase().replace(/[^a-z0-9+ ]/g, ' ')} `
  let best: { topic: Topic; score: number } | null = null
  for (const topic of topics) {
    const score = topic.keywords.reduce((s, k) => (q.includes(` ${k}`) ? s + (GENERIC.has(k) ? 1 : k.length) : s), 0)
    if (score > 0 && (!best || score > best.score)) best = { topic, score }
  }
  if (best) return best.topic.answer()
  return `I can only answer from ${profile.firstName}'s profile. Try asking about Playwright, AI testing, healthcare domain, experience, skills or how to get in touch.`
}
