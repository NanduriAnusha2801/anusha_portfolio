"use client";

import PageHeader from "@/components/common/PageHeader";

/** Shown if a page fails to render; offers a retry without leaving the site's layout. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="page-enter">
      <PageHeader eyebrow="Error" title="Something went wrong">
        <p className="type-subtitle mt-8 max-w-md">
          This page could not be displayed. Please try again.
        </p>
        <button
          type="button"
          onClick={reset}
          className="border-ea-accent text-ea-ink hover:bg-ea-accent hover:text-ea-on-accent mt-8 h-11 rounded-full border px-6 text-[14px] font-semibold transition-colors"
        >
          Try again
        </button>
      </PageHeader>
    </div>
  );
}
