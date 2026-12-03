import {
  ArrowLeftRight,
  Atom,
  Blocks,
  Bot,
  Braces,
  Cloud,
  CloudUpload,
  CodeXml,
  Coffee,
  Container,
  Database,
  FileCode2,
  FlaskConical,
  Gauge,
  GitBranch,
  GitPullRequest,
  Globe,
  KeyRound,
  Layers,
  Leaf,
  ListOrdered,
  MemoryStick,
  MessageSquareText,
  MonitorSmartphone,
  Package,
  Palette,
  PenTool,
  Plug,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  SquareKanban,
  TableProperties,
  Terminal,
  TestTube,
  Waypoints,
  Workflow,
  type LucideIcon
} from 'lucide-react'

/**
 * Technical skills from Anusha's résumé, grouped as on the Home page's Technical Expertise section. Add nothing
 * here without a source.
 */

export type SkillGroup = {
  id: string
  title: string
  skills: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      'React.js',
      'React Native',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Responsive Design'
    ]
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'Java',
      'Spring Boot',
      'RESTful APIs',
      'Microservices Architecture',
      'JWT Authentication',
      'RBAC',
      'WebSockets',
      'Socket.IO'
    ]
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['MongoDB', 'PostgreSQL', 'Redis', 'SQL', 'Schema Design', 'Indexing', 'Query Optimization']
  },
  {
    id: 'tools',
    title: 'Tools & Development',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Jest',
      'Supertest',
      'Figma',
      'Claude Code',
      'Prompt Engineering',
      'LLM API Integration',
      'Agile/Scrum'
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: ['AWS', 'AWS Amplify', 'AWS API Gateway', 'Docker', 'Git', 'GitHub', 'Supabase', 'Deployment & Hosting']
  }
]

/**
 * A small, single-colour line icon per skill, standing for what the skill does (not brand logos). A skill in
 * several groups shares its icon; a skill without an entry simply shows none.
 */
export const SKILL_ICONS: Record<string, LucideIcon> = {
  'React.js': Atom,
  'React Native': Smartphone,
  'Next.js': Layers,
  TypeScript: FileCode2,
  'JavaScript (ES6+)': Braces,
  'Redux Toolkit': Package,
  HTML5: CodeXml,
  CSS3: Palette,
  'Responsive Design': MonitorSmartphone,

  'Node.js': Server,
  'Express.js': Workflow,
  Java: Coffee,
  'Spring Boot': Leaf,
  'RESTful APIs': Plug,
  'Microservices Architecture': Blocks,
  'JWT Authentication': KeyRound,
  RBAC: ShieldCheck,
  WebSockets: ArrowLeftRight,
  'Socket.IO': Radio,

  MongoDB: Database,
  PostgreSQL: Database,
  Redis: MemoryStick,
  SQL: Database,
  'Schema Design': TableProperties,
  Indexing: ListOrdered,
  'Query Optimization': Gauge,

  Git: GitBranch,
  GitHub: GitPullRequest,
  Docker: Container,
  Jest: FlaskConical,
  Supertest: TestTube,
  Figma: PenTool,
  'Claude Code': Terminal,
  'Prompt Engineering': MessageSquareText,
  'LLM API Integration': Bot,
  'Agile/Scrum': SquareKanban,

  AWS: Cloud,
  'AWS Amplify': CloudUpload,
  'AWS API Gateway': Waypoints,
  Supabase: Database,
  'Deployment & Hosting': Globe
}
