export interface Product {
  id: number
  name: string
  tagline: string
  image: string
  description: string
  shortDescription: string
  price: number
  priceLabel: string
  features: string[]
  category: string
  badge?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Luminary Core',
    tagline: 'The IDE that thinks ahead',
    image: '/placeholder.png',
    description:
      'Luminary Core is a next-generation integrated development environment built for modern teams. With AI-assisted code completion, real-time collaboration, and deep Git integration, it transforms how developers write and ship software. Whether you\'re working solo or across a distributed team, Core adapts to your workflow and eliminates friction at every step.',
    shortDescription:
      'A smart IDE with AI-assisted completion, real-time collaboration, and deep Git integration.',
    price: 29,
    priceLabel: '/month per user',
    category: 'Development',
    badge: 'Most Popular',
    features: [
      'AI-powered code completion',
      'Real-time collaborative editing',
      'Integrated terminal & debugger',
      'Built-in Git client',
      'Extension marketplace',
    ],
  },
  {
    id: 2,
    name: 'Luminary Deploy',
    tagline: 'Ship with confidence, every time',
    image: '/placeholder.png',
    description:
      'Luminary Deploy is a fully managed CI/CD platform that connects your repositories to production in minutes. Automated pipelines, parallel test runners, and zero-downtime deployments mean your team spends less time babysitting builds and more time writing code. Deploy to any cloud or on-premise environment with a single YAML config.',
    shortDescription:
      'Managed CI/CD pipelines with parallel runners and zero-downtime deployments.',
    price: 49,
    priceLabel: '/month per team',
    category: 'DevOps',
    features: [
      'Automatic pipeline generation',
      'Parallel test execution',
      'Zero-downtime deployments',
      'Multi-cloud support',
      'Audit logs & rollbacks',
    ],
  },
  {
    id: 3,
    name: 'Luminary Monitor',
    tagline: 'Full-stack observability, simplified',
    image: '/placeholder.png',
    description:
      'Luminary Monitor gives your team instant visibility into application performance, errors, and infrastructure health. Distributed tracing, custom dashboards, and intelligent alerting surface the signals that matter — so you can resolve incidents before they impact your users. Integrates seamlessly with your existing stack in under five minutes.',
    shortDescription:
      'Distributed tracing, custom dashboards, and intelligent alerting for your entire stack.',
    price: 39,
    priceLabel: '/month per team',
    category: 'Observability',
    features: [
      'Distributed tracing',
      'Custom metric dashboards',
      'Intelligent anomaly alerts',
      'Log aggregation & search',
      'SLA uptime reporting',
    ],
  },
  {
    id: 4,
    name: 'Luminary Collaborate',
    tagline: 'Where engineering teams align',
    image: '/placeholder.png',
    description:
      'Luminary Collaborate brings your engineering documentation, sprint planning, and team communication into one unified workspace. Stop switching between tools — write runbooks, track feature work, and discuss pull requests all in a single context-aware environment designed for technical teams.',
    shortDescription:
      'Unified workspace for docs, sprint planning, and team communication.',
    price: 19,
    priceLabel: '/month per user',
    category: 'Collaboration',
    features: [
      'Technical wiki & runbooks',
      'Sprint & roadmap planning',
      'PR discussion threads',
      'Team status updates',
      'Searchable knowledge base',
    ],
  },
]

export default products
