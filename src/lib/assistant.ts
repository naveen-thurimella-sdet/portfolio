// A small, offline "ask me" engine for recruiters. Every answer is written from
// profile.ts in plain language, so it never invents facts and needs no API key.
import { certifications, education, experience, profile } from '../data/profile'

type Topic = { id: string; question?: string; keywords: string[]; answer: () => string }

const name = profile.firstName
const [current, previous] = experience

/** The 10 questions recruiters ask most. Shown as one-tap buttons in the chat. */
const faqs: Topic[] = [
  {
    id: 'about',
    question: `Who is ${name}?`,
    keywords: ['who', 'about', 'introduce', 'yourself', 'tell me', 'overview', 'background', 'summary'],
    answer: () =>
      `${name} is a ${profile.role} with 5+ years of experience. ${name} makes sure healthcare software works correctly before it reaches users, mainly by building automated tests.`,
  },
  {
    id: 'years',
    question: 'How many years of experience?',
    keywords: ['years', 'how long', 'experience', 'senior', 'seniority'],
    answer: () => `5+ years in software testing (QA), all of it on US healthcare products.`,
  },
  {
    id: 'current',
    question: `Where is ${name} working now?`,
    keywords: ['current', 'now', 'company', 'companies', 'employer', 'job', 'working', 'edvak', 'inovalon', 'previous', 'role'],
    answer: () =>
      `${current.role} at ${current.company} (since ${current.period.split(' – ')[0]}). Before that, ${previous.role} at ${previous.company} (${previous.period}).`,
  },
  {
    id: 'skills',
    question: 'What are the key skills?',
    keywords: ['skill', 'skills', 'stack', 'tools', 'tech', 'technologies', 'good at', 'strengths'],
    answer: () =>
      `Test automation with Playwright and TypeScript, API testing (Postman, Swagger), database checks (SQL), CI/CD pipelines, and AI tools like Claude and GitHub Copilot.`,
  },
  {
    id: 'industry',
    question: `Which industry does ${name} know best?`,
    keywords: ['industry', 'domain', 'healthcare', 'ehr', 'emr', 'claims', 'insurance', 'patient', 'medical', 'hipaa'],
    answer: () =>
      `US healthcare: electronic health records (EHR) used by clinics, patient portals, and insurance claims processing.`,
  },
  {
    id: 'ai',
    question: `Has ${name} worked with AI?`,
    keywords: ['ai', 'artificial', 'llm', 'genai', 'claude', 'copilot', 'mcp', 'playwright mcp', 'receptionist', 'darwin', 'speech'],
    answer: () =>
      `Yes. ${name} tests AI features, such as an AI receptionist that books appointments and an AI that turns a doctor's speech into notes. ${name} also uses AI tools (Claude, GitHub Copilot, Playwright MCP) in daily work.`,
  },
  {
    id: 'why',
    question: `Why should we hire ${name}?`,
    keywords: ['why', 'hire', 'stand out', 'unique', 'value', 'fit', 'best'],
    answer: () =>
      `${name} built the current company's test automation from scratch, knows US healthcare well, and tests the whole product: screens, APIs and data. That means problems are caught before customers see them.`,
  },
  {
    id: 'open',
    question: `Is ${name} open to new roles?`,
    keywords: ['open', 'looking', 'available', 'availability', 'opportunit', 'notice', 'join', 'switch', 'start', 'when'],
    answer: () => {
      const status = profile.openToWork ? `Yes, ${name} is open to new opportunities.` : `${name} isn't actively looking right now, but is happy to talk.`
      const notice = profile.noticePeriod
        ? ` Notice period: ${profile.noticePeriod}.`
        : ` For notice period and start date, please confirm with ${name} at ${profile.email}.`
      return status + notice
    },
  },
  {
    id: 'location',
    question: `Where is ${name} based?`,
    keywords: ['where', 'location', 'based', 'city', 'remote', 'relocat', 'hybrid', 'onsite', 'office', 'hyderabad'],
    answer: () =>
      `${profile.location}.` +
      (profile.relocation ? ` ${profile.relocation}.` : ` For remote, hybrid or relocation, please confirm with ${name} directly.`),
  },
  {
    id: 'contact',
    question: `How can I contact ${name}?`,
    keywords: ['contact', 'touch', 'connect', 'email', 'phone', 'call', 'whatsapp', 'linkedin', 'reach', 'resume', 'cv', 'interview'],
    answer: () =>
      `Email ${profile.email} or call / WhatsApp ${profile.phone}. The resume, LinkedIn and WhatsApp buttons are also on this page.`,
  },
]

/** Extra topics for typed questions. Same plain-language style. */
const more: Topic[] = [
  {
    id: 'playwright',
    keywords: ['playwright', 'automation', 'framework', 'typescript', 'javascript', 'selenium', 'pom'],
    answer: () =>
      `Playwright (with TypeScript) is ${name}'s main testing tool. At ${current.company}, ${name} built the whole test automation setup from scratch.`,
  },
  {
    id: 'api',
    keywords: ['api', 'apis', 'postman', 'swagger', 'openapi', 'rest', 'backend'],
    answer: () => `Yes. ${name} tests APIs (how systems talk to each other) using Postman and Swagger.`,
  },
  {
    id: 'sql',
    keywords: ['sql', 'database', 'snowflake', 'databricks', 'data'],
    answer: () => `Yes. ${name} uses SQL to check data in databases such as Snowflake and Databricks.`,
  },
  {
    id: 'cicd',
    keywords: ['ci', 'cd', 'pipeline', 'devops', 'jenkins', 'github actions', 'azure', 'docker', 'kubernetes', 'k8s', 'aws', 'cloud', 'git'],
    answer: () =>
      `Yes. ${name} runs automated tests in CI/CD pipelines (GitHub Actions, Jenkins, Azure DevOps) and works with Docker, Kubernetes and AWS.`,
  },
  {
    id: 'performance',
    keywords: ['performance', 'load', 'k6', 'stress', 'monitoring', 'datadog', 'pagerduty'],
    answer: () => `${name}'s toolkit includes k6 for load testing, plus Datadog and PagerDuty for monitoring.`,
  },
  {
    id: 'education',
    keywords: ['education', 'degree', 'college', 'study', 'studied', 'qualification', 'certification', 'certified', 'course'],
    answer: () =>
      `${education.degree} from ${education.school} (${education.period}), plus a ${certifications.map((c) => c.name.replace(' | ', ' & ')).join(', ')} certification.`,
  },
  {
    id: 'salary',
    keywords: ['salary', 'ctc', 'compensation', 'pay', 'package', 'expected', 'expectation', 'lpa', 'rate'],
    answer: () => `Please discuss salary directly with ${name} at ${profile.email}.`,
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'product', 'products', 'portal', 'ecarehub'],
    answer: () => `An EHR used by US clinics, a patient portal (eCareHub), and an insurance claims platform.`,
  },
]

const topics = [...faqs, ...more]

export const suggestions = faqs.map((f) => f.question!)

// Broad words that appear in many questions count for little, so a specific topic wins.
const GENERIC = new Set(['experience', 'work', 'know', 'skill', 'skills', 'tools', 'tech', 'about', 'tell me', 'data', 'now', 'when', 'best', 'open'])

export function ask(question: string): string {
  const exact = faqs.find((f) => f.question === question.trim())
  if (exact) return exact.answer()

  const q = ` ${question.toLowerCase().replace(/[^a-z0-9+ ]/g, ' ')} `
  let best: { topic: Topic; score: number } | null = null
  for (const topic of topics) {
    const score = topic.keywords.reduce((s, k) => (q.includes(` ${k}`) ? s + (GENERIC.has(k) ? 1 : k.length) : s), 0)
    if (score > 0 && (!best || score > best.score)) best = { topic, score }
  }
  if (best) return best.topic.answer()
  return `I can answer questions about ${name}'s experience, skills, availability and contact details. Try one of the questions below.`
}
