export const person = {
  name: 'Murli Prajapati',
  first: 'Murli',
  last: 'Prajapati',
  location: 'Delhi, India',
  email: 'murliprajpatiofficial@zohomail.in',
  agency: { name: 'Bielco', url: 'https://www.bielco.in' },
  intro:
    'Co-founder of Bielco. I design and build fast, considered web products — and the bots that quietly run the business behind them.',
}

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/murli-prajapatiofficial/' },
  { label: 'GitHub', url: 'https://github.com/MurliPrajapati-Official' },
  { label: 'Instagram', url: 'https://www.instagram.com/murliprajapati.in/' },
  { label: 'YouTube', url: 'https://www.youtube.com/@Dravynz' },
  { label: 'X', url: 'https://x.com/Murli_Explorer' },
  { label: 'Bielco', url: 'https://www.bielco.in' },
]

export type Project = { name: string; url: string; domain: string; category: string }

export const projects: Project[] = [
  { name: 'Bielco', url: 'https://www.bielco.in', domain: 'bielco.in', category: 'Studio site · Motion' },
  { name: 'Daily Drama', url: 'https://daily-drama-cub.pages.dev/', domain: 'daily-drama-cub.pages.dev', category: 'Hospitality · Café' },
  { name: 'Divine Herbalife', url: 'https://divineherbalife.in/', domain: 'divineherbalife.in', category: 'E-commerce · D2C' },
  { name: 'Uniform Trends', url: 'https://uniformtrends.pages.dev/', domain: 'uniformtrends.pages.dev', category: 'E-commerce · Admin' },
  { name: 'NutriScan', url: 'https://nutri-scan-9ur.pages.dev/', domain: 'nutri-scan-9ur.pages.dev', category: 'AI · Computer vision' },
  { name: 'Portaleap', url: 'https://portaleap.pages.dev/', domain: 'portaleap.pages.dev', category: 'B2B SaaS · Onboarding' },
  { name: 'CleanOS', url: 'https://clean-os.pages.dev/', domain: 'clean-os.pages.dev', category: 'Ops SaaS · Field service' },
  { name: 'Presence', url: 'https://gym-system.edgeone.dev/', domain: 'gym-system.edgeone.dev', category: 'SaaS · Fitness retention' },
  { name: 'Rashtraneeti', url: 'https://rashtraneeti.pages.dev/', domain: 'rashtraneeti.pages.dev', category: 'Web app · Civic ops' },
  { name: 'KODEX', url: 'https://kodexstore.pages.dev/', domain: 'kodexstore.pages.dev', category: 'Digital store · Brutalist' },
  { name: 'Em Connect', url: 'https://em-connects.pages.dev/', domain: 'em-connects.pages.dev', category: 'Talent marketplace' },
  { name: 'Next Hub', url: 'https://next-hub-web.pages.dev/', domain: 'next-hub-web.pages.dev', category: 'Developer directory' },
  { name: 'Optiq', url: 'https://optiq-2jz.pages.dev/', domain: 'optiq-2jz.pages.dev', category: 'Agency showcase' },
  { name: 'Bielco Prototypes', url: 'https://prototype.bielco.in/', domain: 'prototype.bielco.in', category: 'Sandbox · Live demos' },
]

export const capabilities = [
  {
    title: 'Web Development',
    line: 'Full-stack products that load fast and scale quietly.',
    tools: ['React 19', 'TypeScript', 'Next.js', 'Vite', 'Tailwind v4', 'Node', 'Cloudflare'],
  },
  {
    title: 'Interface & Product Design',
    line: 'Design systems, editorial layouts and micro-interactions with intent.',
    tools: ['Figma', 'Design systems', 'Fluid type', 'Motion', 'Neo-brutalist'],
  },
  {
    title: 'Bots & Automation',
    line: 'Agents that handle reports, attendance and inventory — so people don’t.',
    tools: ['Telegram', 'WhatsApp', 'Discord', 'Scheduled reporting', 'Trackers'],
  },
  {
    title: 'SEO & Performance',
    line: 'Built to be found, and to feel instant once it is.',
    tools: ['Technical SEO', 'JSON-LD', 'Prerendering', 'OpenGraph', 'Core Web Vitals'],
  },
  {
    title: 'Creative Media',
    line: 'Visual storytelling, edited for attention and retention.',
    tools: ['Generative AI', 'Promo assets', 'Long-form', 'Short-form'],
  },
]

export const stats = [
  { value: 2, suffix: '+', label: 'Years designing & building' },
  { value: 15, suffix: '+', label: 'Projects delivered' },
  { value: 100, suffix: '%', label: 'Client satisfaction' },
  { value: 4, suffix: '', label: 'Verified credentials', pad: true },
]

export type Entry = { period: string; title: string; org: string; meta: string; notes?: string[] }

export const experience: Entry[] = [
  {
    period: '2026 — Now',
    title: 'Co-Founder',
    org: 'Bielco',
    meta: 'Delhi / Remote',
    notes: [
      'Ship full-lifecycle web products, from wireframe to global CDN.',
      'Build bot agents for reporting, attendance, inventory and health checks.',
      'Lead SEO and structured-data architecture for local visibility.',
    ],
  },
  {
    period: 'Jul — Aug 2026',
    title: 'Video Editor',
    org: 'Hoollow',
    meta: 'Remote',
    notes: [
      'Produced and edited high-retention video for digital distribution.',
      'Certificate of Employment — ID HLW-CERT-2026-dfefea9c.',
    ],
  },
]

export const education: Entry[] = [
  {
    period: '2024 — 2028',
    title: 'Commerce, Grade 11',
    org: 'CM Shri School',
    meta: 'Delhi',
    notes: [
      'MVPP — Top 100 state-wide, merit medal and ₹5,000 scholarship.',
      'Robotics Championship — 1st place for an autonomous collision-avoidance braking system.',
    ],
  },
]

export const credentials = [
  { title: 'Generative AI Content Creation', issuer: 'Adobe × Ladli Foundation', date: 'Nov 2026' },
  { title: 'AI Tools & Claude Workshop', issuer: 'be10x', date: 'Sep 2026' },
  { title: 'Certificate of Employment', issuer: 'Hoollow', date: 'Aug 2026' },
  { title: 'Yuva AI for All', issuer: 'IndiaAI × Nasscom', date: 'Apr 2026' },
]
