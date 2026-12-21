import { ClipboardCheck, Dumbbell, MessageCircle, Users, type LucideIcon } from "lucide-react";
import { prices } from "@/lib/site";

type Step = {
  icon: LucideIcon;
  title: string;
  price?: string;
  description: string;
  points?: string[];
};

const steps: Step[] = [
  {
    icon: MessageCircle,
    title: "Free intro chat",
    price: "Free",
    description: "A relaxed phone chat about you and what you're after. We'll cover:",
    points: [
      "Your goals and why they matter to you",
      "Injuries, niggles and anything that affects how you move",
      "How TEP works and what to expect",
      "Whether it's a good fit (and if not, I'll point you in the right direction)",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Initial assessment",
    price: `$${prices.assessment}`,
    description:
      "A one-on-one movement assessment so your program is built around how you actually move.",
  },
  {
    icon: Dumbbell,
    title: "Program run-through",
    price: `$${prices.runThrough}`,
    description:
      "I walk you through your personalised program, exercise by exercise, so you're confident from day one.",
  },
  {
    icon: Users,
    title: "Join the group",
    description: "Your spot is saved and you start training in the small-group sessions.",
  },
];

export function OnboardingSteps() {
  return (
    <div>
      <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
        <div
          className="absolute bottom-6 left-6 top-6 w-0.5 bg-sandstone lg:bottom-auto lg:left-6 lg:right-6 lg:top-6 lg:h-0.5 lg:w-auto"
          aria-hidden="true"
        />
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-5 lg:flex-col lg:gap-4">
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-lg font-bold text-white ring-8 ring-offwhite">
              {i + 1}
            </span>
            <div className="flex-1 rounded-2xl border border-forest/10 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-start justify-between gap-3">
                <step.icon size={26} className="text-forest" aria-hidden="true" />
                {step.price && (
                  <span className="rounded-full bg-sandstone-light px-3 py-1 font-heading text-sm font-bold text-forest">
                    {step.price}
                  </span>
                )}
              </div>
              <h3 className="mb-1.5 text-lg font-bold text-forest">{step.title}</h3>
              <p className="text-sm text-charcoal/80">{step.description}</p>
              {step.points && (
                <ul className="mt-3 space-y-1.5 text-sm text-charcoal/80">
                  {step.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-center font-heading text-lg font-semibold text-forest">
        Every step is there so your program fits you, and you know exactly what you&apos;re doing
        and why.
      </p>
    </div>
  );
}
