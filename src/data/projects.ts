/**
 * The portfolio's projects. Each entry creates a case study route at /projects/<slug> and a card in the Home page's
 * Featured Projects stack. All content is taken from Anusha's résumé; add nothing here without a source.
 *
 * To add or replace a screenshot: put the file in /public/projects and set `image` (its pixel size keeps the frame
 * from shifting while it loads). Each screenshot is shown whole, centred in its frame and never cropped. A project
 * without `image` shows an empty "Screenshot coming soon" frame.
 */

export type ProjectImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type Project = {
  /** URL segment: /projects/<slug> */
  slug: string
  name: string
  /** One-line category shown with the name */
  category: string
  /** One or two sentences on what the project is */
  intro: string
  /**
   * Anusha's contributions, most impressive first. The Home card shows the first FEATURED_CONTRIBUTIONS; the full
   * list is here for the case study.
   */
  contributions: string[]
  stack: string[]
  image?: ProjectImage
}

/** How many contributions a Featured Projects card shows */
export const FEATURED_CONTRIBUTIONS = 3

export const PROJECTS: Project[] = [
  {
    slug: 'skillorbit360',
    name: 'SkillOrbit360',
    category: 'Full Stack Recruitment Platform',
    intro: 'A recruitment platform connecting candidates, recruiters and administrators through role-based workflows.',
    contributions: [
      'Led the frontend architecture decision to use Next.js with SSR for the candidate-facing platform.',
      'Reduced job-listing page load time by 45%.',
      'Designed optimized MongoDB schemas and queries to achieve sub-100ms average API response time for job search.',
      'Implemented JWT authentication and RBAC supporting three distinct user types: candidate, recruiter and admin.',
      'Maintained 90%+ unit test coverage on core API routes using Jest and Supertest.'
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Docker', 'Jest'],
    image: {
      src: '/projects/skillorbit360.png',
      alt: 'SkillOrbit360 home page: a job search for candidates under the headline "Experience Faster Hires"',
      width: 1917,
      height: 910
    }
  },
  {
    slug: 'stikbook',
    name: 'Stikbook',
    category: 'Social Media Platform',
    intro: 'A social media platform supporting content, feeds, messaging and real-time notifications.',
    contributions: [
      'Supported 500+ concurrent sessions without performance degradation.',
      'Helped deliver chat and live notifications with under 200ms latency.',
      'Contributed to PostgreSQL schema design and indexing, reducing average data retrieval time by 38%.',
      'Helped design the real-time communication layer using WebSockets (Socket.IO) and Redis Pub/Sub.',
      'Contributed to a microservices architecture with independently deployable Java services.',
      'Worked on JWT authentication, token refresh flows and input sanitization.'
    ],
    stack: ['React Native', 'Node.js', 'Java', 'PostgreSQL', 'REST APIs', 'Microservices', 'Redis', 'Socket.IO'],
    image: {
      src: '/projects/stikbook.png',
      alt: 'Stikbook mobile app: the Posts feed, a grid of photo posts with like counts',
      width: 1122,
      height: 1402
    }
  },
  {
    slug: 'stikexam',
    name: 'StikExam',
    category: 'Online Examination Platform',
    intro: 'An online examination platform supporting students, instructors and administrators.',
    contributions: [
      'Contributed to architecture supporting 200+ concurrent exam sessions with zero data loss.',
      'Reduced average page interaction latency by 32% through code splitting, lazy loading and Next.js static generation.',
      'Achieved 85%+ test coverage on exam management and result-processing APIs using Jest and Supertest.',
      'Implemented role-based access control and session-validation middleware.',
      'Worked on MongoDB schemas for exams, question banks and results.'
    ],
    stack: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Jest', 'Supertest'],
    image: {
      src: '/projects/stikexam.png',
      alt: 'StikExam Test Center: available tests, each with its type, total marks, time and a Start Test button',
      width: 1672,
      height: 941
    }
  },
  {
    slug: 'vertex',
    name: 'Vertex',
    category: 'AI Resume–JD Match Analyzer',
    intro:
      'An AI-powered application that analyses resumes against job descriptions and generates actionable matching insights.',
    contributions: [
      'Generated ATS-style match scores, keyword gap analysis and rewrite suggestions.',
      'Engineered structured JSON-schema prompts using Gemini/OpenAI APIs.',
      'Designed a switchable AI-provider architecture using environment configuration.',
      'Implemented PDF resume text extraction.',
      'Built an AI-powered resume and job-description matching tool.'
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Gemini API', 'OpenAI API', 'Prompt Engineering', 'Node.js'],
    image: {
      src: '/projects/vertex.jpg',
      alt: 'Vertex: upload a resume and paste a job description, then run a match scan to see the results',
      width: 996,
      height: 783
    }
  }
]

export const getProject = (slug: string) => PROJECTS.find(project => project.slug === slug)

/** A screenshot shown as a file inside a project's folder on the Projects page */
export type ProjectScreenshot = {
  /** The file's name in the folder */
  name: string
  /** A path in /public/assets */
  src: string
  width: number
  height: number
}

/**
 * Each project's folder contents on the Projects page, back of the stack first: the last one sits at the front,
 * nearest the glass. The folder shows up to four.
 */
export const PROJECT_SCREENSHOTS: Record<string, ProjectScreenshot[]> = {
  skillorbit360: [
    { name: 'Job Filters', src: '/assets/skillorbit/filters.png', width: 1917, height: 912 },
    { name: 'Saved Jobs', src: '/assets/skillorbit/my-jobs-saved.png', width: 1821, height: 864 },
    { name: 'Filtered Results', src: '/assets/skillorbit/jobs-after-filters.png', width: 1823, height: 863 },
    { name: 'Job Listings', src: '/assets/skillorbit/job-listing.png', width: 1827, height: 861 }
  ],
  stikbook: [
    { name: 'Chat Interface', src: '/assets/stikbook/chat_individual.png', width: 390, height: 866 },
    { name: 'Create Post', src: '/assets/stikbook/create_post.jpeg', width: 720, height: 1600 },
    { name: 'User Profile', src: '/assets/stikbook/user_profile.jpeg', width: 720, height: 1600 },
    { name: 'Home Feed', src: '/assets/stikbook/feed_screen_post_tab.jpeg', width: 720, height: 1600 }
  ],
  stikexam: [
    { name: 'Test Submissions', src: '/assets/stikexam/test_submissions.jpeg', width: 1600, height: 761 },
    { name: 'Coding Exam', src: '/assets/stikexam/coding_exam_user.jpeg', width: 1600, height: 899 },
    { name: 'Exam Interface', src: '/assets/stikexam/exam_mcq_user.jpeg', width: 1600, height: 899 },
    { name: 'Available Tests', src: '/assets/stikexam/available_tests_user.jpeg', width: 1440, height: 760 }
  ],
  vertex: [
    { name: 'Weak Match', src: '/assets/vertex/vertex_weak_match.jpeg', width: 1271, height: 715 },
    { name: 'Partial Match', src: '/assets/vertex/vertex_partial_match.jpeg', width: 1248, height: 702 },
    { name: 'Dashboard', src: '/assets/vertex/vertex_dashboard.jpeg', width: 1600, height: 760 },
    { name: 'Strong Match Analysis', src: '/assets/vertex/vertex_strong_match.jpeg', width: 1298, height: 730 }
  ]
}
