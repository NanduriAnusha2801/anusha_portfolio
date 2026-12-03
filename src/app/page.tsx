import EliasAuthorHero from "@/components/hero/EliasAuthorHero";
import SectionBand, { toneAt } from "@/components/common/SectionBand";
import ExperiencePreview from "@/components/home/ExperiencePreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import GetInTouch from "@/components/home/GetInTouch";
import StatsSection from "@/components/home/StatsSection";
import TechnicalExpertise from "@/components/home/TechnicalExpertise";
import { EXPERIENCES } from "@/data/experience";
import { HOME_SECTIONS, type PageSection } from "@/data/pages";
import { PROJECTS } from "@/data/projects";
import { SKILL_GROUPS } from "@/data/skills";
import { STATS } from "@/data/stats";
import { HERO } from "@/data/site";

/** A Home section's component, by its id in HOME_SECTIONS */
function HomeSection({ section }: { section: PageSection }) {
  switch (section.id) {
    case "statistics":
      return <StatsSection id={section.id} title={section.title} stats={STATS} />;
    case "featured-projects":
      return <FeaturedProjects id={section.id} title={section.title} projects={PROJECTS} />;
    case "technical-expertise":
      return <TechnicalExpertise id={section.id} title={section.title} groups={SKILL_GROUPS} />;
    case "experience-preview":
      return <ExperiencePreview id={section.id} title={section.title} experiences={EXPERIENCES} />;
    case "get-in-touch":
      return <GetInTouch id={section.id} title={section.title} />;
    default:
      return null;
  }
}

export default function Home() {
  return (
    <div data-page-end={toneAt(HOME_SECTIONS.length - 1, "cream")}>
      {/* The existing hero, unchanged */}
      <EliasAuthorHero {...HERO} />

      {/* Below the warm-white hero the sections alternate soft cream and warm white, starting with cream */}
      {HOME_SECTIONS.map((section, index) => (
        <SectionBand key={section.id} tone={toneAt(index, "cream")}>
          <HomeSection section={section} />
        </SectionBand>
      ))}
    </div>
  );
}
