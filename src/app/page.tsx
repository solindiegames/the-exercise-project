import Image from "next/image";
import heroImg from "../../public/images/hero.jpg";
import { CalendarDays, ClipboardList, Eye, HeartHandshake, MapPin, Trophy, User } from "lucide-react";
import { Button } from "@/components/Button";
import { CTASection } from "@/components/CTASection";
import { FeatureCard } from "@/components/FeatureCard";
import { Section, SectionHeading } from "@/components/Section";
import { Testimonial, placeholderTestimonials } from "@/components/Testimonial";
import { bookingHref, chatHref, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest text-offwhite">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-forest-light opacity-60"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-sandstone">
              Small-group training · Sutherland NSW
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl md:text-6xl">
              Individualised by design.{" "}
              <span className="text-sandstone">Stronger by nature.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-offwhite/85 md:text-xl">
              Small-group training in Sutherland where everyone follows their own program, written
              for them, with hands-on coaching every session.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={chatHref} size="lg">
                Book a free chat
              </Button>
              <Button href={bookingHref} variant="light" size="lg">
                Book a class
              </Button>
            </div>
          </div>
          <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-3xl border border-sandstone/20 md:block">
            <Image
              src={heroImg}
              alt="Coach guiding a client through an individualised gym session"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover grayscale contrast-105"
            />
          </div>
        </div>
      </section>

      <Section tone="offwhite">
        <blockquote className="mx-auto max-w-3xl text-center font-heading text-2xl font-semibold leading-snug text-forest md:text-3xl">
          &ldquo;Exercise should be more than just going to the gym. It should help you move
          better, feel stronger and build a body capable of supporting the life you want to
          live.&rdquo;
        </blockquote>
        <p className="mt-5 text-center text-charcoal/60">Jayden, founder</p>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Why TEP" title="What makes TEP different" center />
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard icon={ClipboardList} title="Your program, not a template.">
            Every person follows their own program built from their goals, history and how they
            move.
          </FeatureCard>
          <FeatureCard icon={Eye} title="Coached, not just supervised.">
            Small groups mean I&apos;m watching, cueing and adjusting your training every session.
          </FeatureCard>
          <FeatureCard icon={HeartHandshake} title="A community that keeps you going.">
            The social side, accountability and consistency of group training, without losing the
            personal touch.
          </FeatureCard>
        </div>
      </Section>

      <Section tone="offwhite">
        <SectionHeading eyebrow="Who it's for" title="Built for real people (and footballers)" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <User size={32} className="text-accent" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold text-forest">Everyday people</h3>
            <p className="mt-3 text-charcoal/80">
              Returning to exercise, managing an old injury or limitation, or people who&apos;ve
              never quite clicked with a traditional gym and want to move and feel better.
            </p>
          </div>
          <div className="rounded-3xl bg-forest p-8 text-offwhite shadow-sm">
            <Trophy size={32} className="text-sandstone" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-bold">Athletes, especially footballers</h3>
            <p className="mt-3 text-offwhite/85">
              Younger and developing players who want to move better, get quicker and get a little
              faster, and build a body that holds up across a season.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <Button href="/how-it-works" variant="secondary">
            See how TEP works
          </Button>
        </div>
      </Section>

      <section className="bg-accent text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <CalendarDays size={26} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-heading text-lg font-bold">
                Monday and Thursday, 7:00–8:15 pm
              </p>
              <p className="text-white/85">Classes resume {site.resumeDate}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={26} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-heading text-lg font-bold">{site.venue}, Sutherland</p>
              <p className="text-white/85">{site.addressNote}</p>
            </div>
          </div>
        </div>
      </section>

      <Section tone="sandstone">
        <SectionHeading eyebrow="Kind words" title="What people say about TEP" center />
        <div className="grid gap-6 md:grid-cols-3">
          {placeholderTestimonials.map((t) => (
            <Testimonial key={t.quote} {...t} />
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
