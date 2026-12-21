import type { Metadata } from "next";
import { AtSign, CalendarClock, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and FAQ",
  description:
    "Get in touch with The Exercise Project in Sutherland, book a free intro chat, or find answers to common questions.",
};

const faqs = [
  {
    question: "I haven't exercised in years. Is this for me?",
    answer: "Absolutely. Your program starts where you're at, not where everyone else is.",
  },
  {
    question: "I have an injury. Can I still join?",
    answer:
      "Often, yes. We'll talk it through in the intro chat and assessment, and I'm happy to work alongside your physio or GP. If TEP isn't the right fit right now, I'll tell you.",
  },
  {
    question: "What's small-group training?",
    answer:
      "A small group of people training at the same time, each doing their own program, with me coaching everyone.",
  },
  {
    question: "How many people are in a class?",
    answer: `A maximum of ${site.classCap}, so everyone gets proper coaching.`,
  },
  {
    question: "What do I need to bring?",
    answer: "Comfy training clothes, runners, a water bottle and a towel.",
  },
  {
    question: "What if I can't make a session?",
    answer:
      "Please let me know at least 6 hours before (by 1 pm for 7 pm classes) so your spot can go to someone else.",
  },
  {
    question: "Do you work with young footballers?",
    answer:
      "Yes, it's where most of my experience is. Juniors start from around 14–16 years old, depending on the player, so let's have a chat.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's have a chat"
        intro="Tell me a bit about yourself and what you're after, and I'll get back to you to organise a free intro chat."
      />

      <Section tone="offwhite" id="enquire">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold text-forest">Book a free intro chat</h2>
            <p className="mt-2 text-charcoal/75">
              No pressure, no hard sell. Just a relaxed chat to see if TEP is right for you.
            </p>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <div
              id="booking"
              className="scroll-mt-24 rounded-3xl border-2 border-dashed border-accent/50 bg-accent/5 p-6"
            >
              <div className="flex items-center gap-3">
                <CalendarClock size={26} className="text-accent" aria-hidden="true" />
                <h2 className="text-xl font-bold text-forest">Online booking coming soon</h2>
              </div>
              <p className="mt-3 text-charcoal/80">
                Existing clients will soon be able to book and cancel class spots right here. Until
                then, keep booking your spot the usual way, or send me a message.
              </p>
            </div>

            <div className="rounded-3xl bg-forest p-6 text-offwhite md:p-8">
              <h2 className="text-xl font-bold text-sandstone">Details</h2>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-3">
                  <Clock size={20} className="mt-0.5 shrink-0 text-sandstone" aria-hidden="true" />
                  <span>
                    Monday and Thursday, 7:00–8:15 pm
                    <br />
                    <span className="text-sm text-offwhite/70">
                      Classes resume {site.resumeDate}
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <MapPin size={20} className="mt-0.5 shrink-0 text-sandstone" aria-hidden="true" />
                  <span>
                    {site.address}
                    <br />
                    <span className="text-sm text-offwhite/70">{site.addressNote}</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone size={20} className="mt-0.5 shrink-0 text-sandstone" aria-hidden="true" />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail size={20} className="mt-0.5 shrink-0 text-sandstone" aria-hidden="true" />
                  <a href={`mailto:${site.email}`} className="break-all hover:underline">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <AtSign size={20} className="mt-0.5 shrink-0 text-sandstone" aria-hidden="true" />
                  <a
                    href={`https://instagram.com/${site.instagram}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    @{site.instagram}
                  </a>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-sm">
              <iframe
                title="Map of Sutherland NSW"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white" id="faq">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <Accordion items={faqs} />
        </div>
      </Section>
    </>
  );
}
