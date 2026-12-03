import type { Metadata } from "next";
import PageHeader from "@/components/common/PageHeader";
import ArrowFillButton from "@/components/ui/ArrowFillButton";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-enter">
      <PageHeader eyebrow="404" title="Page not found">
        <p className="type-subtitle mt-8 max-w-md">
          This page does not exist or has moved. Use the navigation, or head back to the home page.
        </p>
        <div className="mt-8">
          <ArrowFillButton href="/">Back to Home</ArrowFillButton>
        </div>
      </PageHeader>
    </div>
  );
}
