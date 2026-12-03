import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CaseSection from "@/components/case-study/CaseSection";
import ChallengeSolution from "@/components/case-study/ChallengeSolution";
import ProblemSolution from "@/components/case-study/ProblemSolution";
import ProjectLinks from "@/components/case-study/ProjectLinks";
import ProjectOverview from "@/components/case-study/ProjectOverview";
import ProjectScreenshotCarousel from "@/components/case-study/ProjectScreenshotCarousel";
import ResultsMetrics from "@/components/case-study/ResultsMetrics";
import RoleContributions from "@/components/case-study/RoleContributions";
import SystemArchitecture from "@/components/case-study/SystemArchitecture";
import TechnologyArchitecture from "@/components/case-study/TechnologyArchitecture";
import "@/components/case-study/case-study.css";
import PageHeader from "@/components/common/PageHeader";
import SectionBand, { toneAt } from "@/components/common/SectionBand";
import { getCaseStudy, type CaseStudy } from "@/data/case-studies";
import { CASE_STUDY_SECTIONS } from "@/data/pages";
import { getProject, PROJECTS, type Project } from "@/data/projects";

// One prerendered case study per project; any other slug is a 404
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} Case Study`,
    description: `${project.name}, ${project.category}: a case study by Anusha Nanduri.`,
  };
}

type SectionContent = { title: string; intro?: string; body: ReactNode };

/** Each section's heading, its one-line introduction where it helps, and its visual */
function sectionContent(project: Project, study: CaseStudy, next: Project): Record<string, SectionContent> {
  return {
    overview: { title: "At a glance", body: <ProjectOverview project={project} study={study} /> },
    problem: { title: "The problem, and the answer", body: <ProblemSolution pairs={study.problem} /> },
    role: {
      title: "What I built",
      intro: study.role.team ? "My own work first, then what I shared with the team." : undefined,
      body: <RoleContributions role={study.role} />,
    },
    stack: { title: "Technology, by purpose", body: <TechnologyArchitecture layers={study.stack} /> },
    challenges: { title: "Challenges, worked through", body: <ChallengeSolution challenges={study.challenges} /> },
    results: { title: "The numbers", body: study.results ? <ResultsMetrics results={study.results} /> : null },
    product: {
      title: "Inside the product",
      intro: `${study.gallery.length} screens, in the order you'd meet them. Drag, swipe or use the arrow keys.`,
      body: <ProjectScreenshotCarousel projectName={project.name} shots={study.gallery} device={study.device} />,
    },
    architecture: {
      title: "Behind the architecture",
      intro: study.architecture.intro,
      body: <SystemArchitecture architecture={study.architecture} />,
    },
    links: { title: "Keep exploring", body: <ProjectLinks links={study.links} next={next} /> },
  };
}

/**
 * A project's case study: numbered sections in the same order for every project (Vertex skips Results), each a visual (diagrams,
 * figures, real screenshots) with only the words it needs. Content comes from src/data/case-studies.ts.
 */
export default async function CaseStudyPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = getCaseStudy(slug);

  if (!project || !study) notFound();

  // The next project in the list, so a reader can move through all four
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const content = sectionContent(project, study, next);
  // Vertex has no measured results, so its page leaves that section out; the rest keep their order
  const sections = CASE_STUDY_SECTIONS.filter((section) => section.id !== "results" || study.results);

  // Header on cream, then the sections alternate warm white and cream
  return (
    <article className="page-enter" data-page-end={toneAt(sections.length - 1)}>
      <PageHeader
        eyebrow={`Case study · ${project.category}`}
        title={project.name}
        before={
          <Link
            href="/projects"
            className="text-ea-muted hover:text-ea-ink inline-flex min-h-10 items-center gap-2 text-[13px] font-medium transition-colors"
          >
            <ArrowLeft aria-hidden className="size-4" />
            All projects
          </Link>
        }
      />

      {sections.map((section, index) => {
        const { title, intro, body } = content[section.id];
        return (
          <SectionBand key={section.id} tone={toneAt(index)}>
            <CaseSection id={section.id} number={index + 1} label={section.title} title={title} intro={intro}>
              {body}
            </CaseSection>
          </SectionBand>
        );
      })}
    </article>
  );
}
