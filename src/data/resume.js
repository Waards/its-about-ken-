export const profile = {
  name: 'Kenaz Jezer Torres',
  displayName: 'Kenaz Torres',
  email: 'sjosafatvillegas@gmail.com',
  // The PDF text reads 093380438007 (12 digits). Kept as printed until Kenaz confirms it.
  phoneDisplay: '0933 804 38007',
  phoneHref: 'tel:093380438007',
  location: 'Silang, Cavite, Philippines',
  github: 'https://github.com/Waards',
  website: 'https://worksken.vercel.app',
  // BASE_URL carries the deploy base path (`/` in dev, `/its-about-ken-/` on GitHub Pages).
  resume: `${import.meta.env.BASE_URL}Kenaz_Torres_Resume.pdf`,
  resumeDownloadName: 'Kenaz_Torres_Resume.pdf',
  availability: 'Open to freelance & full-time',
  basedShort: 'Silang, Cavite · PH',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const headerLinks = navLinks.slice(0, 5)

export const marqueeItems = [
  'Full-stack development',
  'GHL systems',
  'AI automation',
  'Funnel building',
  'CRM integrations',
  'Technical audits',
  'React + GSAP',
  'Remote worldwide',
]

export const services = [
  {
    id: 'fullstack',
    index: '01',
    tone: 'lime',
    icon: 'code',
    title: 'Full-Stack Builds',
    description:
      'Web apps built end-to-end — responsive front ends, secure back ends, and dashboards people actually use. From first schema to final deploy.',
    tags: ['React', 'Next.js', 'Vue', 'PHP / Laravel', 'MySQL'],
  },
  {
    id: 'funnels',
    index: '02',
    tone: 'card',
    icon: 'funnel',
    title: 'GHL & Funnel Systems',
    description:
      'Prelanders, advertorials, landing pages, and full funnels that stay sharp on every screen and turn clicks into qualified pipeline.',
    tags: ['GoHighLevel', 'GemPages', 'Shopify', 'Landing pages'],
  },
  {
    id: 'automation',
    index: '03',
    tone: 'lavender',
    icon: 'bot',
    title: 'AI & Automation',
    description:
      'Lead nurturing, scheduling, follow-ups, and internal workflows wired across your tools — with AI in the loop wherever it saves real time.',
    tags: ['n8n', 'OpenRouter', 'Groq', 'CRM workflows'],
  },
  {
    id: 'audits',
    index: '04',
    tone: 'butter',
    icon: 'search',
    title: 'Audits & Technical Ops',
    description:
      "When leads are leaking or nobody knows how the stack fits together, I trace it, fix it, verify it, and write it down so it doesn't break again.",
    tags: ['Systems audit', 'Kixie', 'Deliverability', 'Analytics & docs'],
  },
]

export const skillGroups = [
  {
    id: 'frontend',
    index: '01',
    icon: 'code',
    title: 'Frontend',
    blurb: 'Fast, responsive interfaces with motion that serves the content.',
    skills: [
      'React',
      'Vue',
      'Next.js',
      'Nuxt.js',
      'TypeScript',
      'Tailwind CSS',
      'Sass',
      'GSAP Animations',
      'Locomotive Scroll',
    ],
  },
  {
    id: 'backend',
    index: '02',
    icon: 'database',
    title: 'Backend',
    blurb: 'Reliable data, clean APIs, and apps that hold up in production.',
    skills: [
      'PHP',
      'Laravel',
      'PDO',
      'Node.js',
      'MySQL',
      'RESTful API Design',
      'Session-based Auth',
    ],
  },
  {
    id: 'automation',
    index: '03',
    icon: 'bot',
    title: 'AI & Automation',
    blurb: 'Connected systems that capture, nurture, and follow up without babysitting.',
    skills: [
      'GoHighLevel (GHL)',
      'n8n Pipelines',
      'OpenRouter API',
      'Groq API',
      'CRM Pipeline Management',
      'Funnel Development',
      'Website–CRM Integrations',
      'Kixie Telephony',
    ],
  },
  {
    id: 'tools',
    index: '04',
    icon: 'bolt',
    title: 'Tools & Platforms',
    blurb: 'The everyday kit for shipping, researching, designing, and documenting.',
    skills: [
      'Apollo',
      'Apify',
      'Git',
      'Figma',
      'Canva',
      'Notion',
      'Google Workspace',
      'Photoshop',
      'Firebase',
      'Shopify',
      'GemPages',
    ],
  },
  {
    id: 'ops',
    index: '05',
    icon: 'heart',
    title: 'Operations & HR',
    blurb: 'The people side of the stack — organized, documented, and handled.',
    skills: [
      'Recruiting & Interviewing',
      'Applicant Onboarding',
      'Contracts',
      'Team Coordination',
      'Executive Support',
      'EHR',
      'HIPAA Compliance',
    ],
  },
]

export const educationFacts = [
  {
    label: 'Education',
    icon: 'star',
    title: 'BS Information Technology',
    detail: 'Cavite State University',
  },
  {
    label: 'Languages',
    icon: 'heart',
    title: 'English — C1',
    detail: 'Filipino — Native',
  },
  {
    label: 'Work mode',
    icon: 'bolt',
    title: 'Remote, worldwide',
    detail: 'Based in Silang, Cavite, PH',
  },
]
