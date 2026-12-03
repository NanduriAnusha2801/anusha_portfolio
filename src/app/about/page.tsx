import type { Metadata } from "next";
import AboutIntro from "@/components/about/AboutIntro";
import BeyondCoding from "@/components/about/BeyondCoding";
import Certifications from "@/components/about/Certifications";
import DevelopmentPhilosophy from "@/components/about/DevelopmentPhilosophy";
import WhatIDo from "@/components/about/WhatIDo";
import JourneyTimeline from "@/components/ui/JourneyTimeline";
import PageOutlineView from "@/components/common/PageOutlineView";
import { ABOUT_INTRO, BEYOND_CODING, CERTIFICATIONS, JOURNEY, PHILOSOPHY, WHAT_I_DO } from "@/data/about";
import { ABOUT } from "@/data/pages";

export const metadata: Metadata = {
  title: ABOUT.title,
  description: ABOUT.description,
};

export default function AboutPage() {
  return (
    <PageOutlineView
      outline={ABOUT}
      built={{
        introduction: <AboutIntro id="introduction" {...ABOUT_INTRO} />,
        journey: <JourneyTimeline id="journey" {...JOURNEY} />,
        "what-i-do": <WhatIDo id="what-i-do" {...WHAT_I_DO} />,
        philosophy: <DevelopmentPhilosophy id="philosophy" {...PHILOSOPHY} />,
        certifications: <Certifications id="certifications" {...CERTIFICATIONS} />,
        "beyond-coding": <BeyondCoding id="beyond-coding" {...BEYOND_CODING} />,
      }}
    />
  );
}
