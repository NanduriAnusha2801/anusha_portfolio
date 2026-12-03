import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import PageOutlineView from "@/components/common/PageOutlineView";
import DevelopmentWorkflow from "@/components/experience/DevelopmentWorkflow";
import ExperienceRoles from "@/components/experience/ExperienceRoles";
import { EXPERIENCE_INTRO, EXPERIENCES, ROLE_BENTOS, WORKFLOW } from "@/data/experience";
import { EXPERIENCE } from "@/data/pages";

export const metadata: Metadata = {
  title: EXPERIENCE.title,
  description: EXPERIENCE.description,
};

export default function ExperiencePage() {
  return (
    <PageOutlineView
      outline={EXPERIENCE}
      built={{
        // The opening introduction uses the About page's editorial introduction design
        introduction: <AboutIntro id="introduction" {...EXPERIENCE_INTRO} />,
        roles: <ExperienceRoles id="roles" title="Roles" roles={ROLE_BENTOS} experiences={EXPERIENCES} />,
        workflow: <DevelopmentWorkflow id="workflow" {...WORKFLOW} />,
      }}
    />
  );
}
