// Everything written on the site lives here. Edit this file to update the portfolio.

export const me = {
  name: 'Navyasree Ulava',
  first: 'Navyasree',
  role: 'full-stack & AI engineer',
  email: 'navya12345u@gmail.com',
  github: 'https://github.com/Navyasree-ulava',
  linkedin: 'https://www.linkedin.com/in/navya-sree-ulava/',
  leetcode: 'https://leetcode.com/u/Navya_sree_12345/',
  resume: './resume.pdf',
  bio: [
    "I'm a computer science student at SRM AP and a former SDE intern at Amazon.",
    'I like building the whole thing, from the database schema to the last animation. Lately that means AI products: LLM routing, retrieval, voice agents.',
    'Obsessed with logic, algorithms, and elegant solutions.',
  ],
  stats: [
    ['9.3', 'CGPA'],
    ['120+', 'teams used my Amazon app'],
    ['85%', 'approvals automated'],
    ['40k+', 'applicants, picked as FFE scholar'],
  ],
}

export type Project = {
  id: string; name: string; emoji: string; tagline: string; about: string
  points: string[]; stack: string[]; repo: string; live?: string
}

// Shown in this order.
export const projects: Project[] = [
  {
    id: 'prism', name: 'Prism', emoji: '🔮', tagline: 'A smart router for LLMs',
    about: 'An OpenAI-compatible gateway that reads each request, scores the available models on capability, cost, quality and latency, then routes to the best one and explains why.',
    points: ['90% routing accuracy vs an 82.2% random baseline in its evaluation', '58.7% cost savings in the same evaluation', 'Retries, provider fallback, cost logging and a live dashboard'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    repo: 'https://github.com/Navyasree-ulava/Prism',
  },
  {
    id: 'interviewiq', name: 'InterviewIQ', emoji: '🎙️', tagline: 'A voice-to-voice AI interviewer',
    about: 'Mock interviews you actually talk to. It reads your resume, asks adaptive follow-up questions and grades your answers against a rubric.',
    points: ['Speech in and speech out, in the browser', 'Questions personalised from an uploaded resume', 'Rubric-based feedback and a progress dashboard'],
    stack: ['Next.js', 'FastAPI', 'Supabase', 'Gemini', 'Groq', 'Web Speech API'],
    repo: 'https://github.com/Navyasree-ulava/InterviewIQ',
    live: 'https://frontend-nine-amber-30.vercel.app',
  },
  {
    id: 'retrieva', name: 'Retrieva', emoji: '📚', tagline: 'Ask your documents, get cited answers',
    about: 'A RAG app that answers only from the files you give it, cites every source, and says so when the answer is not there.',
    points: ['Hybrid search combining dense and sparse retrieval', 'Weighted Reciprocal Rank Fusion for ranking', 'Handles PDF, DOCX, Markdown and plain text'],
    stack: ['Python', 'FastAPI', 'Qdrant', 'Embeddings', 'Gemini', 'Grok'],
    repo: 'https://github.com/Navyasree-ulava/Retrieva',
  },
  {
    id: 'focuslens', name: 'FocusLens', emoji: '🔍', tagline: 'See where your browsing time goes',
    about: 'A local-first browser extension for Chrome, Edge and Brave that tracks active time per site and turns it into a calm, private dashboard.',
    points: ['12-month activity calendar, streaks and timeline', 'Data stays on your device in IndexedDB', 'Optional AI suggestions for website categories'],
    stack: ['TypeScript', 'React', 'WXT', 'IndexedDB', 'Tailwind', 'Vitest'],
    repo: 'https://github.com/Navyasree-ulava/FocusLens',
  },
  {
    id: 'collabify', name: 'Collabify', emoji: '🫧', tagline: 'Project management for teams',
    about: 'A full-stack workspace for planning and shipping work together, from creating a project to commenting on the last bug.',
    points: ['Multiple workspaces with admin and member roles', 'Task lifecycle with priorities, due dates and comments', 'Background jobs and notifications with Inngest'],
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Clerk'],
    repo: 'https://github.com/Navyasree-ulava/Collabify',
    live: 'https://collabify-navyasrees-projects-6696cd47.vercel.app/',
  },
  {
    id: 'scribble', name: 'Scribble', emoji: '🎨', tagline: 'Draw together, in real time',
    about: 'A collaborative whiteboard where several people draw on the same canvas at once and see each other’s strokes as they happen.',
    points: ['Low-latency sync over native WebSockets', 'Separate HTTP and WebSocket services', 'Turborepo monorepo with shared packages'],
    stack: ['Next.js', 'TypeScript', 'WebSockets', 'Express', 'Turborepo'],
    repo: 'https://github.com/Navyasree-ulava/Scribble',
    live: 'https://scribble-ebon-eta.vercel.app',
  },
]

export const experience = {
  company: 'Amazon', role: 'Software Development Engineer Intern',
  when: 'May 2025 - July 2025', where: 'Bangalore, India',
  link: 'https://drive.google.com/file/d/1ZtsXPVkyeAx8Hyg6gbUIJ0ZOVitK6-ei/view',
  commits: [
    ['a1f3c9e', 'feat', 'built a full-stack app for Policy and Job Safelisting, adopted by 120+ internal teams'],
    ['7bd204a', 'feat', 'shipped backend services for 100+ daily policy validations in Java, Spring Boot and PostgreSQL, with a React frontend'],
    ['e58c11d', 'perf', 'automated 85% of approval workflows with REST integrations and validation logic'],
    ['3c90f77', 'infra', 'deployed event-driven services on AWS Lambda and S3'],
    ['d42b6a0', 'test', 'raised unit test coverage to 80%'],
  ],
}

export const skills: [string, string[]][] = [
  ['languages', ['C++', 'TypeScript', 'JavaScript', 'Python', 'Java']],
  ['frontend', ['React', 'Next.js']],
  ['backend', ['Node.js', 'Express', 'FastAPI', 'Spring Boot', 'REST APIs']],
  ['data', ['PostgreSQL', 'MySQL', 'MongoDB', 'Prisma']],
  ['tools', ['AWS Lambda', 'AWS S3', 'Docker', 'Git', 'Postman', 'Vercel']],
  ['core', ['DSA', 'OOP', 'Operating Systems', 'Database Systems']],
]

export const wins = [
  { emoji: '🏆', title: 'FFE Scholar', text: 'Selected among 40,000+ applicants nationwide for academic excellence and technical merit.' },
  { emoji: '🌻', title: 'Nexus Spring of Code (NSoC’26) Contributor', text: 'Contributed to open-source repositories by implementing features and resolving issues involving backend services, security validation, developer tooling, and application functionality.' },
  { emoji: '🎓', title: 'B.Tech CSE, SRM AP', text: '2023 - present, with a CGPA of 9.3/10.' },
  { emoji: '⚡', title: 'Intermediate, 97.9%', text: 'Physics, Chemistry and Mathematics at Narayana Junior College.' },
  { emoji: '💯', title: 'SSC, 10/10', text: 'A perfect CGPA at Himalaya School, 2019.' },
]
