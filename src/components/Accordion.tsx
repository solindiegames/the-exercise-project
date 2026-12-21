import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export type AccordionItem = { question: string; answer: ReactNode };

export function Accordion({ items }: { items: AccordionItem[] }) {
  return (
    <div className="divide-y divide-forest/10 rounded-2xl border border-forest/10 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group px-5 md:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading font-semibold text-forest [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              size={20}
              className="shrink-0 text-accent transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 text-charcoal/80">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
