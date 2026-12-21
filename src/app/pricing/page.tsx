import type { Metadata } from "next";
import { Users } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/Hero";
import { PricingCard } from "@/components/PricingCard";
import { Section, SectionHeading } from "@/components/Section";
import { ConfirmTag } from "@/components/Timeline";
import { prices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for individualised small-group training at The Exercise Project, Sutherland.",
};

function Price({ amount, unit }: { amount: string; unit: string }) {
  return (
    <p>
      <span className="font-heading text-5xl font-extrabold">{amount}</span>
      <span className="ml-1 text-base opacity-75">{unit}</span>
    </p>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, honest pricing"
        intro={`Everyone starts with an initial assessment ($${prices.assessment}) and a program run-through ($${prices.runThrough}), so your training is built for you from day one. After that, choose the option that suits you.`}
      />

      <Section tone="offwhite">
        <div className="grid items-stretch gap-8 pt-4 lg:grid-cols-3 lg:gap-6">
          <PricingCard
            name="Casual"
            price={<Price amount={`$${prices.casual}`} unit="per session" />}
            features={[
              "Pay as you go",
              "Train in the small-group sessions with your own program",
              `Program updates $${prices.programUpdate} when you're ready for a new block`,
              "Great if your schedule changes week to week",
            ]}
          />
          <PricingCard
            highlight
            badge="Best value"
            name="10-Week Package"
            price={
              <div className="space-y-1">
                <Price amount={`$${prices.packageOnce}`} unit="1x per week" />
                <Price amount={`$${prices.packageTwice}`} unit="2x per week" />
              </div>
            }
            priceNote="10 weeks, paid upfront, 5% off casual rates"
            features={[
              `Program updates included (normally $${prices.programUpdate} each)`,
              "Your spot saved every week (booking priority)",
              "Built for consistency, the thing that actually gets results",
            ]}
            footnote="Discount applies only when paid upfront."
          />
          <PricingCard
            name="Online Program"
            price={<Price amount={`$${prices.online}`} unit="per program" />}
            priceNote="A new program every 4–6 weeks"
            features={[
              "Your own individualised program to do in your own time and gym",
              "Includes a run-through so you know how to do everything properly",
              "Ideal if the class times don't suit or you train elsewhere",
            ]}
          />
        </div>

        <div className="mx-auto mt-12 flex max-w-2xl items-center gap-4 rounded-2xl border border-sandstone bg-sandstone-light p-5">
          <Users size={28} className="shrink-0 text-accent" aria-hidden="true" />
          <p className="text-forest">
            <strong>Family discount:</strong> {prices.familyDiscount} off everything for family
            members training together. Just ask!
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-forest">Getting started costs</h2>
          <dl className="mt-4 divide-y divide-forest/10">
            <div className="flex justify-between py-3">
              <dt>Free intro chat</dt>
              <dd className="font-semibold text-forest">Free</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt>Initial assessment (one-on-one)</dt>
              <dd className="font-semibold text-forest">${prices.assessment}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt>Program run-through</dt>
              <dd className="font-semibold text-forest">${prices.runThrough}</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Policies" title="Good to know" />
          <Accordion
            items={[
              {
                question: "Cancelling a session",
                answer:
                  "Please cancel at least 6 hours before class (by 1 pm for a 7 pm class) so your spot can go to someone else.",
              },
              {
                question: "No-shows",
                answer: (
                  <>
                    A no-show forfeits that session&apos;s credit. If you don&apos;t call or message
                    before class, a $20 late fee applies.
                    <ConfirmTag />
                  </>
                ),
              },
              {
                question: "Late cancellations",
                answer: "A $20 fee only applies after more than 3 late cancellations.",
              },
              {
                question: "Booking priority",
                answer: "Package clients get booking priority, so your spot is saved every week.",
              },
            ]}
          />
        </div>
      </Section>

      <CTASection
        title="Questions about which option suits you?"
        text="Let's have a quick chat and work it out together."
      />
    </>
  );
}
