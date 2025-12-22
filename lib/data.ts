export interface Experience {
  title: string
  company: string
  period: string
  description: string[]
  technologies?: string[]
  logo?: string
  github?: string
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  link?: string
  github?: string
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
  }
}

export const personalInfo: PersonalInfo = {
  name: 'Dean Stratakos',
  headline: 'Software Engineer • Stanford MS AI',
  valueProposition: 'Building high-performance systems and AI with clean software design and thoughtful UX.',
  email: 'dastratakos@gmail.com',
  social: {
    github: 'https://github.com/dastratakos',
    linkedin: 'https://linkedin.com/in/dean-stratakos',
  },
}

export const aboutText = `
I'm a software engineer at Five Rings, where I design and optimize high-performance trading systems in C++ and Python. I lead our company-wide AI initiative, building internal tools that leverage firm knowledge and accelerate developer productivity.

Previously, I interned at Apple and Citadel, working on everything from Siri personalization features to TCP recovery mechanisms for trading platforms. I hold an M.S. in Computer Science (AI) and B.S. in Computer Science (Systems) from Stanford, where I was a member of the varsity tennis team.

I think in systems, not just features. Every decision has downstream effects, and understanding those connections leads to better architecture and fewer surprises. I value clarity in code, communication, and problem-solving.

When I'm not coding, you'll find me on the tennis court. The game has taught me patience, strategy, and the importance of fundamentals—lessons that translate directly to engineering.
`.trim()

export const experiences: Experience[] = [
  {
    title: 'Software Developer',
    company: 'Five Rings',
    period: 'Aug 2023 - Present',
    logo: '/assets/experience/five-rings_logo.png',
    description: [
      'Led the company-wide AI initiative, building internal tools—such as an in-house Claude Code—to leverage firm knowledge and accelerate developer productivity.',
      'Designed, developed, and optimized high-performance trading system components in C++ and Python, including order-placing robots, asset pricing engines, market-data bridges, and message transport infrastructure.',
      'Partnered closely with traders and quantitative researchers to define technical roadmaps and deliver production-grade systems.',
      'Coordinated with trading operations to plan safe deployments, including release and rollback strategies.',
      'Ran the 2024 summer internship program, managing 24 developer interns and 11 mentors; delivered architecture and C++ lectures, scoped projects, assigned tasks, and conducted code reviews.',
      'Mentored two interns during the 2024 winter internship.',
    ],
    technologies: ['AI Engineering', 'C++', 'Python', 'SQL'],
  },
  {
    title: 'Software Engineering Intern, Siri Information Intelligence',
    company: 'Apple',
    period: 'Jun 2022 - Sep 2022',
    logo: '/assets/experience/apple_logo.png',
    description: [
      'Coordinated delivery of three new Siri personalization features across five cross-functional teams.',
    ],
    technologies: [],
  },
  {
    title: 'Software Engineering Intern, Market Connectivity',
    company: 'Citadel',
    period: 'Jun 2021 - Aug 2021',
    logo: '/assets/experience/citadel_logo.png',
    description: [
      'Redesigned the TCP recovery mechanism between market gateway and connector nodes on Citadel\'s internal trading platform.',
    ],
    technologies: [],
  },
  {
    title: 'Algorithms R&D Intern, Advanced Computation Group',
    company: 'Apple',
    period: 'Oct 2020 - Jan 2021',
    logo: '/assets/experience/apple_logo.png',
    github: 'https://github.com/dastratakos/Homography-Estimation',
    description: [
      'Computed per-pixel parallax values for iPhone video using LiDAR depth data.',
      'Built visualization tools using Matplotlib and OpenCV.',
      'Implemented a homography estimation algorithm to identify outliers.',
    ],
    technologies: ['Python', 'Matplotlib', 'OpenCV'],
  },
  {
    title: 'Software Engineering Intern, Platform Triage',
    company: 'Apple',
    period: 'Jun 2020 - Sep 2020',
    logo: '/assets/experience/apple_logo.png',
    description: [
      'Improved the performance, scalability, and maintainability of a machine learning clustering algorithm that groups duplicate kernel panic reports.',
      'Achieved cluster efficiency ARIs of 84-89% for two new data slices.',
    ],
    technologies: ['Machine Learning', 'Python'],
  },
  {
    title: 'Software Engineering Intern',
    company: 'Quadric',
    period: 'Jun 2019 - Aug 2019',
    logo: '/assets/experience/quadric_logo.png',
    description: [
      'Designed the back end for six CNN layers in a C++ based intermediate language on a specialized edge-computing hardware architecture.',
    ],
    technologies: ['C++', 'Deep Learning'],
  },
]

export const projects: Project[] = [
  {
    title: 'Classy',
    description: 'Built a social app for courses with a React Native frontend and Firestore backend. Published on both the Apple App Store and Google Play Store.',
    technologies: ['TypeScript', 'Python', 'React Native', 'Firestore'],
  },
  {
    title: 'Sarcasm Detection',
    description: 'Fine-tuned ALBERT and XLNet models on the SARC dataset for sarcasm detection.',
    technologies: ['Python', 'ALBERT', 'XLNet', 'NLP'],
  },
  {
    title: 'Pintos',
    description: 'Implemented threading, user programs, system calls, priority scheduling, and a file system for an instructional OS.',
    technologies: ['C', 'Operating Systems'],
  },
  {
    title: 'Face Mask Detection',
    description: 'Built and evaluated ML models for automated face-mask detection.',
    technologies: ['Python', 'Machine Learning'],
    github: 'https://github.com/dastratakos/Face-Mask-Detection',
  },
  {
    title: 'Photo Sharing Web Application',
    description: 'Designed and implemented a full-stack photo sharing web application.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/dastratakos/Photo-Sharing-Web-Application',
  },
]

export const skills: SkillCategory[] = [
  {
    name: 'Languages',
    items: ['Python', 'C++', 'TypeScript', 'Go', 'Swift', 'C', 'SQL', 'HTML', 'CSS', 'LaTeX'],
  },
  {
    name: 'AI/ML',
    items: ['PyTorch', 'TensorFlow', 'NumPy', 'Pandas', 'Matplotlib', 'scikit-learn'],
  },
  {
    name: 'Infrastructure',
    items: ['AWS', 'Azure', 'GCP', 'Docker'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'Expo', 'Svelte'],
  },
  {
    name: 'Databases',
    items: ['MySQL', 'MongoDB'],
  },
  {
    name: 'Tools',
    items: ['Git', 'Xcode', 'Android Studio'],
  },
]

export const personalSection = {
  title: 'Outside of Work',
  content: `
Beyond code, I'm passionate about tennis. The sport demands the same qualities I value in engineering: discipline, strategic thinking, and continuous improvement. 

Whether it's refining my backhand technique or debugging a complex system, I approach both with the same methodical mindset. The court is where I reset, find clarity, and return to work with renewed focus.
  `.trim(),
}

