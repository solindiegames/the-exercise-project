import { Check } from "lucide-react";
import type { ReactNode } from "react";

export function PricingCard({
  name,
  price,
  priceNote,
  features,
  highlight = false,
  badge,
  footnote,
}: {
  name: string;
  price: ReactNode;
  priceNote?: ReactNode;
  features: string[];
  highlight?: boolean;
  badge?: string;
  footnote?: string;
}) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-3xl p-7 ${
        highlight
          ? "bg-forest text-offwhite shadow-xl lg:-my-4 lg:py-11"
          : "border border-forest/10 bg-white shadow-sm"
      }`}
    >
      {badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1 font-heading text-sm font-bold text-white">
          {badge}
        </span>
      )}
      <h3
        className={`font-heading text-xl font-bold ${highlight ? "text-sandstone" : "text-forest"}`}
      >
        {name}
      </h3>
      <div className={`mt-4 ${highlight ? "text-offwhite" : "text-forest"}`}>{price}</div>
      {priceNote && (
        <p className={`mt-2 text-sm ${highlight ? "text-offwhite/75" : "text-charcoal/70"}`}>
          {priceNote}
        </p>
      )}
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex gap-3">
            <Check
              size={20}
              className={`mt-0.5 shrink-0 ${highlight ? "text-sandstone" : "text-accent"}`}
              aria-hidden="true"
            />
            <span className={highlight ? "text-offwhite/90" : "text-charcoal/85"}>{f}</span>
          </li>
        ))}
      </ul>
      {footnote && (
        <p className={`mt-6 text-xs ${highlight ? "text-offwhite/60" : "text-charcoal/60"}`}>
          {footnote}
        </p>
      )}
    </div>
  );
}
