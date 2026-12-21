import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest text-offwhite">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-forest-light opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-sandstone/10"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
        {eyebrow && (
          <p className="mb-3 font-heading text-sm font-bold uppercase tracking-wider text-sandstone">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-offwhite/85">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
