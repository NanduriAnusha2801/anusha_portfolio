"use client";

import { useCallback, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import MeniscusTabBar, { type MeniscusItem } from "./MeniscusTabBar";
import type { NavItem } from "@/data/navigation";

type SiteNavProps = {
  items: NavItem[];
  /** Accessible name of the navigation landmark */
  label?: string;
};

// The nav item a path belongs to: its own route, or the section it sits under (/projects/vertex -> /projects)
const activeIndexFor = (items: NavItem[], pathname: string) => {
  const index = items.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  return Math.max(index, 0);
};

/**
 * The portfolio's navigation between pages, built on the Meniscus liquid bar.
 * - From 1024px: a vertical bar fixed to the left edge; the layout clears it with `lg:pl-side-nav`.
 * - Below 1024px: the original horizontal bar, fixed to the bottom of the screen; the layout clears it with bottom
 *   padding.
 * The bead marks the current route. A click, Enter, or a drag of the bead navigates; modified clicks (new tab) fall
 * through to the link. Every route is prefetched so moving between pages is immediate.
 */
export default function SiteNav({ items, label = "Primary" }: SiteNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const active = activeIndexFor(items, pathname);

  const barItems: MeniscusItem[] = useMemo(
    () =>
      items.map((item) => ({
        label: item.shortLabel ?? item.label,
        ariaLabel: item.shortLabel ? item.label : undefined,
        icon: item.icon,
        accent: item.accent,
        href: item.href,
      })),
    [items],
  );

  useEffect(() => {
    items.forEach((item) => router.prefetch(item.href));
  }, [items, router]);

  const navigate = useCallback(
    (index: number) => {
      const item = items[index];
      if (item && item.href !== pathname) router.push(item.href);
    },
    [items, pathname, router],
  );

  return (
    <>
      {/* Desktop: vertical, on the left, centred in the viewport */}
      <nav
        aria-label={label}
        className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 lg:block"
        style={{ height: "min(520px, calc(100svh - 48px))" }}
      >
        <MeniscusTabBar
          items={barItems}
          value={active}
          onChange={navigate}
          orientation="vertical"
          theme="light"
          thickness={76}
          className="h-full"
        />
      </nav>

      {/* Phones and tablets: the original horizontal bar along the bottom */}
      <nav
        aria-label={label}
        className="fixed inset-x-0 z-40 flex justify-center px-3 lg:hidden"
        style={{ bottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <MeniscusTabBar
          items={barItems}
          value={active}
          onChange={navigate}
          orientation="horizontal"
          theme="light"
          thickness={70}
          className="w-full max-w-[460px]"
        />
      </nav>
    </>
  );
}
