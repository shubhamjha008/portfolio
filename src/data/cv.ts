import { site } from '../config';

const airline = site.showClientNames ? 'Volaris' : 'Airline client';
const airlineLong = site.showClientNames
  ? 'Volaris, a leading low-cost airline in Mexico'
  : 'a leading low-cost airline';

/** Headline numbers — all from the CV. `value` animates from 0. */
export const stats = [
  { value: 7, suffix: '+', label: 'Years building production web platforms' },
  { value: 8, suffix: '', label: 'Engineers led as Dev Lead' },
  { value: 3, suffix: '×', label: 'Faster homepage load on a booking site', prefix: '~' },
  { value: 25, suffix: '%', label: 'Fewer production defects', prefix: '~' },
];

export const experience = [
  {
    role: 'Senior Full Stack Developer (Dev Lead)',
    company: 'BCS Technology',
    location: 'India',
    start: 'Oct 2023',
    end: 'Present',
    project: `${airline} — Airline reservation & booking platform (Navitaire New Skies / dotREZ)`,
    intro: `Building the airline reservation and booking platform for ${airlineLong}, on Navitaire New Skies and dotREZ APIs.`,
    points: [
      'Lead a team of 8 developers delivering features for a high-traffic booking platform.',
      'Own the end-to-end passenger journey: homepage, seat selection, My Trips, itinerary and confirmation.',
      'Integrated ancillary services (baggage, insurance, add-ons) through Navitaire APIs.',
      'Designed and built 5+ microservices, improving scalability and cutting latency by ~25%.',
      'Made the homepage load ~3× faster through code-splitting, lazy loading and bundle optimisation.',
      'Raised Lighthouse accessibility to near 100 with WCAG-compliant markup, ARIA and keyboard support.',
      'Used GraphQL to optimise data fetching and aggregation.',
      'Reduced production defects by ~25% through proactive code reviews and close QA collaboration.',
      'Run sprint execution and backlog prioritisation in an Agile/Kanban setup; mentor junior developers.',
      'Introduced AI-assisted development (GitHub Copilot, Claude, ChatGPT) and authored custom AI skills and rules to standardise team coding guidelines.',
    ],
    tags: ['Angular', '.NET Core', 'Microservices', 'GraphQL', 'Navitaire', 'Redis', 'Azure DevOps'],
  },
  {
    role: 'Senior Software Developer',
    company: 'ANALEC InfoTech Pvt. Ltd.',
    location: 'India',
    start: 'Jun 2019',
    end: 'Oct 2023',
    project: 'Resonate Office Tools · Resonate Data Management · Brainbox',
    intro: 'Built enterprise products for financial research and data management.',
    points: [
      'Developed scalable web applications with Angular and .NET MVC across enterprise products.',
      'Migrated legacy WinForms applications to the web, improving scalability and usability.',
      'Built REST APIs and backend services for large-scale financial data processing.',
      'Automated business workflows, reducing manual effort and improving operational efficiency.',
      'Brainbox: built plugins and services for real-time data processing via APIs, supporting enterprise-scale reporting.',
    ],
    tags: ['Angular', '.NET MVC', 'REST APIs', 'MS SQL Server', 'WinForms → Web'],
  },
];

export const work = [
  {
    kicker: site.showClientNames ? 'Volaris · Airline e-commerce' : 'Airline e-commerce',
    title: 'High-traffic airline booking platform',
    text: 'Passenger journey from homepage to confirmation on Navitaire New Skies and dotREZ, with ancillaries, seat selection and trip management.',
    metrics: [
      { k: '~3×', v: 'faster homepage' },
      { k: '~25%', v: 'lower latency' },
      { k: '≈100', v: 'Lighthouse a11y' },
    ],
    tags: ['Angular', '.NET Core', 'Microservices', 'GraphQL', 'Navitaire'],
    tone: 'accent',
  },
  {
    kicker: 'ANALEC · Enterprise fintech',
    title: 'Resonate Office Tools & Data Management',
    text: 'Moved legacy WinForms tools to modern web apps and built the APIs behind large-scale financial data processing and automated workflows.',
    metrics: [
      { k: 'WinForms', v: '→ Web migration' },
      { k: 'REST', v: 'data services' },
    ],
    tags: ['Angular', '.NET MVC', 'REST APIs', 'SQL Server'],
    tone: 'ink',
  },
  {
    kicker: 'ANALEC · Real-time data',
    title: 'Brainbox',
    text: 'Plugins and services that process real-time data through APIs to feed enterprise-scale reporting.',
    metrics: [{ k: 'Real-time', v: 'API pipelines' }],
    tags: ['.NET', 'APIs', 'Reporting'],
    tone: 'paper',
  },
];

export const skills = [
  { id: 'frontend', label: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'NgRx', 'RxJS', 'HTML & CSS'] },
  { id: 'backend', label: 'Backend', items: ['C#', '.NET Core', '.NET MVC', 'Web API', 'REST APIs', 'GraphQL', 'Microservices', 'Redis', 'MS SQL Server'] },
  { id: 'airline', label: 'Airline domain', items: ['Navitaire New Skies', 'dotREZ APIs', 'Booking & reservations', 'Seat selection', 'Ancillaries'] },
  { id: 'perf', label: 'Performance & a11y', items: ['Core Web Vitals', 'Page speed optimisation', 'Lighthouse audits', 'WCAG 2.1', 'ARIA & keyboard support'] },
  { id: 'devops', label: 'DevOps & tools', items: ['Azure DevOps', 'Jenkins', 'CI/CD pipelines', 'Git', 'Swagger', 'Postman', 'JIRA', 'Episerver (Optimizely CMS)'] },
  { id: 'arch', label: 'Architecture', items: ['System design', 'Design patterns', 'Scalable web architecture', 'API design'] },
  { id: 'ai', label: 'AI engineering', items: ['Claude Code', 'Claude API', 'Model Context Protocol (MCP)', 'Agent skills', 'GitHub Copilot', 'ChatGPT', 'Prompt engineering', 'Custom AI skills & rules'] },
  { id: 'lead', label: 'Leadership', items: ['Leading 8+ engineers', 'Mentoring', 'Sprint planning', 'Code reviews', 'Stakeholder communication', 'Agile · Scrum · Kanban'] },
];

export const education = {
  degree: 'B.Tech, Computer Science (Hons.)',
  school: 'Rajasthan Technical University, India',
  years: '2015 — 2019',
  note: 'Aggregate 80.68%',
};

export const awards = [
  // EDIT: add a line on what the award was for, if you'd like it shown.
  { title: 'Technical Excellence Award', detail: 'BCS Technology · 2026 · company recognition for technical excellence.' },
  {
    title: 'Shining Star Award ×4',
    detail: 'ANALEC · for high-impact project contributions, including best performance of FY22 (Jun 2023) and Shining Star of the Month (Mar 2022).',
  },
  // VERIFY: the CV says "Team Excellence Award (2020)"; LinkedIn lists "Team Award, Jul 2021". Keep whichever is correct.
  { title: 'Team Excellence Award', detail: 'ANALEC · 2020 · for successful project delivery.' },
  {
    title: 'Research paper',
    detail: '“Cloud Computing and its Security Issues”, MITRA 2018 conference (Apr 2018).',
  },
];

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Hindi', level: 'Native' },
];

/** Featured certification (badge image lives in src/assets/cca-f-badge.png). */
export const featuredCert = {
  name: 'Claude Certified Architect',
  level: 'Foundations',
  issuer: 'Anthropic',
  issued: 'Sep 2026',
  expires: 'Sep 2027',
  // EDIT if you want to describe the exam scope in your own words.
  text: 'Anthropic’s architect certification for designing and building solutions with Claude.',
};

/** Other certifications. `id` is the credential ID shown on LinkedIn ('' to hide). */
export const certifications = [
  { name: 'Building with the Claude API', issuer: 'Anthropic', date: 'Aug 2026', id: '423aup7c58g3' },
  { name: 'Claude Code in Action', issuer: 'Anthropic', date: 'Aug 2026', id: 'ave3i4hob8kh' },
  { name: 'Introduction to Model Context Protocol', issuer: 'Anthropic', date: 'Aug 2026', id: 'r4hyqa6gyk6c' },
  { name: 'Introduction to Agent Skills', issuer: 'Anthropic', date: 'Aug 2026', id: 'q9y825zp8kiv' },
  { name: 'Cloud Core', issuer: 'IBM', date: 'Dec 2020', id: '438004b8f7c64c18b342cc89188360dd' },
  { name: 'IBM Cloud Essentials', issuer: 'IBM', date: 'Dec 2020', id: 'cf5a7488f7fa4a9e8284bad7b4d1198a' },
];
