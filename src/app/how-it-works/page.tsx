import type { Metadata } from "next";
import {
  BookOpen,
  CalendarCheck,
  Fingerprint,
  HeartPulse,
  Leaf,
  Megaphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { PageHero } from "@/components/Hero";
import { OnboardingSteps } from "@/components/OnboardingSteps";
import Image from "next/image";
import trainingImg from "../../../public/images/training.jpg";
import { Section, SectionHeading } from "@/components/Section";
import { chatHref } from "@/lib/site";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "How TEP works",
  description:
    "The philosophy behind The Exercise Project and the simple steps to get started with individualised small-group training.",
};

const pillars = [
  {
    icon: Fingerprint,
    title: "Individualisation",
    text: "No two bodies, histories or goals are the same, so no two programs are either.",
  },
  {
    icon: CalendarCheck,
    title: "Consistency is key",
    text: "Progress comes from turning up week after week, not from one big session. Our structure is built to help you stay consistent.",
  },
  {
    icon: Megaphone,
    title: "Practical coaching and supervision",
    text: "Every session is coached. I'll cue, correct and adjust so your training is safe and effective.",
  },
  {
    icon: TrendingUp,
    title: "Progressive strength and movement",
    text: "We build strength and quality movement step by step, with a plan behind every progression.",
  },
  {
    icon: HeartPulse,
    title: "Physical resilience and long-term health",
    text: "Train to build a body that can handle life, sport and getting older, not just to look a certain way.",
  },
  {
    icon: Leaf,
    title: "A holistic approach",
    text: "Training is one piece. Sleep, stress, recovery, nutrition and lifestyle all play a part, and we talk about them.",
  },
  {
    icon: Users,
    title: "Community and connection",
    text: "Training with good people makes it easier to keep showing up.",
  },
  {
    icon: BookOpen,
    title: "Understanding the why",
    text: "I want you to know why you're doing each exercise, so you become more confident and independent in your own training.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How TEP works"
        title="One-on-one thinking, small-group energy"
        intro="Everyone trains at the same time, each on their own program, with me coaching the whole room. Here's what guides how I work, and how you get started."
      />

      <Section tone="offwhite">
        <SectionHeading eyebrow="Our philosophy" title="What every session is built on" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <FeatureCard key={p.title} icon={p.icon} title={p.title} number={i + 1}>
              {p.text}
            </FeatureCard>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-sandstone-light p-8 md:p-10">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
              For everyday movers
            </p>
            <h2 className="mt-2 text-2xl font-bold text-forest md:text-3xl">
              Move and feel better, get stronger, feel younger in your body
            </h2>
            <p className="mt-4 text-charcoal/85">
              Whether you&apos;re getting back into exercise, managing a niggle or limitation, or
              just never found your fit in a regular gym, your program is built around where
              you&apos;re at right now. If you&apos;re seeing a physio, GP or other health
              professional, I&apos;m happy to work alongside them.
            </p>
            <div className="relative mt-8 hidden aspect-video w-full overflow-hidden rounded-3xl md:block">
              <Image
                src={trainingImg}
                alt="Client training on their individualised program"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover grayscale contrast-105"
              />
            </div>
          </div>
          <div className="rounded-3xl bg-forest p-8 text-offwhite md:p-10">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-sandstone">
              For young athletes and footballers
            </p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              Move better, get quicker, hold up all season
            </h2>
            <p className="mt-4 text-offwhite/85">
              Football is where most of my experience lies. For younger players, I focus on helping
              them move better, get quicker and a little faster, and build strength and robustness
              that supports their football, all with sensible load management around their team
              training and games.
            </p>
            <div className="mt-6 rounded-2xl bg-forest-light p-5">
              <h3 className="font-heading font-bold text-sandstone">For parents</h3>
              <p className="mt-2 text-sm text-offwhite/85">
                Juniors start from around 14–16 years old, depending on the player. Every program
                is planned around club and school football so players aren&apos;t overloaded, and
                technique always comes before weight. Happy to chat through any questions you have.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="offwhite" id="getting-started">
        <SectionHeading
          eyebrow="Getting started"
          title="Four simple steps to joining TEP"
          intro="No pressure. We start with a chat and go from there."
        />
        <OnboardingSteps />
        <div className="mt-10 text-center">
          <Button href={chatHref} size="lg">
            Start with a free chat
          </Button>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
