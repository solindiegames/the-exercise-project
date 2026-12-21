import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/Hero";
import Image from "next/image";
import aboutImg from "../../../public/images/about.jpg";
import { Section, SectionHeading } from "@/components/Section";
import { ConfirmTag, Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "About Jayden",
  description:
    "Meet Jayden, Sport and Exercise Scientist and founder of The Exercise Project in Sutherland.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Hey, I'm Jayden"
        intro="Sport and Exercise Scientist, founder of The Exercise Project, and someone who genuinely believes everyone deserves a program built for them."
      />

      <Section tone="offwhite">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-3xl md:block">
            <Image
              src={aboutImg}
              alt="Strength training in the gym"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover grayscale contrast-105"
            />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
            <p>
              I&apos;m a Sport and Exercise Scientist and the founder of The Exercise Project.
              I&apos;ve spent around three years working in a musculoskeletal (MSK) physiotherapy
              rehab clinic and around two years coaching in private gym settings, and I&apos;m
              currently studying a Master of Exercise Physiology at UTS (part-time).
            </p>

            <h2 className="pt-4 text-3xl font-bold text-forest">
              Why I started The Exercise Project
            </h2>
            <p>Working in gyms, I kept seeing the same two things.</p>
            <p>
              The first was people who had just learned to live with an injury. A sore back, a
              cranky knee, a shoulder that &ldquo;just does that&rdquo;. They&apos;d train around
              it, avoid it, or stop training altogether, and it never really got better.
            </p>
            <p>
              The second was people who were doing everything right. Turning up, working hard,
              putting in the effort, and still getting let down by the program they were
              following. A program that wasn&apos;t built for their body, their history or their
              goals. And too often, that hard work ended in an injury.
            </p>
            <p>
              I didn&apos;t think either of those was good enough. People who are willing to put
              the work in deserve a program that actually fits them, and coaching that helps them
              understand <em>why</em> they&apos;re doing it.
            </p>
            <p className="rounded-2xl border-l-4 border-accent bg-white p-6 font-medium text-forest">
              That&apos;s what The Exercise Project is: the personalisation of one-on-one coaching,
              with the affordability, accountability and social connection of training in a small
              group. Everyone gets their own program, and we build a community while we&apos;re at
              it.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Background" title="Experience and qualifications" />
            <Timeline
              items={[
                { title: "Bachelor of Sport and Exercise Science", detail: "Completed" },
                {
                  title: "~3 years, MSK physiotherapy rehab clinic",
                  detail:
                    "Exercise programs, Pilates and strength work alongside physiotherapists.",
                  confirm: true,
                },
                {
                  title: "~2 years, private gym environments",
                  detail: "Personal training and program design.",
                  confirm: true,
                },
                {
                  title: "Football",
                  detail: "Playing background and coaching experience with junior and senior players.",
                  confirm: true,
                },
                {
                  title: "Now: Master of Exercise Physiology, UTS",
                  detail: "Part-time, in progress.",
                },
                { title: "KILO Strength Society Level 1", detail: "Certification" },
                {
                  title: "Mentored by Lee Royston",
                  detail: "Royston Medicine and Movement",
                },
              ]}
            />
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl bg-sandstone-light p-8">
              <h3 className="text-xl font-bold text-forest">
                Safety and checks
                <ConfirmTag />
              </h3>
              <ul className="mt-4 space-y-2 text-charcoal/85">
                <li>First aid and CPR certified</li>
                <li>Working With Children Check (for junior athletes)</li>
                <li>Professional and public liability insurance</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-forest p-8 text-offwhite">
              <h3 className="text-xl font-bold text-sandstone">
                Outside of training
                <ConfirmTag />
              </h3>
              <p className="mt-3 text-offwhite/85">
                A line or two from Jayden about life outside the gym goes here.
              </p>
            </div>
            <p className="text-sm text-charcoal/60">
              I&apos;m happy to work alongside your physio, GP or health team, so your training
              fits with the advice you&apos;ve been given.
            </p>
          </div>
        </div>
      </Section>

      <CTASection title="Want to see if TEP is right for you?" />
    </>
  );
}
