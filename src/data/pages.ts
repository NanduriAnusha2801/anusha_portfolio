/**
 * The structure of every page: its heading and its sections, in order. Each page file supplies the component that
 * renders each section.
 */

export type PageSection = {
  /** Anchor id within the page */
  id: string
  title: string
}

export type PageOutline = {
  /** Small label above the page title */
  eyebrow: string
  title: string
  /** SEO description for the page's metadata */
  description: string
  sections: PageSection[]
}

/** Sections below the Home page hero */
export const HOME_SECTIONS: PageSection[] = [
  { id: 'statistics', title: 'Quick Statistics' },
  { id: 'featured-projects', title: 'Featured Projects' },
  { id: 'technical-expertise', title: 'Technical Expertise' },
  { id: 'experience-preview', title: 'Experience' },
  { id: 'get-in-touch', title: 'Get in Touch' }
]

export const ABOUT: PageOutline = {
  eyebrow: 'About',
  title: 'About Me',
  description: 'About Anusha Nanduri, Full Stack / MERN Stack Developer.',
  sections: [
    { id: 'introduction', title: 'Introduction' },
    { id: 'journey', title: 'My Journey' },
    { id: 'what-i-do', title: 'What I Do' },
    { id: 'philosophy', title: 'My Development Philosophy' },
    { id: 'certifications', title: 'Certifications' },
    // Education is told as the first milestone in My Journey rather than as a section of its own
    { id: 'beyond-coding', title: 'Beyond Coding' }
  ]
}

export const EXPERIENCE: PageOutline = {
  eyebrow: 'Experience',
  title: 'Professional Experience',
  description: 'Professional experience of Anusha Nanduri, Full Stack / MERN Stack Developer.',
  sections: [
    { id: 'introduction', title: 'Introduction' },
    { id: 'roles', title: 'Roles' },
    { id: 'workflow', title: 'Development Workflow' }
  ]
}

export const PROJECTS_PAGE: PageOutline = {
  eyebrow: 'Projects',
  title: 'Projects',
  description: 'Projects and case studies by Anusha Nanduri.',
  sections: []
}

/** Every case study page has these sections, in this order */
export const CASE_STUDY_SECTIONS: PageSection[] = [
  { id: 'overview', title: 'Overview' },
  { id: 'problem', title: 'Problem Statement' },
  { id: 'role', title: 'My Role' },
  { id: 'stack', title: 'Tech Stack' },
  { id: 'challenges', title: 'Challenges and Solutions' },
  { id: 'results', title: 'Results and Performance' },
  { id: 'product', title: 'Inside the Product' },
  { id: 'architecture', title: 'System Architecture' },
  { id: 'links', title: 'Project Links' }
]

export const CONTACT: PageOutline = {
  eyebrow: 'Contact',
  title: 'Contact Me',
  description: 'Contact Anusha Nanduri, Full Stack / MERN Stack Developer.',
  // The Home page's Get in Touch section, reused as is: details, globe and the message form
  sections: [{ id: 'get-in-touch', title: 'Get in Touch' }]
}
