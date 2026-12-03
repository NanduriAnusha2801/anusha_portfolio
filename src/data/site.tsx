import type { EliasBook, EliasProps } from "@/components/hero/EliasAuthorHero";
import ArrowFillButton from "@/components/ui/ArrowFillButton";

/* The Home page hero's content and shared profile links. All facts come from the résumé (public/resume.pdf). */

/** The one résumé PDF used by every résumé link; it always opens in a new tab, never as a forced download */
export const RESUME_HREF = "/resume.pdf";

/** Where the contact section and links point; the contact form delivers to this inbox by default */
export const CONTACT_EMAIL = "srianushananduri2801@gmail.com";
export const CONTACT_PHONE = "+91 8374571878";
export const CONTACT_LOCATION = "Hyderabad, India";

// From the résumé header
export const LINKEDIN_HREF = "https://www.linkedin.com/in/nanduri-anusha-792750245";

/* The Elias hero's "books": four résumé highlights from Stikbook Inc., one per hardcover. Each chapterTitle is a
   single word for the open book's left page, naming what the right page describes. */
const HIGHLIGHTS: EliasBook[] = [
  {
    label: "At Stikbook Inc.",
    title: "Three apps in production",
    coverLines: ["Three", "apps in", "produc-", "tion"],
    topics: ["Full stack", "Delivery"],
    art: "sunrise",
    colors: { cover: "#f6e5da", type: "#1f1a17", spine: "#e8755a" },
    chapter: "Highlight one",
    chapterTitle: "Shipped",
    text: "Delivered 3 production applications as a Full Stack Developer at Stikbook Inc.",
  },
  {
    label: "At Stikbook Inc.",
    title: "25+ reusable components",
    coverLines: ["25+", "reusable", "compo-", "nents"],
    topics: ["TypeScript", "React", "UI"],
    art: "lamp",
    colors: { cover: "#efe6da", type: "#1f1a17", spine: "#d9846c" },
    chapter: "Highlight two",
    chapterTitle: "Built",
    text: "Built a TypeScript-based component library containing 25+ reusable UI components.",
  },
  {
    label: "At Stikbook Inc.",
    title: "10+ RESTful APIs",
    coverLines: ["10+", "REST-", "ful", "APIs"],
    topics: ["REST", "APIs", "Integration"],
    art: "path",
    colors: { cover: "#f4e8df", type: "#1f1a17", spine: "#e89a84" },
    chapter: "Highlight three",
    chapterTitle: "Designed",
    text: "Designed and integrated 10+ RESTful APIs.",
  },
  {
    label: "At Stikbook Inc.",
    title: "15+ mobile features",
    coverLines: ["15+", "features", "on iOS &", "Android"],
    topics: ["React Native", "Android", "iOS"],
    art: "days",
    colors: { cover: "#f3e7dc", type: "#1f1a17", spine: "#cf6a51" },
    chapter: "Highlight four",
    chapterTitle: "Delivered",
    text: "Delivered 15+ production features across Android and iOS.",
  },
];

export const HERO: EliasProps = {
  id: "home",
  brand: { name: "Anusha", href: "#home" },
  navCta: { label: "Contact", href: "/contact" },
  navStatus: { label: "Full Stack Developer", detail: "1.5+ years" },
  name: { first: "Anusha", last: "Nanduri" },
  // ANUSHA and NANDURI are wider words than the reference's ELIAS and MONROE, so the two lines
  // are set smaller, with room between them for the highlight card (sizes in units of the 1280px design grid)
  nameSizes: { first: 184, last: 184, gap: 98, mobileFirst: 18.2, mobileLast: 19.6 },
  intro: {
    roles: ["Full Stack Developer", "MERN Stack"],
    headline: ["Interfaces, APIs", "and the data in between."],
    description:
      "1.5+ years of experience building web and mobile applications. At Stikbook Inc., I delivered 3 production applications and 15+ features across Android and iOS, working across frontend architecture and backend services.",
  },
  portrait: {
    src: "/portrait.png",
    width: 400,
    height: 400,
    alt: "Anusha Nanduri, smiling, in a dark blazer",
    maxHeight: 560,
    headAt: "last",
  },
  books: HIGHLIGHTS,
  bookCard: { href: "/experience", open: "Open", close: "Close and show the next highlight", folio: "1" },
  // Two calls to action: the filled Arrow Fill Button to the projects, the outlined one opens the résumé PDF in a new tab
  actions: (
    <>
      <ArrowFillButton href="/projects">Projects</ArrowFillButton>
      <ArrowFillButton
        href={RESUME_HREF}
        newTab
        ariaLabel="Download Resume (PDF, opens in a new tab)"
        tone="outline"
      >
        Download Resume
      </ArrowFillButton>
    </>
  ),
};
