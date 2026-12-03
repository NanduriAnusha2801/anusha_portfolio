import {
  Atom,
  BookOpen,
  BrainCircuit,
  Database,
  FileCode2,
  GitFork,
  Blocks,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon
} from 'lucide-react'

/** The About page's content. Everything here is Anusha's own wording or taken from her résumé; add nothing without a source. */

export const ABOUT_INTRO = {
  label: 'A little about me',
  heading: 'The person behind the code',
  paragraphs: [
    "I'm Anusha, a Full Stack Developer who enjoys turning ideas into practical digital experiences.",
    'I work across frontend and backend technologies, building web and mobile applications with a focus on thoughtful architecture, usability and performance.',
    "What keeps me going is the problem-solving: working out why something isn't quite right, picking up a new technology when a project calls for it, and seeing an idea become a product people actually find useful."
  ],
  /** A small portrait beside the label: the same photograph as the hero */
  portrait: { src: '/portrait.png', alt: 'Anusha Nanduri' },
  snapshot: {
    heading: 'A quick snapshot',
    /** One fact per numbered row */
    rows: ['Full Stack Developer', 'Hyderabad, India', 'React, Next.js & Java', 'Building web and mobile experiences'],
    tags: ['React', 'React Native', 'Next.js', 'TypeScript', 'Node.js', 'Java', 'Spring Boot']
  },
  closing: 'Curious by nature. Always building, learning and improving.'
}

/** The editorial introduction's content (About, and the Experience page's opening); the portrait and closing line are optional */
export type AboutIntroContent = Omit<typeof ABOUT_INTRO, 'closing' | 'portrait'> & {
  closing?: string
  portrait?: (typeof ABOUT_INTRO)['portrait']
}

export type JourneyMilestone = {
  id: string
  /** A free-text date range, e.g. "June – July 2024" or "November 2024 – June 2026" */
  period: string
  role: string
  organization: string
  description: string
}

/** "My Journey": the milestones in chronological order, oldest first */
export const JOURNEY = {
  title: 'My Journey',
  periodLabel: '2021 — 2026',
  milestones: [
    {
      // From the résumé's Education line: "Bachelor of Technology (Information Technology) | Jun 2021 – May 2025 |
      // CGPA: 8.87 | MLR Institute of Technology, Hyderabad"
      id: 'btech',
      period: 'June 2021 – May 2025',
      role: 'B.Tech – Information Technology',
      organization: 'MLR Institute of Technology, Hyderabad',
      description:
        'Pursued a Bachelor of Technology in Information Technology, building the foundation for the work I do today, and graduated in May 2025 with a CGPA of 8.87.'
    },
    {
      id: 'web-intern',
      period: 'June – July 2024',
      role: 'Web Development Intern',
      organization: 'Freelance',
      description:
        'Started my professional development journey by building responsive web interfaces using HTML, CSS and JavaScript. Worked on mobile usability, cross-browser compatibility and frontend improvements, contributing to 3 feature releases.'
    },
    {
      id: 'python-intern',
      period: 'September – October 2024',
      role: 'Python Developer Intern',
      organization: 'Freelance',
      description:
        'Expanded my development experience into Python, focusing on writing and optimizing modules, structured testing and debugging. Helped reduce reported bugs by 20%.'
    },
    {
      id: 'stikbook',
      period: 'November 2024 – June 2026',
      role: 'Full Stack Developer',
      organization: 'Stikbook Inc.',
      description:
        'Took on a broader engineering role, contributing to 3 production applications — Stikbook, SkillOrbit360 and StikExam. Worked across frontend architecture, React Native, backend services, REST APIs and Java microservices. Delivered 15+ production features across Android and iOS and mentored junior developers.'
    }
  ] satisfies JourneyMilestone[]
}

/** One layer of a chapter diagram: a small heading over a row of nodes */
export type DiagramLayer = {
  name: string
  nodes: string[]
  /** Draws this layer's nodes with the coral outline, marking the diagram's key layer */
  highlight?: boolean
}

/** A chapter's visual: a layered diagram, read top to bottom, with a caption naming it an illustration */
export type ChapterDiagram = {
  caption: string
  layers: DiagramLayer[]
}

export type WhatIDoChapter = {
  id: string
  title: string
  description: string
  technologies: string[]
  diagram: ChapterDiagram
}

/** "What I Do": four chapters of the work, told on a horizontal scroll */
export const WHAT_I_DO = {
  label: 'What I do',
  heading: 'From interfaces to intelligent applications.',
  intro:
    'I work across the full development lifecycle, turning ideas into responsive interfaces, reliable backend systems, mobile applications and AI-powered experiences.',
  chapters: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description:
        'Building responsive, accessible and intuitive user interfaces using modern frontend technologies. I focus on reusable components, clean architecture, performance and creating experiences that feel natural to use.',
      technologies: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS', 'HTML5', 'CSS3'],
      diagram: {
        caption: 'Illustration · the frontend systems I build',
        layers: [
          { name: 'Clients', nodes: ['Web App', 'Mobile App'] },
          { name: 'Frontend', nodes: ['React.js', 'Next.js', 'TypeScript'], highlight: true },
          { name: 'UI Architecture', nodes: ['Reusable Components', 'State Management', 'Responsive Design'] },
          { name: 'Integration', nodes: ['REST APIs', 'Redux Toolkit', 'Tailwind CSS'] }
        ]
      }
    },
    {
      id: 'backend',
      title: 'Backend Development',
      description:
        'Developing reliable APIs, authentication systems and scalable backend services. I work with databases, business logic and service architecture to build secure and efficient application backends.',
      technologies: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs', 'Microservices', 'PostgreSQL', 'MongoDB', 'Redis'],
      diagram: {
        caption: 'Illustration · the layers of a backend I build',
        layers: [
          { name: 'Clients', nodes: ['Web app', 'Mobile app'] },
          { name: 'API', nodes: ['REST APIs · Node.js / Express.js · Spring Boot'], highlight: true },
          { name: 'Services', nodes: ['Authentication', 'Business logic', 'Microservices'] },
          { name: 'Data', nodes: ['PostgreSQL', 'MongoDB', 'Redis'] }
        ]
      }
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      description:
        'Creating cross-platform mobile applications with smooth navigation, responsive interfaces and real-time functionality. My focus is on delivering consistent experiences across Android and iOS.',
      technologies: ['React Native', 'JavaScript', 'REST APIs', 'Socket.IO', 'Redux Toolkit'],
      diagram: {
        caption: 'Illustration · the mobile experiences I build',
        layers: [
          { name: 'Platforms', nodes: ['Android', 'iOS'] },
          { name: 'Application', nodes: ['React Native', 'JavaScript'], highlight: true },
          { name: 'App Architecture', nodes: ['Navigation', 'State Management', 'Reusable Components'] },
          { name: 'Integration', nodes: ['REST APIs', 'Socket.IO', 'Real-time Events'] }
        ]
      }
    },
    {
      id: 'ai',
      title: 'AI Integration',
      description:
        'Integrating AI capabilities into applications using LLM APIs, structured prompting and practical AI workflows. I also use AI-assisted development tools to understand codebases, debug issues and accelerate implementation.',
      technologies: ['Gemini API', 'OpenAI API', 'Prompt Engineering', 'Claude Code', 'LLM Integration'],
      diagram: {
        caption: 'Illustration · how I integrate AI into applications',
        layers: [
          { name: 'Input', nodes: ['User Prompts', 'Application Data'] },
          { name: 'AI Processing', nodes: ['Prompt Engineering', 'Context Building'] },
          { name: 'AI Models', nodes: ['Gemini API', 'OpenAI API'], highlight: true },
          { name: 'Output', nodes: ['Structured Responses', 'AI-powered Features'] }
        ]
      }
    }
  ] satisfies WhatIDoChapter[]
}

/** "My Development Philosophy": the principles Anusha works by, in her own words, each with a minimal icon */
export const PHILOSOPHY = {
  label: 'My Development Philosophy',
  heading: 'The principles behind every build.',
  intro: 'How I approach problems, make engineering decisions and build software that lasts.',
  principles: [
    {
      icon: Search,
      title: 'Understand Before Building',
      description:
        'Start with the problem, requirements and people using the product before choosing a solution or writing code.'
    },
    {
      icon: Blocks,
      title: 'Clean and Reusable Code',
      description:
        'Build modular components, separate responsibilities and write code that is easy to understand, maintain and extend.'
    },
    {
      icon: Layers,
      title: 'Think Beyond the Interface',
      description:
        'Consider the complete application, including frontend interfaces, APIs, backend services, business logic and databases.'
    },
    {
      icon: Gauge,
      title: 'Performance Is a Feature',
      description:
        'Optimize rendering, API calls, database queries and application loading to create fast and responsive experiences.'
    },
    {
      icon: TrendingUp,
      title: 'Build for Growth',
      description:
        'Make thoughtful architectural decisions that allow applications to evolve, handle increasing usage and accommodate new requirements.'
    },
    {
      icon: ShieldCheck,
      title: 'Security Is Not Optional',
      description:
        'Treat authentication, authorization, input validation and data protection as essential parts of development.'
    },
    {
      icon: BrainCircuit,
      title: 'Use AI Thoughtfully',
      description:
        'Use AI tools to explore ideas, accelerate development and solve problems while reviewing the output and taking ownership of the final implementation.'
    },
    {
      icon: BookOpen,
      title: 'Never Stop Learning',
      description:
        'Stay curious, experiment with new technologies and approaches, and continuously improve through building and learning.'
    }
  ] satisfies { icon: LucideIcon; title: string; description: string }[]
}

/** "Beyond Coding": how Anusha grows beyond writing code, in her own words */
export const BEYOND_CODING = {
  label: 'Beyond the code',
  heading: 'Beyond Coding.',
  intro: 'Growing as a developer means learning from others, sharing what I know and staying curious.',
  items: [
    {
      icon: Users,
      title: 'Mentoring & Knowledge Sharing',
      description:
        "Helping interns understand concepts, reviewing code and sharing practical development experience. I've mentored 3 intern cohorts and reviewed 50+ pull requests."
    },
    {
      icon: Workflow,
      title: 'Teamwork & Collaboration',
      description:
        'Working closely with developers and teammates, exchanging ideas, discussing solutions and contributing to shared goals.'
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description:
        'Exploring new technologies, experimenting with AI tools and continuously improving my development skills through hands-on projects.'
    }
  ] satisfies { icon: LucideIcon; title: string; description: string }[],
  closing: "There's always something new to learn, something valuable to share and something better to build."
}

/**
 * The six certifications, as Anusha listed them. Issuers appear only where she named one; there are no certificate
 * images or verification links in the project, so none are shown.
 */
export const CERTIFICATIONS = {
  label: 'Certifications',
  heading: 'Certified along the way.',
  intro: 'Six certifications, from Python and algorithms to React, SQL and AI-assisted development.',
  items: [
    { icon: Sparkles, topic: 'AI development', title: 'Claude Code in Action', issuer: 'Claude Academy' },
    { icon: FileCode2, topic: 'Python', title: 'PCAP: Programming Essentials in Python' },
    { icon: Atom, topic: 'Frontend', title: 'React Associate Developer', issuer: 'Infosys Springboard' },
    { icon: GitFork, topic: 'Algorithms', title: 'Data Structures and Algorithms', issuer: 'Smart Interviews' },
    { icon: Database, topic: 'Databases', title: 'SQL and Relational Database 101', issuer: 'IBM' },
    { icon: SquareTerminal, topic: 'Python', title: 'Python Bootcamp', issuer: 'Udemy' }
  ] satisfies { icon: LucideIcon; topic: string; title: string; issuer?: string }[]
}
