import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import Footer from "@/components/common/Footer";
import RouteScrollReset from "@/components/common/RouteScrollReset";
import SiteNav from "@/components/navigation/SiteNav";
import { NAV_ITEMS } from "@/data/navigation";
import "./globals.css";

// The Elias hero's three faces: Inter Black for the display name, Figtree for text, IBM Plex Mono for the letter
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["900"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: {
    default: "Anusha Nanduri | Full Stack / MERN Stack Developer",
    template: "%s | Anusha Nanduri",
  },
  description:
    "Anusha Nanduri, Full Stack / MERN Stack Developer with 1.5+ years of experience in React, React Native, Node.js and TypeScript.",
  openGraph: { type: "website", siteName: "Anusha Nanduri" },
  // The favicon and Apple touch icon are src/app/icon.png and apple-icon.png (Next's file conventions)
};

// The page follows the system theme; telling the browser up front means its first paint already matches
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#110f0e" },
  ],
};

/**
 * The shared shell of every page: the Meniscus navigation (side bar on desktop, bottom bar below 1024px), the page
 * itself and the footer. The content column clears the side bar on desktop and the bottom bar on smaller screens.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${figtree.variable} ${plexMono.variable} antialiased`}>
      <body>
        <a
          href="#main"
          className="bg-ea-ink text-ea-page sr-only z-50 rounded-full px-5 py-3 text-sm font-medium focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>

        {/* The nav reads the current route; on a route only known at request time it renders once that is known */}
        <Suspense fallback={null}>
          <SiteNav items={NAV_ITEMS} />
          {/* Every newly visited page starts at the top (back / forward keep the browser's restored position) */}
          <RouteScrollReset />
        </Suspense>

        {/* The footer clears the mobile tab bar itself (its bottom padding), so its background runs to the page end */}
        <div className="lg:pl-side-nav">
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
