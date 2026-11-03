/* Extended content gathered from GitHub, Instagram, the current portfolio and bielco.in. */
import {
  siCloudflare,
  siDiscord,
  siFigma,
  siFramer,
  siGithub,
  siGooglesearchconsole,
  siGsap,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShopify,
  siTailwindcss,
  siTelegram,
  siTypescript,
  siVite,
  siWhatsapp,
} from 'simple-icons'

export const SITE_URL = 'https://murliprajapati.pages.dev/'

const unsplash = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`

export const images = {
  delhi: {
    src: (w: number) => unsplash('1597040663342-45b6af3d91a5', w),
    alt: "Humayun's Tomb in Delhi, framed by palm trees",
    caption: "Humayun's Tomb, Delhi",
  },
  blueprint: {
    src: (w: number) => unsplash('1600132806370-bf17e65e942f', w),
    alt: 'Wireframe blueprint sketches of a web interface on blue paper',
    caption: 'Every build starts as a blueprint',
  },
  sketch: {
    src: (w: number) => unsplash('1581291518857-4e27b48ff24e', w),
    alt: 'Hand sketching interface wireframes with a pen',
    caption: 'Concepts, sketched first',
  },
}

export const story = [
  'I’m Murli — a developer and designer from Delhi, and co-founder of Bielco, a web studio in Rohini. For over two years I’ve been designing and shipping websites, online stores, SaaS dashboards and the bots that run quietly behind them.',
  'I’m also a commerce student, and it shapes how I build: every screen has to earn its place in the business. The same instinct won me a school robotics championship for an automatic braking system — think in systems, sweat the details.',
]

export const principles = [
  { icon: 'bolt', title: 'Performance first', line: 'Fast is a feature. Every build is measured against Core Web Vitals.' },
  { icon: 'compass', title: 'Thoughtful design', line: 'Type, spacing and motion that each have a reason to exist.' },
  { icon: 'hand', title: 'Real-world usability', line: 'Made for the people who use it daily — not for the screenshot.' },
] as const

export const facts = [
  ['Based in', 'Delhi, India'],
  ['Studio', 'Bielco, Rohini'],
  ['Studying', 'Commerce, CM Shri School'],
  ['Learning', 'AI systems & Google Ads'],
] as const

export const tools = [
  siReact,
  siNextdotjs,
  siTypescript,
  siVite,
  siTailwindcss,
  siNodedotjs,
  siCloudflare,
  siFigma,
  siFramer,
  siGsap,
  siShopify,
  siTelegram,
  siWhatsapp,
  siDiscord,
  siGooglesearchconsole,
  siGithub,
]

export const process = [
  { title: 'Discover', line: 'A free discovery call and a scoped estimate before anything is built.' },
  { title: 'Design', line: 'Wireframes to high-fidelity Figma, with the motion planned upfront.' },
  { title: 'Build', line: 'Production code on fast edge infrastructure, with SEO baked in.' },
  { title: 'Hand over', line: 'Source code, Figma files, schemas and deploy config — all yours.' },
]

export const lab = [
  { name: 'Café series', note: 'Five art directions — Terra, Lumen, Verde, Noir, Ember', url: 'https://github.com/MurliPrajapati-Official?tab=repositories&q=cafe' },
  { name: 'Clothing Store', note: 'Premium apparel storefront concept', url: 'https://github.com/MurliPrajapati-Official/clothing-store' },
  { name: 'SmileCare', note: 'Dental clinic prototype', url: 'https://github.com/MurliPrajapati-Official/smilecare-site' },
  { name: 'Virtuoso Piano', note: 'Music studio concept', url: 'https://github.com/MurliPrajapati-Official/virtuosopiano' },
  { name: 'Coaching Site', note: 'Coaching institute website', url: 'https://github.com/MurliPrajapati-Official/coaching-site' },
  { name: '3D Web', note: 'Three-dimensional web experiments', url: 'https://github.com/MurliPrajapati-Official/3d-site' },
]

export const faqs = [
  {
    q: 'What does Murli Prajapati do?',
    a: 'Murli is a web developer, UI/UX designer and co-founder of Bielco in Delhi. He designs and builds websites, online stores, SaaS dashboards and custom bot systems for growing businesses.',
  },
  {
    q: 'Can you build a website for my business?',
    a: 'Yes — landing pages, online stores, custom platforms and dashboards, designed and built end to end. Most custom websites take two to five weeks from discovery to launch.',
  },
  {
    q: 'What are custom bot systems?',
    a: 'Telegram, WhatsApp and Discord bots that automate the repetitive parts of a business: daily reports, employee attendance, inventory updates and system health checks.',
  },
  {
    q: 'Do I own the code and design files?',
    a: 'Yes. Every project ends with a full handover — source code, Figma files, database schemas, deployment configuration and brand assets.',
  },
  {
    q: 'Do you work with clients outside Delhi?',
    a: 'Yes. Work happens remotely with clients anywhere, and replies to new enquiries usually arrive within 24 hours.',
  },
]
