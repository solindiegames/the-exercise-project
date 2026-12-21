import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function FeatureCard({
  icon: Icon,
  title,
  children,
  number,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  number?: number;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sandstone-light text-forest">
          <Icon size={24} aria-hidden="true" />
        </span>
        {number !== undefined && (
          <span className="font-heading text-sm font-bold text-accent">
            {String(number).padStart(2, "0")}
          </span>
        )}
      </div>
      <h3 className="mb-2 text-lg font-bold text-forest">{title}</h3>
      <div className="text-charcoal/80">{children}</div>
    </div>
  );
}
