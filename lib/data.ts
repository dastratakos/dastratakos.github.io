export interface Experience {
  title: string
  company: string
  period: string
  description: string[]
  technologies?: string[]
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  link?: string
}

export interface SkillCategory {
  name: string
  items: string[]
}

export interface PersonalInfo {
  name: string
  headline: string
  valueProposition: string
  email: string
  social: {
    github?: string
    linkedin?: string
    twitter?: string
  }
}

export const personalInfo: PersonalInfo = {
  name: 'Dean Stratakos',
  headline: 'Software Engineer',
  valueProposition: 'Building systems that scale. Focused on ownership, clarity, and thoughtful engineering.',
  email: 'dean@example.com',
  social: {
    github: 'https://github.com/deanstratakos',
    linkedin: 'https://linkedin.com/in/deanstratakos',
    twitter: 'https://twitter.com/deanstratakos',
  },
}

export const aboutText = `
I'm a software engineer who believes in building systems that last. My approach centers on ownership—taking responsibility for the full lifecycle of what I build, from initial design through deployment and maintenance.

I think in systems, not just features. Every decision has downstream effects, and understanding those connections leads to better architecture and fewer surprises. I value clarity in code, communication, and problem-solving.

When I'm not coding, you'll find me on the tennis court. The game teaches patience, strategy, and the importance of fundamentals—lessons that translate directly to engineering.
`.trim()

export const experiences: Experience[] = [
  {
    title: 'Senior Software Engineer',
    company: 'Tech Company',
    period: '2022 - Present',
    description: [
      'Led development of core platform features serving millions of users',
      'Architected scalable data pipelines reducing processing time by 60%',
      'Mentored team members and established engineering best practices',
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'AWS', 'PostgreSQL'],
  },
  {
    title: 'Software Engineer',
    company: 'Startup Inc',
    period: '2020 - 2022',
    description: [
      'Built customer-facing features from concept to production',
      'Improved application performance by 40% through optimization',
      'Collaborated with design and product teams on user experience',
    ],
    technologies: ['JavaScript', 'React', 'Python', 'Django', 'Docker'],
  },
  {
    title: 'Software Engineer',
    company: 'Agency',
    period: '2018 - 2020',
    description: [
      'Developed web applications for diverse client needs',
      'Worked across the full stack with focus on frontend excellence',
      'Delivered projects on time and within budget constraints',
    ],
    technologies: ['JavaScript', 'Vue.js', 'PHP', 'MySQL'],
  },
]

export const projects: Project[] = [
  {
    title: 'Distributed System Architecture',
    description: 'Designed and implemented a microservices architecture handling high-throughput data processing with fault tolerance and horizontal scaling.',
    technologies: ['Go', 'Kubernetes', 'gRPC', 'Redis', 'PostgreSQL'],
  },
  {
    title: 'Real-time Analytics Platform',
    description: 'Built a dashboard for real-time metrics visualization with sub-second latency using WebSockets and optimized data aggregation.',
    technologies: ['TypeScript', 'React', 'Node.js', 'WebSockets', 'TimescaleDB'],
  },
  {
    title: 'Developer Tooling',
    description: 'Created internal tools that improved developer productivity by automating repetitive tasks and providing better visibility into system health.',
    technologies: ['Python', 'FastAPI', 'React', 'Docker'],
  },
]

export const skills: SkillCategory[] = [
  {
    name: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Go', 'Java'],
  },
  {
    name: 'Infrastructure',
    items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    name: 'AI/ML',
    items: ['PyTorch', 'TensorFlow', 'LangChain', 'OpenAI API'],
  },
  {
    name: 'Tooling',
    items: ['Git', 'PostgreSQL', 'Redis', 'GraphQL', 'REST APIs'],
  },
]

export const personalSection = {
  title: 'Outside of Work',
  content: `
Beyond code, I'm passionate about tennis. The sport demands the same qualities I value in engineering: discipline, strategic thinking, and continuous improvement. 

Whether it's refining my backhand technique or debugging a complex system, I approach both with the same methodical mindset. The court is where I reset, find clarity, and return to work with renewed focus.
  `.trim(),
}

