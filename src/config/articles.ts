export type ArticleCategory =
  | 'Software Engineering'
  | 'Cybersecurity'
  | 'Business Automation'
  | 'SaaS Technology'
  | 'Digital Transformation'

export interface Article {
  id: string
  title: string
  summary: string
  category: ArticleCategory
  date: string
  image: string
  imageAlt: string
  body: string[]
}

export const articleCategories: ArticleCategory[] = [
  'Software Engineering',
  'Cybersecurity',
  'Business Automation',
  'SaaS Technology',
  'Digital Transformation',
]

export const articles: Article[] = [
  {
    id: 'building-software-that-last',
    title: 'Building Software That Lasts: Engineering for the Long Term',
    summary:
      'Why maintainable architecture, clear requirements and honest engineering matter more than short-term speed — lessons from real product work.',
    category: 'Software Engineering',
    date: '2026-10-12',
    image: '/images/articles/software-engineering.jpg',
    imageAlt: 'Code editor on a monitor showing software source code',
    body: [
      'Software that survives is software that was designed to be changed. At Softlink Solutions we treat maintainability as a first-class requirement, not an afterthought.',
      'This means clear module boundaries, typed interfaces, automated checks and documentation that lives next to the code it describes.',
      'The result is systems our clients can extend for years without a rewrite — which is the real measure of engineering quality.',
    ],
  },
  {
    id: 'security-basics-for-businesses',
    title: 'Security Basics Every Business Should Take Seriously',
    summary:
      'A practical look at the fundamentals of application and network security that protect small and medium businesses from common threats.',
    category: 'Cybersecurity',
    date: '2026-09-28',
    image: '/images/articles/cybersecurity.jpg',
    imageAlt: 'Padlock and cybersecurity concept artwork',
    body: [
      'Most security incidents are preventable. Strong authentication, least-privilege access, input validation and up-to-date dependencies close the majority of common attack paths.',
      'Security is not a one-time project — it is a practice embedded in development, deployment and operations.',
      'Organizations that treat security as a design constraint from day one spend far less remediating problems later.',
    ],
  },
  {
    id: 'automation-readiness-checklist',
    title: 'Is Your Business Ready for Automation?',
    summary:
      'A checklist for identifying which workflows are worth automating first — and which processes need fixing before automation helps.',
    category: 'Business Automation',
    date: '2026-09-05',
    image: '/images/articles/business-automation.jpg',
    imageAlt: 'Circuit board representing automated systems',
    body: [
      'Automation amplifies existing processes — including their problems. Before automating a workflow, make sure it is documented, consistent and actually adds value.',
      'The best automation candidates are repetitive, rule-based and high-volume: reporting, approvals, data entry and notifications.',
      'Start small, measure the time saved, then expand. Quick wins build the confidence and budget for larger initiatives.',
    ],
  },
  {
    id: 'saas-in-mature-markets',
    title: 'What Makes a SaaS Product Succeed Beyond Launch',
    summary:
      'Retention, onboarding and operational discipline matter more than features. Notes on building SaaS products that keep customers.',
    category: 'SaaS Technology',
    date: '2026-08-18',
    image: '/images/articles/saas-technology.jpg',
    imageAlt: 'Analytics dashboard on a screen representing SaaS metrics',
    body: [
      'Launching a SaaS product is the easy part. Retention is built through reliable infrastructure, honest pricing, responsive support and continuous improvement.',
      'Multi-tenancy, billing, access control and observability are table stakes — get them right early.',
      'Products that listen to users and ship steadily outperform products that chase feature checklists.',
    ],
  },
  {
    id: 'digital-transformation-roadmap',
    title: 'A Practical Digital Transformation Roadmap',
    summary:
      'How organizations can sequence their digital journey — from digitizing paper processes to building connected software platforms.',
    category: 'Digital Transformation',
    date: '2026-07-30',
    image: '/images/articles/digital-transformation.jpg',
    imageAlt: 'Team collaborating around laptops during digital transformation',
    body: [
      'Digital transformation fails when it is treated as a technology purchase rather than an operating-model change.',
      'A practical roadmap starts with the highest-friction manual processes, delivers a working solution, then expands based on measured results.',
      'The goal is not the newest technology — it is software that makes the organization measurably better at what it does.',
    ],
  },
]
