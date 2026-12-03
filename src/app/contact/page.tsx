import type { Metadata } from "next";
import PageOutlineView from "@/components/common/PageOutlineView";
import GetInTouch from "@/components/home/GetInTouch";
import { CONTACT } from "@/data/pages";

export const metadata: Metadata = {
  title: CONTACT.title,
  description: CONTACT.description,
};

/**
 * The Contact page: the inner-page header, then the Home page's Get in Touch section exactly as it is (the same
 * component, globe, details and form, posting to the same /api/contact route), on a warm-white band.
 */
export default function ContactPage() {
  const [section] = CONTACT.sections;
  return (
    <PageOutlineView
      outline={CONTACT}
      built={{ [section.id]: <GetInTouch id={section.id} title={section.title} /> }}
    />
  );
}
