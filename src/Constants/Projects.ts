/* eslint-disable @typescript-eslint/quotes */
/* eslint-disable quotes */
import { ProjectType } from 'Types'

const PROJECTS: ProjectType[] = [
  {
    title: 'HookRelay',
    url: 'https://hookrelay.stephcrown.com',
    shortDescription:
      'Webhook relay for developers: catch webhooks, route them to HTTP servers or straight to localhost, then inspect, diff and replay every event. Encrypted payloads, retries, alerts, audit log, team roles, and a CLI.',
    technologies:
      'Java, Spring Boot, Spring Modulith, PostgreSQL, Flyway, WebSockets, React, TypeScript, Vite, TailwindCSS, TanStack Query, Zustand, Radix UI, Node.js, Resend, Cloudflare Turnstile, Railway, Vercel',
    icon: 'HookRelay',
  },
  {
    title: 'SeaBaas',
    url: 'https://sterling.ng/sterling-sets-milestone/',
    shortDescription:
      "Africa's first indigenous core banking system. I led the frontend team for Customer Management, Forms Configuration, and Product Factory.",
    technologies: 'React, Microfrontends, Tailwind',
    icon: 'Seabaas',
  },
  {
    title: 'ClackRace',
    url: 'https://clackrace.com',
    shortDescription:
      'Real-time multiplayer typing race: type a passage and race animated cars on a track. Matchmaking, friend challenges, streaks, and leaderboards—no account required to play.',
    technologies: 'Next.js, TypeScript, TailwindCSS, Fastify, Socket.IO, PostgreSQL, Redis, Drizzle ORM, GSAP, Motion',
    icon: 'ClackRace',
  },
  {
    title: 'ase',
    url: 'https://ase.stephcrown.com',
    shortDescription: 'Small Unix-style interactive shell in Rust. Builtins, pipelines, history, tab completion, and redirection.',
    technologies: 'Rust, rustyline, shlex, pathsearch, glon, libc, strum, React, TypeScript, Vite, TailwindCSS, Homebrew, cargo-dist',
    icon: 'Ase',
  },
  {
    title: 'Flowmono Automate',
    url: 'https://www.flowmono.com/products/flowmono-automate',
    shortDescription:
      'Workflow automation with drag-and-drop Process Designer. Custom approval flows, task automation, and templates for expenses, leave, compliance.',
    technologies: 'Angular, TypeScript, Material UI',
    icon: 'FlowmonoAutomate',
  },
  {
    title: 'Khaime',
    url: 'https://khaime.com/',
    shortDescription:
      'AI website builder from business type and prompts. Intelligent editor with real-time collaboration, drag-and-drop, and OpenAI/Claude design suggestions.',
    technologies: 'React, TypeScript, TanStack Query, Zustand, OpenAI API',
    icon: 'Khaime',
  },
  {
    title: 'Checkref',
    url: 'https://checkref.co/',
    shortDescription:
      'Reference management for HR: handle reference requests and track responses through hiring. Mobile-first design and secure document workflows.',
    technologies: 'Next.js, TypeScript, TailwindCSS, Chakra UI, Node.js, PostgreSQL, Redis',
    icon: 'Checkref',
  },
  {
    title: 'CodeSesh',
    url: 'https://codesesh.xyz',
    shortDescription:
      'Real-time collaborative code editor with multi-user cursor tracking and conflict resolution. WebSocket-based state sync across concurrent sessions with sub-20ms broadcast latency.',
    technologies: 'Rust, Axum, WebSockets, React, TypeScript, Monaco Editor',
    icon: 'CodeSesh',
  },
  {
    title: 'ActiveHive',
    url: 'https://activehive.co',
    shortDescription:
      'Gym management platform: members, classes, staff, and payments from one dashboard. Includes multi-location, analytics, and a full product suite (landing + web app).',
    technologies: 'Next.js, React, TypeScript, Vite, TailwindCSS, TanStack Query, Zustand',
    icon: 'ActiveHive',
  },
  {
    title: 'OpenNG (In Progress)',
    url: 'https://github.com/steph-crown/ngdata',
    shortDescription: 'Open API and no-code Data Explorer for Nigerian public data—browse, filter, and export datasets.',
    technologies: 'Hono, TanStack Start, TypeScript, Vite, Drizzle ORM, PostgreSQL, Redis, TanStack Router',
    icon: 'OpenNG',
  },

  {
    title: 'Afefe',
    url: 'https://afefe.com',
    shortDescription:
      'AI-powered Learning Management System for Nigeria and Africa: corporate training, course delivery, progress tracking, certifications, and intelligent learning recommendations.',
    technologies: 'Next.js, React, TypeScript, TanStack Query, Radix UI, Tiptap, Zustand, GSAP',
    icon: 'Afefe',
  },

  {
    title: 'FinTrack',
    url: 'https://fintrack.stephcrown.com',
    shortDescription:
      'A local-first CLI financial tracker in Rust. Track income and expenses on your machine with zero cloud—binaries for Mac, Linux, and Windows.',
    technologies: 'Rust, clap, serde, chrono, colored, cargo-dist, Homebrew',
    icon: 'Fintrack',
  },
  {
    title: 'filesearch',
    url: 'https://github.com/steph-crown/filesearch',
    shortDescription: 'CLI tool for Rust practice. Searches files by pattern in a directory with wildcards and recursive search. Built with clap.',
    technologies: 'Rust, clap, globset, cargo-dist, Homebrew',
    icon: 'Filesearch',
  },

  {
    title: 'NextBasket',
    url: 'https://nextbasket.com/',
    shortDescription:
      'AI-powered platform for building and managing online stores with integrated warehouse solutions and full e-commerce operations.',
    technologies: 'Next.js, I18N, Storybook',
    icon: 'Nextbasket',
  },

  // {
  //   title: 'JobOS AI',
  //   url: 'https://jobos.ai',
  //   shortDescription:
  //     'AI resume optimization for ATS-beating resumes. Multiple AI providers for keywords, cover letters, interview coaching, and application tracking.',
  //   technologies:
  //     'React, TypeScript, Node.js, Express, PostgreSQL, Drizzle ORM, OpenAI API, Claude API, Google AI, Stripe, TailwindCSS, Shadcn UI, TanStack Query',
  //   icon: 'Jobos',
  // },
  {
    title: 'Hill Emissaries',
    url: 'https://hillemissaries.com/',
    shortDescription:
      'Faith-based platform for scholarships, event galleries, and outreach. Admin dashboard for programs, media, and feedback with dynamic CMS.',
    technologies: 'React, RTK, Elixir, Phoenix, PostgreSQL',
    icon: 'HillEmissaries',
  },
  // {
  //   title: 'SyncSkills CMS',
  //   url: 'https://syncskills.com.au/',
  //   shortDescription:
  //     'Full-stack education platform for career transition. CMS with mini-course enrollment, progress tracking, referral programs, and Stripe payments.',
  //   technologies: 'Next.js, TypeScript, PayloadCMS',
  //   icon: 'SyncSkills',
  // },

  {
    title: 'Flowmono Phoenix',
    url: 'https://www.flowmono.com/products/phoenix',
    shortDescription: 'No-code form builder for custom forms and workflows. Smart form creation and automation for business processes.',
    technologies: 'Angular, TypeScript, Material UI',
    icon: 'FlowmonoPhoenix',
  },
  {
    title: "Kemi's Portfolio",
    url: 'https://www.kemiadeleke.com/',
    shortDescription: 'Portfolio for Kemi Adeleke, product designer. Clean, modern design showcasing her projects and work.',
    technologies: 'React, TypeScript, Styled Comps',
    icon: 'Kemi',
  },
  {
    title: "Stephen's Portfolio",
    url: 'https://stephcrown.com/',
    shortDescription: 'Personal portfolio for work, skills, and journey. Clean, minimal design focused on content.',
    technologies: 'React, TypeScript, TailwindCSS',
    icon: 'Stephen',
  },
]

export default PROJECTS

// Export structured data for projects
export const PROJECT_STRUCTURED_DATA = PROJECTS.map((project) => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: project.title,
  description: project.shortDescription,
  url: project.url,
  creator: {
    '@type': 'Person',
    name: 'Stephen Emmanuel',
    alternateName: 'Steph Crown',
  },
  keywords: project.technologies,
  genre: 'Software Development',
}))
