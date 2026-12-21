import type { Metadata } from "next";
import { PageHero } from "@/components/Hero";
import { LearnGrid } from "@/components/LearnGrid";
import { Section } from "@/components/Section";
import { getAllArticles } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Plain-English articles on training principles, load management, programming and more from The Exercise Project.",
};

export default function LearnPage() {
  const articles = getAllArticles();

  return (
    <>
      <PageHero
        eyebrow="Learn"
        title="Understand the why behind your training"
        intro="I want the people I work with to understand the why behind their training. This is where I share what I know about exercise, in plain English."
      />
      <Section tone="offwhite">
        <LearnGrid articles={articles} />
        <p className="mt-12 text-center text-sm text-charcoal/60">
          This is general information, not individual medical advice. Speak to your GP or physio
          about your specific situation.
        </p>
      </Section>
    </>
  );
}
