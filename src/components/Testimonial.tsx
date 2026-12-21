import { Quote } from "lucide-react";

export type TestimonialData = { quote: string; name: string; detail: string };

// Placeholder quotes until Jayden collects real ones from clients (with permission).
export const placeholderTestimonials: TestimonialData[] = [
  {
    quote:
      "I'd been putting up with a sore back for years and avoiding the gym. Having a program built for me, and someone explaining why I'm doing each exercise, has made all the difference.",
    name: "Client name",
    detail: "Everyday mover",
  },
  {
    quote:
      "I feel quicker and stronger on the pitch, and I actually understand how my training fits around footy. It's the most consistent I've ever been.",
    name: "Client name",
    detail: "Young footballer",
  },
  {
    quote:
      "It feels like one-on-one coaching, but with a great group of people around you. I look forward to Monday and Thursday nights.",
    name: "Client name",
    detail: "Small-group member",
  },
];

export function Testimonial({ quote, name, detail }: TestimonialData) {
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm">
      <Quote size={28} className="text-accent" aria-hidden="true" />
      <blockquote className="mt-3 flex-1 text-charcoal/85">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-5 border-t border-forest/10 pt-4">
        <span className="block font-heading font-semibold text-forest">{name}</span>
        <span className="text-sm text-charcoal/60">{detail}</span>
      </figcaption>
    </figure>
  );
}
