/* The site navigation, shared by the side bar (desktop) and the bottom bar (mobile). */

export type NavItem = {
  /** Route of the page */
  href: string;
  label: string;
  /** Short label shown inside the nav bar when the full one does not fit */
  shortLabel?: string;
  /** Colour of the nav bead while this page is active */
  accent: string;
  icon: React.ReactNode;
};

/* The portfolio's pages, in nav order. Icons are 24x24 strokes drawn in the
   Meniscus icon style (1.8px stroke, round caps). */
export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Home",
    accent: "#e8755a",
    icon: (
      <>
        <path d="M3.5 10.6 12 3.9l8.5 6.7" />
        <path d="M5.7 9.2v9.1a1.6 1.6 0 0 0 1.6 1.6h9.4a1.6 1.6 0 0 0 1.6-1.6V9.2" />
        <path d="M9.9 19.9v-4.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.8" />
      </>
    ),
  },
  {
    href: "/about",
    label: "About",
    accent: "#e8755a",
    icon: (
      <>
        <circle cx="12" cy="8.5" r="3.7" />
        <path d="M4.9 20.1a7.35 7.35 0 0 1 14.2 0" />
      </>
    ),
  },
  {
    href: "/experience",
    label: "Experience",
    accent: "#e8755a",
    icon: (
      <>
        <rect x="3.4" y="7.4" width="17.2" height="12.4" rx="1.9" />
        <path d="M8.6 7.4V5.6a1.5 1.5 0 0 1 1.5-1.5h3.8a1.5 1.5 0 0 1 1.5 1.5v1.8" />
        <path d="M3.4 12.6h17.2" />
      </>
    ),
  },
  {
    href: "/projects",
    label: "Projects",
    accent: "#e8755a",
    icon: (
      <>
        <path d="m12 3.7 8.3 4.5L12 12.7 3.7 8.2Z" />
        <path d="m3.7 12.2 8.3 4.5 8.3-4.5" />
        <path d="m3.7 16.1 8.3 4.4 8.3-4.4" />
      </>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    accent: "#e8755a",
    icon: (
      <>
        <rect x="3.3" y="5.6" width="17.4" height="12.8" rx="2" />
        <path d="m4 7.2 8 5.9 8-5.9" />
      </>
    ),
  },
];
