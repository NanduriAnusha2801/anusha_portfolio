/**
 * The case study content for each project, read by /projects/[slug]. Everything here comes from Anusha's résumé
 * (see src/data/projects.ts), her own project notes, or what the screenshots in /public/assets actually show. No
 * metric, feature, component, connection or link is added without one of those sources. Each figure appears once,
 * in Results; Vertex has no performance figures, so it has no Results section at all. Links are the ones Anusha
 * supplied; StikExam has no public link, so it lists none.
 */

export type IconKey =
  | 'monitor'
  | 'smartphone'
  | 'server'
  | 'database'
  | 'shield'
  | 'key'
  | 'zap'
  | 'search'
  | 'test'
  | 'container'
  | 'radio'
  | 'layers'
  | 'message'
  | 'bell'
  | 'gauge'
  | 'file'
  | 'sparkles'
  | 'split'
  | 'code'
  | 'users'
  | 'clipboard'
  | 'lock'
  | 'eye'
  | 'list'
  | 'braces'
  | 'boxes'

export type CaseShot = {
  src: string
  width: number
  height: number
  /** Short title shown with the screenshot */
  title: string
  /** One line on what the screenshot shows */
  caption: string
}

export type CaseMetric = {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
  /** A compact visual with the number */
  visual?:
    | { type: 'reduction'; before: string; after: string } // a bar shortened by `value` per cent
    | { type: 'ring' } // `value` as a share of 100
    | { type: 'threshold'; unit: string } // "under" a ceiling
    | { type: 'count'; items: string[] } // what the number counts
}

export type ArchNode = {
  name: string
  detail?: string
  icon: IconKey
  /** Part of Anusha's own work */
  mine?: boolean
}

export type CaseStudy = {
  slug: string
  /** What the application does, in a sentence */
  summary: string
  involvement: { role: string; context: string }
  /** Mobile screenshots sit in a phone frame, desktop ones in a browser frame */
  device: 'desktop' | 'mobile'
  /** The Overview's screenshots: one for a web app, a small row of phones for the mobile app */
  preview: CaseShot[]
  problem: { problem: string; solution: string; icon: IconKey }[]
  role: {
    mine: { icon: IconKey; area: string; did: string }[]
    /** Work done with the wider team, kept apart from her own */
    team?: string[]
  }
  stack: { label: string; purpose: string; icon: IconKey; items: string[] }[]
  architecture: {
    intro: string
    /** Top to bottom; `links` label the connection below each layer */
    layers: { label: string; nodes: ArchNode[] }[]
    links: string[]
    /** Concerns that run alongside the layers */
    alongside?: { label: string; items: string[] }
    /** One path through the system, step by step: a request between parts, or a workflow */
    path: { title: string; steps: { label: string; detail: string }[] }
  }
  challenges: { challenge: string; approach: string; solution: string; outcome: string }[]
  /** Measured results; left out when there are none (Vertex) */
  results?: { metrics: CaseMetric[] }
  /** Inside the Product: sign-up and sign-in first, then the application */
  gallery: CaseShot[]
  links: { kind: 'website' | 'store' | 'repository'; label: string; href: string }[]
}

const shot = (src: string, width: number, height: number, title: string, caption: string): CaseShot => ({
  src,
  width,
  height,
  title,
  caption
})

// ---- screenshots ---------------------------------------------------------------------------------------------

const SO = {
  signup: shot('/assets/skillorbit/sign-up-1.png', 1917, 907, 'Sign up as a job seeker', 'Account creation with password rules checked as you type.'),
  otp: shot('/assets/skillorbit/otp-verify.png', 1917, 902, 'Email verification', 'A six-digit code confirms the email before the account is created.'),
  login: shot('/assets/skillorbit/login.png', 1917, 907, 'Candidate sign-in', 'Sign in as a candidate; employers have their own entry point.'),
  resume: shot('/assets/skillorbit/profile-setup-1.png', 1917, 902, 'Profile setup 1 of 6: resume', 'A guided setup that starts by uploading a resume.'),
  info: shot('/assets/skillorbit/profile-setup-2.png', 1917, 903, 'Profile setup 2 of 6: my information', 'Name, phone, location, a headline and a professional summary.'),
  prefs: shot('/assets/skillorbit/profile-setup-3.png', 1917, 911, 'Profile setup 3 of 6: preferences', 'Work eligibility and job preferences: job type, pay and work setting.'),
  work: shot('/assets/skillorbit/profile-setup-4.png', 1917, 911, 'Profile setup 4 of 6: work experience', 'Each role with company, job type, location and dates.'),
  education: shot('/assets/skillorbit/profile-setup-5.png', 1917, 770, 'Profile setup 5 of 6: education', 'Institution, degree, level and dates, with room to add more.'),
  skills: shot('/assets/skillorbit/profile-setup-6.png', 1917, 726, 'Profile setup 6 of 6: languages and skills', 'Languages as chips, skills typed in, and certifications.'),
  listing: shot('/assets/skillorbit/job-listing.png', 1827, 861, 'Jobs for you', 'Keyword and location search beside the selected job: overview, pay, apply and save.'),
  filters: shot('/assets/skillorbit/filters.png', 1917, 912, 'Search filters', 'Date posted, job setting, job type and experience level.'),
  filtered: shot('/assets/skillorbit/jobs-after-filters.png', 1823, 863, 'Filtered results', 'Active filters as removable chips above the matching jobs.'),
  saved: shot('/assets/skillorbit/my-jobs-saved.png', 1821, 864, 'My Jobs', 'Saved and applied jobs, each opening its full details.')
}

const SB = {
  welcome: shot('/assets/stikbook/welcome.jpeg', 720, 1600, 'Welcome', 'Join Stikbook, or log in to an existing account.'),
  method: shot('/assets/stikbook/sign_up_type_choose.jpeg', 720, 1600, 'Sign-up method', 'Continue with email, Google or Facebook.'),
  account: shot('/assets/stikbook/signup_account_choose.jpeg', 720, 1600, 'Account type', 'A personal account, or a business account for local businesses.'),
  otp: shot('/assets/stikbook/sign_up_otp.jpeg', 720, 1600, 'Verification code', 'A six-digit code sent to the email confirms it.'),
  picture: shot('/assets/stikbook/signup_profile_picture.jpeg', 1080, 2400, 'Profile picture', 'One step of a short sign-up, and one that can be skipped for now.'),
  interests: shot('/assets/stikbook/interests.jpeg', 720, 1600, 'Interests', 'Topics picked at sign-up shape the feed and the rewards.'),
  follow: shot('/assets/stikbook/follow_ppl.jpeg', 720, 1600, 'People to follow', 'Optional suggestions to fill the feed from day one.'),
  posts: shot('/assets/stikbook/feed_screen_post_tab.jpeg', 720, 1600, 'Posts feed', 'A grid of photo posts, with Quiks one tab away.'),
  quiks: shot('/assets/stikbook/feed_screen_quik_tab.jpeg', 720, 1600, 'Quiks', 'Full-screen short videos with like, comment and share.'),
  categories: shot('/assets/stikbook/feed_screen_category.jpeg', 720, 1600, 'Categories', 'The feed narrowed by interest: comedy, food, sports, tech and more.'),
  filters: shot('/assets/stikbook/post_image_filters.jpeg', 720, 1600, 'Photo editor', 'Filters, adjustments, crop and text before a post goes out.'),
  create: shot('/assets/stikbook/create_post.jpeg', 720, 1600, 'Create post', 'Caption, location and sharing settings for a new post.'),
  chat: shot('/assets/stikbook/chat_individual.png', 390, 866, 'Live chat', 'One-to-one messages with read receipts and last-seen status.'),
  notifications: shot('/assets/stikbook/notification.jpeg', 1080, 2400, 'Notifications', 'Live updates, including StikCoins earned for activity.'),
  coins: shot('/assets/stikbook/stik_coins.jpeg', 720, 1600, 'StikCoins rewards', 'A coin balance, daily goals and recent rewards.'),
  shop: shot('/assets/stikbook/stikshop.jpeg', 720, 1600, 'Offers', 'Nearby business offers on a map, searchable by name.'),
  profile: shot('/assets/stikbook/user_profile.jpeg', 720, 1600, 'Profile', 'Posts, followers and following, with edit and share.')
}

const SE = {
  login: shot('/assets/stikexam/login.jpeg', 1600, 757, 'Sign in', 'Email and password sign-in; students and admins share one entry point.'),
  tests: shot('/assets/stikexam/available_tests_user.jpeg', 1440, 760, 'Test Center', 'Available tests for a student, each with marks, duration and a start button.'),
  instructions: shot('/assets/stikexam/instructions_page_after_starting_exam.jpeg', 1600, 759, 'Exam instructions', 'Camera, microphone and screen-share permissions before the exam begins.'),
  mcq: shot('/assets/stikexam/exam_mcq_user.jpeg', 1600, 899, 'MCQ exam', 'A question palette, timer and recording indicator around each question.'),
  tabSwitch: shot('/assets/stikexam/tab_switch_detected.jpeg', 1600, 899, 'Tab switch detected', 'Leaving fullscreen or switching tabs is caught and flagged.'),
  coding: shot('/assets/stikexam/coding_after_running.jpeg', 1600, 899, 'Coding round', 'A problem beside the editor; Run checks the sample test cases.'),
  submitted: shot('/assets/stikexam/page_after_submission.jpeg', 1600, 761, 'Submitted', 'Submission details, with the certificate sent by email.'),
  myTests: shot('/assets/stikexam/my_tests_user.jpeg', 1440, 760, 'My Tests', 'Completed tests with the student’s score on each.'),
  profile: shot('/assets/stikexam/profile.jpeg', 1600, 756, 'Student profile', 'Tests taken, average and best scores, and the full test history.'),
  adminMcq: shot('/assets/stikexam/admin_mcq.jpeg', 1600, 757, 'Admin: MCQ exams', 'Create, publish and review exams, with attempts and pass rates.'),
  mcqCreate: shot('/assets/stikexam/mcq_creation.jpeg', 1600, 757, 'Admin: create a quiz', 'Marks, duration, passing score and shuffled questions.'),
  importQs: shot('/assets/stikexam/questions_import_from_other_quizzes.jpeg', 1600, 752, 'Admin: import questions', 'Reuse questions from other quizzes when building a new one.'),
  codingAdmin: shot('/assets/stikexam/coding_admin.jpeg', 1600, 757, 'Admin: coding exams', 'Coding rounds with public and hidden test cases, published or in draft.'),
  codingCreate: shot('/assets/stikexam/coding_creation.jpeg', 1600, 759, 'Admin: create a coding quiz', 'A time limit, then each problem with its description and constraints.'),
  submissions: shot('/assets/stikexam/test_submissions.jpeg', 1600, 761, 'Admin: submissions', 'Scores, pass or fail and time taken, sortable and exportable to Excel.')
}

const VX = {
  dashboard: shot('/assets/vertex/vertex_dashboard.jpeg', 1600, 760, 'Two-step input', 'Upload a resume PDF and paste the job description, then run a match scan.'),
  strong: shot('/assets/vertex/vertex_strong_match.jpeg', 1298, 730, 'Strong match: 85', 'Matched keywords, the few that are missing, and how to close the gap.'),
  partial: shot('/assets/vertex/vertex_partial_match.jpeg', 1248, 702, 'Moderate match: 60', 'Keywords the resume has, keywords it’s missing and three suggested edits.'),
  weak: shot('/assets/vertex/vertex_weak_match.jpeg', 1271, 715, 'Weak match: 15', 'A poor fit, with the skills to add and concrete next steps.')
}

// ---- the case studies ----------------------------------------------------------------------------------------

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'skillorbit360',
    summary:
      'A recruitment platform connecting candidates, recruiters and administrators through job discovery, applications and role-based workflows.',
    involvement: { role: 'Full Stack Developer', context: 'Production application at Stikbook Inc.' },
    device: 'desktop',
    preview: [SO.listing],
    problem: [
      {
        icon: 'users',
        problem: 'Candidates, recruiters and administrators need different access to one platform.',
        solution: 'JWT authentication with role-based access for all three user types.'
      },
      {
        icon: 'zap',
        problem: 'Job listings and search have to feel instant.',
        solution: 'Server-rendered pages in Next.js, over MongoDB schemas and queries shaped for search.'
      },
      {
        icon: 'search',
        problem: 'Candidates need to narrow many openings down to the right few.',
        solution: 'Keyword and location search with filters for date, setting, job type and experience.'
      }
    ],
    role: {
      mine: [
        { icon: 'layers', area: 'Frontend architecture', did: 'Led the decision to build the candidate platform on Next.js with SSR.' },
        { icon: 'shield', area: 'Auth and access', did: 'Implemented JWT authentication and role-based access control.' },
        { icon: 'database', area: 'Search data', did: 'Designed optimized MongoDB schemas, indexes and queries for job search.' },
        { icon: 'server', area: 'APIs and integration', did: 'Developed REST APIs and wired them into the frontend workflows.' },
        { icon: 'test', area: 'Quality', did: 'Maintained unit test coverage on the core API routes with Jest and Supertest.' }
      ],
      team: ['Built at Stikbook Inc. alongside the wider engineering team, as one of three production applications.']
    },
    stack: [
      { label: 'Frontend', purpose: 'Server-rendered, typed candidate pages', icon: 'monitor', items: ['Next.js', 'TypeScript'] },
      { label: 'API', purpose: 'REST endpoints for jobs, accounts and search', icon: 'server', items: ['Node.js', 'Express.js', 'REST APIs'] },
      { label: 'Access', purpose: 'Who can see and do what', icon: 'key', items: ['JWT', 'Role-based access'] },
      { label: 'Data', purpose: 'Job search and application data', icon: 'database', items: ['MongoDB', 'PostgreSQL'] },
      { label: 'Quality and delivery', purpose: 'Tested routes, containerised services', icon: 'container', items: ['Jest', 'Supertest', 'Docker'] }
    ],
    architecture: {
      intro: 'Three roles share one Next.js frontend and one REST API; every request is authenticated and checked against its role before it reaches the data.',
      layers: [
        {
          label: 'Users',
          nodes: [
            { name: 'Candidate', icon: 'users' },
            { name: 'Recruiter', icon: 'users' },
            { name: 'Admin', icon: 'users' }
          ]
        },
        { label: 'Frontend', nodes: [{ name: 'Next.js app', detail: 'Server-side rendered · TypeScript', icon: 'monitor', mine: true }] },
        {
          label: 'API',
          nodes: [
            { name: 'JWT auth', detail: 'Verifies every request', icon: 'key', mine: true },
            { name: 'RBAC', detail: 'Candidate · recruiter · admin', icon: 'shield', mine: true },
            { name: 'REST API', detail: 'Node.js · Express.js', icon: 'server', mine: true }
          ]
        },
        {
          label: 'Data',
          nodes: [
            { name: 'MongoDB', detail: 'Job search: optimized schemas and indexes', icon: 'database', mine: true },
            { name: 'PostgreSQL', icon: 'database' }
          ]
        }
      ],
      links: ['HTTPS', 'REST · JSON with JWT', 'Queries'],
      alongside: { label: 'Alongside', items: ['Docker', 'Jest + Supertest'] },
      path: {
        title: 'An authenticated request',
        steps: [
          { label: 'Sign in', detail: 'Browser → REST API' },
          { label: 'JWT issued', detail: 'REST API → Browser' },
          { label: 'Request with the JWT', detail: 'Browser → REST API' },
          { label: 'Verify the token, check the role', detail: 'REST API → Auth + RBAC' },
          { label: 'Allowed: query', detail: 'Auth + RBAC → MongoDB' },
          { label: 'Matching data', detail: 'MongoDB → REST API' },
          { label: 'Role-scoped response', detail: 'REST API → Browser' }
        ]
      }
    },
    challenges: [
      {
        challenge: 'Job-listing pages loaded slowly',
        approach: 'Render the candidate pages on the server',
        solution: 'Next.js with SSR as the frontend architecture',
        outcome: 'Job listings load noticeably faster'
      },
      {
        challenge: 'Job search had to answer quickly',
        approach: 'Shape the data around the search queries',
        solution: 'Optimized MongoDB schemas, indexes and queries',
        outcome: 'Search answers quickly'
      },
      {
        challenge: 'Three user types on one platform',
        approach: 'Authenticate every request, then check its role',
        solution: 'JWT authentication with RBAC',
        outcome: 'Candidate, recruiter and admin access kept apart'
      }
    ],
    results: {
      metrics: [
        { value: 45, suffix: '%', label: 'Faster job-listing loads', visual: { type: 'reduction', before: 'Before', after: 'After SSR' } },
        { value: 100, prefix: '<', suffix: 'ms', label: 'Average job-search API response', visual: { type: 'threshold', unit: 'ms' } },
        { value: 90, suffix: '%+', label: 'Unit test coverage, core API routes', visual: { type: 'ring' } },
        { value: 3, label: 'User types with role-based access', visual: { type: 'count', items: ['Candidate', 'Recruiter', 'Admin'] } }
      ]
    },
    gallery: [
      SO.signup,
      SO.otp,
      SO.login,
      SO.resume,
      SO.info,
      SO.prefs,
      SO.work,
      SO.education,
      SO.skills,
      SO.listing,
      SO.filters,
      SO.filtered,
      SO.saved
    ],
    links: [{ kind: 'website', label: 'Official website', href: 'https://www.skillorbit360.com/' }]
  },

  {
    slug: 'stikbook',
    summary:
      'A social media app for sharing posts and short videos, with real-time messaging, live notifications and rewards for taking part.',
    involvement: { role: 'Full Stack Developer', context: 'Production application at Stikbook Inc.' },
    device: 'mobile',
    preview: [SB.quiks, SB.posts, SB.chat],
    problem: [
      {
        icon: 'message',
        problem: 'Messages and notifications have to arrive the moment they’re sent.',
        solution: 'WebSockets with Socket.IO, fanned out through Redis Pub/Sub.'
      },
      {
        icon: 'users',
        problem: 'Hundreds of people use the app at the same time.',
        solution: 'Independently deployable Java microservices behind REST APIs.'
      },
      {
        icon: 'database',
        problem: 'Feeds and profiles read a lot of data, constantly.',
        solution: 'PostgreSQL schema design and indexing tuned for those reads.'
      },
      {
        icon: 'lock',
        problem: 'Accounts and user input must stay safe.',
        solution: 'JWT authentication with token refresh, and input sanitization.'
      }
    ],
    role: {
      mine: [
        { icon: 'radio', area: 'Real-time', did: 'Implemented real-time chat and live notifications with Socket.IO and Redis Pub/Sub.' },
        { icon: 'boxes', area: 'Services', did: 'Developed independently deployable Java microservices.' },
        { icon: 'database', area: 'Data', did: 'Optimized the PostgreSQL schema and indexing.' },
        { icon: 'key', area: 'Security', did: 'Implemented JWT authentication, token refresh flows and input sanitization.' },
        { icon: 'layers', area: 'Across the stack', did: 'Contributed to the frontend architecture and backend services.' }
      ],
      team: [
        'Designed the real-time communication layer together with the team.',
        'Contributed to the team’s microservices architecture.'
      ]
    },
    stack: [
      { label: 'Mobile', purpose: 'The app people use', icon: 'smartphone', items: ['React Native'] },
      { label: 'Services', purpose: 'Business logic, deployed independently', icon: 'boxes', items: ['Java', 'Node.js', 'Microservices', 'REST APIs'] },
      { label: 'Real-time', purpose: 'Live chat and notifications', icon: 'radio', items: ['Socket.IO', 'Redis Pub/Sub'] },
      { label: 'Data', purpose: 'Users, content and relationships', icon: 'database', items: ['PostgreSQL'] },
      { label: 'Security', purpose: 'Sessions and safe input', icon: 'key', items: ['JWT', 'Token refresh', 'Input sanitization'] }
    ],
    architecture: {
      intro: 'The React Native app talks to the services over REST and holds a WebSocket open for anything live; Redis Pub/Sub carries real-time events between servers.',
      layers: [
        { label: 'Client', nodes: [{ name: 'React Native app', detail: 'Feeds · posts · chat · rewards', icon: 'smartphone' }] },
        {
          label: 'Services',
          nodes: [
            { name: 'Java microservices', detail: 'Independently deployable', icon: 'boxes', mine: true },
            { name: 'Socket.IO', detail: 'Chat and live notifications', icon: 'radio', mine: true }
          ]
        },
        {
          label: 'Data and messaging',
          nodes: [
            { name: 'PostgreSQL', detail: 'Schema design and indexing', icon: 'database', mine: true },
            { name: 'Redis Pub/Sub', detail: 'Real-time event fan-out', icon: 'zap', mine: true }
          ]
        }
      ],
      links: ['REST · JWT  |  WebSocket', 'SQL  |  Publish / subscribe'],
      alongside: { label: 'Every request', items: ['JWT + token refresh', 'Input sanitization'] },
      path: {
        title: 'A chat message, live',
        steps: [
          { label: 'Send the message', detail: 'Sender → Socket.IO' },
          { label: 'Publish the event', detail: 'Socket.IO → Redis Pub/Sub' },
          { label: 'Deliver to subscribers', detail: 'Redis Pub/Sub → Socket.IO' },
          { label: 'Push the message and a notification', detail: 'Socket.IO → Recipient' }
        ]
      }
    },
    challenges: [
      {
        challenge: 'Chat and notifications had to feel instant',
        approach: 'Push over open connections; share events across servers',
        solution: 'Socket.IO with Redis Pub/Sub',
        outcome: 'Messages and notifications arrive live'
      },
      {
        challenge: 'Data reads were too slow',
        approach: 'Revisit the schema and how it’s indexed',
        solution: 'PostgreSQL schema design and indexing',
        outcome: 'Faster reads for feeds and profiles'
      },
      {
        challenge: 'Many users at once',
        approach: 'Split the backend into services that deploy on their own',
        solution: 'Java microservices behind REST APIs',
        outcome: 'Steady performance under load'
      }
    ],
    results: {
      metrics: [
        { value: 500, suffix: '+', label: 'Concurrent sessions without degradation', visual: { type: 'count', items: ['Platform-wide'] } },
        { value: 200, prefix: '<', suffix: 'ms', label: 'Chat and live notification latency', visual: { type: 'threshold', unit: 'ms' } },
        { value: 38, suffix: '%', label: 'Faster average data retrieval', visual: { type: 'reduction', before: 'Before', after: 'After indexing' } }
      ]
    },
    gallery: [
      SB.welcome,
      SB.method,
      SB.account,
      SB.otp,
      SB.picture,
      SB.interests,
      SB.follow,
      SB.posts,
      SB.quiks,
      SB.categories,
      SB.filters,
      SB.create,
      SB.chat,
      SB.notifications,
      SB.coins,
      SB.shop,
      SB.profile
    ],
    links: [
      { kind: 'website', label: 'Official website', href: 'https://www.stikbook.com/' },
      { kind: 'store', label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.stikbookinc.stikbookv2.prod' }
    ]
  },

  {
    slug: 'stikexam',
    summary:
      'An online examination platform for students, instructors and administrators: proctored MCQ and coding exams, question banks and results.',
    involvement: { role: 'Full Stack Developer', context: 'Production application at Stikbook Inc.' },
    device: 'desktop',
    preview: [SE.tests],
    problem: [
      {
        icon: 'users',
        problem: 'Many students sit an exam at once, and no answer can be lost.',
        solution: 'An architecture built for many concurrent sessions, with every answer kept.'
      },
      {
        icon: 'shield',
        problem: 'Only the right people may reach exams, questions and results.',
        solution: 'Role-based access control and session-validation middleware.'
      },
      {
        icon: 'zap',
        problem: 'Exam pages must respond the moment a student acts.',
        solution: 'Code splitting, lazy loading and Next.js static generation.'
      },
      {
        icon: 'eye',
        problem: 'Remote exams need to stay fair.',
        solution: 'Camera, microphone and screen permissions, fullscreen, and tab-switch detection.'
      }
    ],
    role: {
      mine: [
        { icon: 'database', area: 'Data model', did: 'Worked on MongoDB schemas for exams, question banks and results.' },
        { icon: 'shield', area: 'Access', did: 'Implemented role-based access control and session-validation middleware.' },
        { icon: 'zap', area: 'Performance', did: 'Cut interaction latency with code splitting, lazy loading and static generation.' },
        { icon: 'test', area: 'Quality', did: 'Tested the exam management and result-processing APIs with Jest and Supertest.' }
      ],
      team: ['Contributed to the team’s architecture for concurrent exam sessions without data loss.']
    },
    stack: [
      { label: 'Frontend', purpose: 'Test Center and admin console', icon: 'monitor', items: ['React', 'Next.js'] },
      { label: 'API', purpose: 'Exams, sessions and results', icon: 'server', items: ['Node.js', 'Express.js'] },
      { label: 'Data', purpose: 'Exams, question banks and results', icon: 'database', items: ['MongoDB'] },
      { label: 'Quality', purpose: 'API tests', icon: 'test', items: ['Jest', 'Supertest'] }
    ],
    architecture: {
      intro: 'Students and admins use one Next.js application; every exam request passes role and session checks in the Express API before it touches MongoDB.',
      layers: [
        {
          label: 'Users',
          nodes: [
            { name: 'Student', detail: 'Test Center', icon: 'users' },
            { name: 'Admin', detail: 'Exams · participants · submissions', icon: 'users' }
          ]
        },
        { label: 'Frontend', nodes: [{ name: 'Next.js app', detail: 'Code split · lazy loaded · static generation', icon: 'monitor', mine: true }] },
        {
          label: 'API',
          nodes: [
            { name: 'RBAC', detail: 'Student and admin routes', icon: 'shield', mine: true },
            { name: 'Session validation', detail: 'Middleware on exam routes', icon: 'key', mine: true },
            { name: 'Express API', detail: 'Node.js', icon: 'server' }
          ]
        },
        {
          label: 'Data',
          nodes: [
            { name: 'Exams', icon: 'clipboard', mine: true },
            { name: 'Question banks', icon: 'list', mine: true },
            { name: 'Results', icon: 'gauge', mine: true }
          ]
        }
      ],
      links: ['HTTPS', 'REST · JSON', 'MongoDB'],
      alongside: { label: 'Alongside', items: ['Jest + Supertest'] },
      path: {
        title: 'An exam session, start to finish',
        steps: [
          { label: 'Permissions', detail: 'Camera, microphone and screen' },
          { label: 'Details', detail: 'Student and college' },
          { label: 'Exam', detail: 'MCQ or coding, timed' },
          { label: 'Proctoring', detail: 'Fullscreen and tab-switch checks' },
          { label: 'Submit', detail: 'Answers saved' },
          { label: 'Results', detail: 'Scores and submissions' }
        ]
      }
    },
    challenges: [
      {
        challenge: 'Exam pages responded slowly',
        approach: 'Ship less JavaScript, and prepare pages ahead of time',
        solution: 'Code splitting, lazy loading, static generation',
        outcome: 'Pages respond faster during the exam'
      },
      {
        challenge: 'Exams, questions and results needed protecting',
        approach: 'Check the role and the session on every request',
        solution: 'RBAC and session-validation middleware',
        outcome: 'Only valid sessions reach exam routes'
      },
      {
        challenge: 'Results had to be dependable',
        approach: 'Test the APIs that manage exams and process results',
        solution: 'Jest and Supertest suites',
        outcome: 'Exam and result APIs under test'
      }
    ],
    results: {
      metrics: [
        { value: 200, suffix: '+', label: 'Concurrent exam sessions', visual: { type: 'count', items: ['Zero data loss'] } },
        { value: 32, suffix: '%', label: 'Lower page interaction latency', visual: { type: 'reduction', before: 'Before', after: 'After' } },
        { value: 85, suffix: '%+', label: 'Coverage on exam and result APIs', visual: { type: 'ring' } }
      ]
    },
    gallery: [
      SE.login,
      SE.tests,
      SE.instructions,
      SE.mcq,
      SE.tabSwitch,
      SE.coding,
      SE.submitted,
      SE.myTests,
      SE.profile,
      SE.adminMcq,
      SE.mcqCreate,
      SE.importQs,
      SE.codingAdmin,
      SE.codingCreate,
      SE.submissions
    ],
    links: []
  },

  {
    slug: 'vertex',
    summary:
      'An AI-powered tool that reads a resume against a job description and returns a match score, the keywords that are missing, and how to fix them.',
    involvement: { role: 'Built the application', context: 'AI integration, prompts and PDF extraction' },
    device: 'desktop',
    preview: [VX.strong],
    problem: [
      {
        icon: 'gauge',
        problem: 'It’s hard to tell how well a resume fits a particular job.',
        solution: 'An ATS-style match score with a clear verdict: strong, moderate or weak.'
      },
      {
        icon: 'search',
        problem: 'Missing keywords are easy to overlook.',
        solution: 'Keyword gap analysis: what the resume has, and what it’s missing.'
      },
      {
        icon: 'sparkles',
        problem: 'Generic advice doesn’t say what to change.',
        solution: 'Concrete, numbered rewrite suggestions.'
      },
      {
        icon: 'braces',
        problem: 'Free-form AI text is hard to display reliably.',
        solution: 'JSON-schema prompts that return a structured result.'
      }
    ],
    role: {
      mine: [
        { icon: 'file', area: 'PDF extraction', did: 'Implemented resume text extraction from uploaded PDFs.' },
        { icon: 'gauge', area: 'Matching', did: 'Built ATS-style resume and job-description matching.' },
        { icon: 'search', area: 'Insights', did: 'Added keyword gap analysis and rewrite suggestions.' },
        { icon: 'braces', area: 'Prompts', did: 'Engineered structured JSON-schema prompts.' },
        { icon: 'split', area: 'AI providers', did: 'Designed a provider-switchable Gemini / OpenAI architecture.' }
      ]
    },
    stack: [
      { label: 'Interface', purpose: 'Upload, paste and read the results', icon: 'monitor', items: ['Next.js', 'React', 'Tailwind CSS'] },
      { label: 'Server', purpose: 'Extraction and AI calls', icon: 'server', items: ['Node.js'] },
      { label: 'AI', purpose: 'Analysis, from either provider', icon: 'sparkles', items: ['Gemini API', 'OpenAI API'] },
      { label: 'Prompting', purpose: 'Structured, renderable output', icon: 'braces', items: ['Prompt engineering', 'JSON schema'] }
    ],
    architecture: {
      intro: 'One pipeline from PDF to insight: the resume’s text and the job description go into a JSON-schema prompt, the configured provider answers, and the structured result drives the interface.',
      layers: [
        { label: 'Interface', nodes: [{ name: 'Next.js + React', detail: 'Upload · paste · results', icon: 'monitor', mine: true }] },
        {
          label: 'Server',
          nodes: [
            { name: 'PDF extraction', detail: 'Resume text', icon: 'file', mine: true },
            { name: 'Prompt builder', detail: 'JSON-schema prompts', icon: 'braces', mine: true },
            { name: 'Provider switch', detail: 'Environment configuration', icon: 'split', mine: true }
          ]
        },
        {
          label: 'AI providers',
          nodes: [
            { name: 'Gemini API', icon: 'sparkles' },
            { name: 'OpenAI API', icon: 'sparkles' }
          ]
        }
      ],
      links: ['Resume PDF + job description', 'Structured prompt  ·  JSON result'],
      path: {
        title: 'From resume to insight',
        steps: [
          { label: 'Upload', detail: 'The resume PDF' },
          { label: 'Extract', detail: 'The resume’s text' },
          { label: 'Compare', detail: 'With the job description' },
          { label: 'Prompt', detail: 'A JSON-schema prompt' },
          { label: 'Analyse', detail: 'Gemini or OpenAI' },
          { label: 'Insights', detail: 'Score, keyword gaps and rewrites' }
        ]
      }
    },
    challenges: [
      {
        challenge: 'AI answers came back free-form',
        approach: 'Define the response shape before asking',
        solution: 'Structured JSON-schema prompts',
        outcome: 'Results the interface can render reliably'
      },
      {
        challenge: 'Tied to a single AI vendor',
        approach: 'Choose the provider from configuration',
        solution: 'Switchable Gemini / OpenAI architecture',
        outcome: 'Either provider, set by environment'
      },
      {
        challenge: 'Resumes arrive as PDFs',
        approach: 'Extract the text before analysis',
        solution: 'PDF resume text extraction',
        outcome: 'Upload the file as it is'
      }
    ],
    gallery: [VX.dashboard, VX.strong, VX.partial, VX.weak],
    links: [{ kind: 'repository', label: 'GitHub repository', href: 'https://github.com/NanduriAnusha2801/vertex-resume-match-analyzer' }]
  }
]

export const getCaseStudy = (slug: string) => CASE_STUDIES.find(study => study.slug === slug)
