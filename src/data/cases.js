export const caseStudies = [
  {
    id: 'ascend',
    number: '01',
    client: 'Ascend Capital LLC',
    category: 'Audit · Automation',
    year: '2026',
    titleLines: ['The lead pipeline,', 'unbroken.'],
    summary:
      "Ascend's website-to-CRM sync had failed, and leads were slipping through the cracks. I audited the whole stack, traced the break between Base44 and GoHighLevel, and restored real-time lead flow.",
    extra:
      'Then I rolled out Kixie telephony with two-way GHL sync, locked down Google Workspace deliverability (SPF/DKIM/DMARC), verified the analytics stack, and handed over a written audit, documentation, and a 90-day roadmap.',
    deliverables: [
      'Base44 → GHL sync restored',
      'Kixie + two-way CRM sync',
      'SPF / DKIM / DMARC',
      'GA4 · GTM · Clarity · Meta Pixel',
      'Written audit + 90-day roadmap',
    ],
    mailSubject: 'Project inquiry: CRM sync & automation',
  },
  {
    id: 'cianan',
    number: '02',
    client: 'Cianan Corp',
    category: 'Full-stack build',
    year: '2026',
    titleLines: ['Two systems.', 'One multi-role app.'],
    summary:
      'I designed and shipped CIANAN end-to-end, solo — a multi-role web app that combines a full HR system with a stock management module. PHP/PDO, MySQL, Vanilla JS, and Chart.js under the hood.',
    extra:
      'HR handles the recruitment pipeline, weighted attendance monitoring, employee records, Excel exports, and printable reports. On the stock side: inventory tracking, transactions, receipts, and role-based dashboards.',
    deliverables: [
      'Recruitment pipeline',
      'Weighted attendance monitoring',
      'Inventory · transactions · receipts',
      'Role-based dashboards',
      'Excel exports + print reports',
    ],
    mailSubject: 'Project inquiry: full-stack web app',
  },
  {
    id: 'hokalash',
    number: '03',
    client: 'Hokalash + client brands',
    category: 'GHL · Funnels · AI',
    year: '2025 — 2026',
    titleLines: ['Funnels that', 'follow up for you.'],
    summary:
      'For e-commerce and beauty brands — including Hokalash — I built prelanders, advertorials, landing pages, and full funnel structures with copy, media, and tracking, all responsive on mobile and desktop.',
    extra:
      'Behind the scenes, GoHighLevel + n8n workflows handle lead nurturing, scheduling, and follow-ups. OpenRouter-powered AI is woven into the build process to move from idea to shipped faster.',
    deliverables: [
      'GoHighLevel funnels',
      'GemPages + Shopify builds',
      'n8n CRM workflows',
      'Lead nurturing & follow-ups',
      'OpenRouter AI automation',
    ],
    mailSubject: 'Project inquiry: GHL funnels & automation',
  },
]

export const principles = [
  {
    index: '01',
    title: 'Systems over silos',
    text: 'I look at the whole flow — page, CRM, phone, tracking, and team handoff — not just the piece in front of me.',
  },
  {
    index: '02',
    title: 'Useful over clever',
    text: 'Clean code matters. A fix that ships, holds up, and makes someone’s day easier matters more.',
  },
  {
    index: '03',
    title: 'Documented by default',
    text: 'Audits, SOPs, and handoffs come with the work, so the fix survives long after I’ve logged off.',
  },
]
