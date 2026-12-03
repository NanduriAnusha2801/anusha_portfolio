import type { Metadata } from "next";
import PageHeader from "@/components/common/PageHeader";
import SectionBand from "@/components/common/SectionBand";
import Reveal from "@/components/ui/Reveal";
import ProjectFolders from "@/components/projects/ProjectFolders";
import { PROJECTS_PAGE } from "@/data/pages";
import { PROJECT_SCREENSHOTS, PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: PROJECTS_PAGE.title,
  description: PROJECTS_PAGE.description,
};

export default function ProjectsPage() {
  return (
    // Header on cream, the projects on warm white
    <div className="page-enter" data-page-end="white">
      <PageHeader eyebrow={PROJECTS_PAGE.eyebrow} title={PROJECTS_PAGE.title} />

      <SectionBand tone="white">
        <section aria-labelledby="projects-title" className="page-container py-6 md:py-10">
          {/* The introduction, in the About and Technical Expertise type */}
          <div className="max-w-2xl">
            <Reveal>
              <p className="type-eyebrow">
                A selection of my work · {String(PROJECTS.length).padStart(2, "0")} projects
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 id="projects-title" className="type-heading mt-3">
                Things I&apos;ve built, from idea to production<span className="text-ea-accent">.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="type-subtitle mt-2 max-w-xl">
                A collection of web, mobile and AI-powered applications I&apos;ve helped bring to life.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-ea-muted mt-3 text-[13px]">
                Open a folder to look inside, then choose a screenshot to read the case study.
              </p>
            </Reveal>
          </div>

          {/* Each project is a glass folder holding its screenshots */}
          <div className="mt-8 md:mt-10">
            <ProjectFolders projects={PROJECTS} screenshots={PROJECT_SCREENSHOTS} />
          </div>
        </section>
      </SectionBand>
    </div>
  );
}
