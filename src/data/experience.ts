import type { AboutIntroContent } from '@/data/about'

/**
 * Anusha's professional experience, newest first, as previewed on the Home page. Taken from her résumé; add nothing
 * here without a source. The Home page shows only this summary (an introduction, two or three highlights and the
 * main stack per role); the full history belongs on the Experience page.
 */

export type Experience = {
  id: string
  company: string
  role: string
  period: string
  location: string
  /** One or two sentences on the role */
  intro: string
  /** The two or three achievements worth previewing */
  highlights: string[]
  stack: string[]
  /** The main role: given a little more emphasis than the others */
  featured?: boolean
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'stikbook',
    company: 'Stikbook Inc.',
    role: 'Full Stack Developer',
    period: 'November 2024 – June 2026',
    location: 'Hyderabad, India',
    intro:
      'Worked across three production applications – Stikbook, SkillOrbit360 and StikExam – owning frontend architecture and contributing to backend services across the MERN stack and Java microservices.',
    highlights: [
      'Built a TypeScript-based component library with 25+ reusable, tested UI components, reducing UI defects by 35%.',
      'Delivered 15+ production features across Android and iOS.',
      'Designed and integrated 10+ RESTful APIs, improving API integration turnaround by 40%.'
    ],
    stack: ['React', 'React Native', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'Java', 'Spring Boot'],
    featured: true
  },
  {
    id: 'python-intern',
    company: 'Freelance',
    role: 'Python Developer Intern',
    period: 'September 2024 – October 2024',
    location: 'Hyderabad, India',
    intro: 'Developed and optimized Python modules through structured testing cycles and systematic root-cause debugging.',
    highlights: ['Reduced reported bugs by 20% through systematic debugging and module optimization.'],
    stack: ['Python', 'Testing', 'Debugging']
  },
  {
    id: 'web-intern',
    company: 'Freelance',
    role: 'Web Development Intern',
    period: 'June 2024 – July 2024',
    location: 'Hyderabad, India',
    intro:
      'Worked on responsive web development, frontend optimization and accessibility improvements to deliver better cross-browser user experiences.',
    highlights: [
      'Improved mobile usability through responsive HTML5, CSS3 and Flexbox/Grid implementations.',
      'Contributed to three feature releases through collaborative development and code reviews.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design']
  }
]

/**
 * The Experience page's opening, in the About introduction's design. The panel only restates facts from the
 * introduction itself; the roles' details stay in their own entries.
 */
export const EXPERIENCE_INTRO: AboutIntroContent = {
  label: 'My professional experience',
  heading: 'Building products, solving problems, growing as an engineer',
  paragraphs: [
    "I'm a Full Stack Developer with 1.5+ years of professional experience building web and mobile applications. At Stikbook Inc., I contributed to three production applications — Stikbook, SkillOrbit360 and StikExam — working across frontend architecture, backend services and Java microservices.",
    "My experience includes developing reusable components, integrating REST APIs, improving application performance and collaborating with cross-functional teams to deliver production-ready features. I've also mentored interns, reviewed code and used AI-assisted development tools like Claude Code to improve my development workflow."
  ],
  snapshot: {
    heading: 'At a glance',
    rows: ['1.5+ years of professional experience', 'Full Stack Developer at Stikbook Inc.', 'Three production applications', 'Web and mobile applications'],
    tags: ['Stikbook', 'SkillOrbit360', 'StikExam']
  }
}

/* ---------------------------------------------------------------------------------------------------------------
 * The Experience page's roles, as bento grids. Every figure, label and step here comes from Anusha's résumé or her
 * brief; the before/after bars are drawn from the stated percentages alone (no absolute numbers are implied).
 * ------------------------------------------------------------------------------------------------------------- */

/** How wide a card is in the six-column desktop grid (two columns on tablets, one on phones) */
export type BentoSize = 'sm' | 'md' | 'lg' | 'full'

export type BentoVisual =
  | { type: 'apps'; apps: { name: string; category: string; image: string; width: number; height: number; alt: string }[] }
  | { type: 'compare'; value: string; measure: string; before: number; after: number }
  | { type: 'api'; value: string; client: string; api: string; endpoints: string[] }
  | { type: 'flow'; value?: string; steps: string[]; loop?: boolean }
  | { type: 'stats'; stats: { value: string; label: string }[] }
  | { type: 'tech'; groups: { name: string; items: string[] }[] }
  | { type: 'devices'; browsers: string[]; focus: string[] }
  | { type: 'releases'; count: number }

export type BentoCard = {
  id: string
  size: BentoSize
  title: string
  description: string
  visual: BentoVisual
}

export type RoleBento = {
  /** Matches an entry in EXPERIENCES, which supplies the title, company, place and dates */
  id: string
  overview: string
  /** Shown with the role's header when the role has no technology card of its own */
  technologies?: string[]
  cards: BentoCard[]
}

export const ROLE_BENTOS: RoleBento[] = [
  {
    id: 'stikbook',
    overview:
      'Worked across frontend architecture and backend services, contributing to three production applications: Stikbook, SkillOrbit360 and StikExam.',
    cards: [
      {
        id: 'apps',
        size: 'lg',
        title: 'Three production applications',
        description: 'Delivered as part of a cross-functional team.',
        visual: {
          type: 'apps',
          apps: [
            {
              name: 'Stikbook',
              category: 'Social Media Platform',
              image: '/projects/stikbook.png',
              width: 1122,
              height: 1402,
              alt: 'Stikbook mobile app: the Posts feed'
            },
            {
              name: 'SkillOrbit360',
              category: 'Recruitment Platform',
              image: '/projects/skillorbit360.png',
              width: 1917,
              height: 910,
              alt: 'SkillOrbit360 home page with its job search'
            },
            {
              name: 'StikExam',
              category: 'Online Examination Platform',
              image: '/projects/stikexam.png',
              width: 1672,
              height: 941,
              alt: 'StikExam Test Center listing available tests'
            }
          ]
        }
      },
      {
        id: 'defects',
        size: 'sm',
        title: 'Fewer UI defects',
        description: 'A TypeScript component library of 25+ reusable, tested components.',
        visual: { type: 'compare', value: '35%', measure: 'UI defects', before: 100, after: 65 }
      },
      {
        id: 'apis',
        size: 'sm',
        title: 'Faster API integration',
        description: '10+ REST APIs designed and integrated.',
        visual: {
          type: 'api',
          value: '40%',
          client: 'Web & mobile apps',
          api: 'REST APIs',
          endpoints: ['Authentication', 'User management', 'Real-time feed sync']
        }
      },
      {
        id: 'load',
        size: 'sm',
        title: 'Faster screen loads',
        description: 'React Native navigation and rendering optimizations.',
        visual: { type: 'compare', value: '28%', measure: 'Average screen load time', before: 100, after: 72 }
      },
      {
        id: 'handoff',
        size: 'sm',
        title: 'Shorter design handoff',
        description: '20+ Figma wireframes and prototypes.',
        visual: { type: 'flow', value: '50%', steps: ['Figma wireframes', 'Prototypes', 'Development'] }
      },
      {
        id: 'owned',
        size: 'md',
        title: 'What I owned',
        description: 'From design to delivery, with 15+ production features shipped across Android and iOS.',
        visual: {
          type: 'flow',
          steps: [
            'Figma wireframes',
            'Frontend architecture',
            'Reusable UI components',
            'REST API integration',
            'React Native performance',
            'Java microservices',
            'Defect fixes & code review'
          ]
        }
      },
      {
        id: 'team',
        size: 'md',
        title: 'Mentoring & code review',
        description: 'Helped junior developers contribute their first production code.',
        visual: {
          type: 'stats',
          stats: [
            { value: '3', label: 'Intern cohorts mentored' },
            { value: '50+', label: 'Pull requests reviewed' }
          ]
        }
      },
      {
        id: 'stack',
        size: 'full',
        title: 'Technologies',
        description: 'Across the stack, grouped by where I used them.',
        visual: {
          type: 'tech',
          groups: [
            { name: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript'] },
            { name: 'Mobile', items: ['React Native'] },
            { name: 'Backend', items: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs', 'Socket.IO'] },
            { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
            { name: 'Tooling', items: ['Docker'] }
          ]
        }
      }
    ]
  },
  {
    id: 'python-intern',
    overview:
      'Worked on Python module development and optimization, focusing on structured testing and root-cause debugging.',
    technologies: ['Python', 'Testing', 'Debugging'],
    cards: [
      {
        id: 'bugs',
        size: 'md',
        title: 'Fewer reported bugs',
        description: 'Through module optimization and structured testing.',
        visual: { type: 'compare', value: '20%', measure: 'Reported bugs', before: 100, after: 80 }
      },
      {
        id: 'workflow',
        size: 'md',
        title: 'How I worked',
        description: 'Develop, test, trace each bug to its root cause, then optimize.',
        visual: {
          type: 'flow',
          steps: ['Develop modules', 'Structured testing', 'Root-cause debugging', 'Optimize'],
          loop: true
        }
      }
    ]
  },
  {
    id: 'web-intern',
    overview:
      'Worked on responsive web interfaces and frontend improvements, focusing on mobile usability and cross-browser compatibility.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox', 'CSS Grid'],
    cards: [
      {
        id: 'responsive',
        size: 'lg',
        title: 'Responsive interfaces',
        description: 'Better mobile usability, tested for compatibility across Chrome, Firefox and Safari.',
        visual: {
          type: 'devices',
          browsers: ['Chrome', 'Firefox', 'Safari'],
          focus: ['Accessibility', 'JavaScript optimization']
        }
      },
      {
        id: 'releases',
        size: 'sm',
        title: 'Feature releases',
        description: 'Through collaborative development sprints and code reviews.',
        visual: { type: 'releases', count: 3 }
      }
    ]
  }
]

/** The Experience page's development workflow: six steps from requirements to production */
export const WORKFLOW = {
  label: 'My development process',
  heading: 'From idea to production.',
  intro: 'A structured approach to turning requirements into reliable, production-ready applications.',
  steps: [
    {
      label: 'Requirements',
      title: 'Understand the Problem',
      description:
        'Understand business goals, user needs, functional requirements and project scope before deciding on a solution.'
    },
    {
      label: 'Planning',
      title: 'Define the Approach',
      description:
        'Break requirements into tasks, identify the technology stack, plan the architecture and define milestones.'
    },
    {
      label: 'Design',
      title: 'Shape the Experience',
      description: 'Translate requirements into wireframes, UI layouts, reusable components and application flows.'
    },
    {
      label: 'Development',
      title: 'Bring It to Life',
      description:
        'Build frontend interfaces, backend services, APIs and database integrations using maintainable code.'
    },
    {
      label: 'Testing',
      title: 'Validate Everything',
      description: 'Test functionality, handle edge cases, debug issues and verify performance before release.'
    },
    {
      label: 'Deployment',
      title: 'Deliver and Improve',
      description:
        'Deploy applications, verify production behaviour, monitor issues and continuously improve the product.'
    }
  ]
}
