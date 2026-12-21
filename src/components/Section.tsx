import type { ReactNode } from "react";

type Tone = "offwhite" | "white" | "sandstone" | "forest";

const tones: Record<Tone, string> = {
  offwhite: "bg-offwhite",
  white: "bg-white",
  sandstone: "bg-sandstone-light",
  forest: "bg-forest text-offwhite",
};

export function Section({
  children,
  tone = "offwhite",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  light = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-2xl md:mb-14 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-wider text-accent">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-bold md:text-4xl ${light ? "text-offwhite" : "text-forest"}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-lg ${light ? "text-offwhite/80" : "text-charcoal/80"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}
