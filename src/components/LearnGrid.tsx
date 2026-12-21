"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import type { ArticleMeta } from "@/lib/learn";

export function LearnGrid({ articles }: { articles: ArticleMeta[] }) {
  const categories = ["All", ...new Set(articles.map((a) => a.category))];
  const [active, setActive] = useState("All");
  const visible = active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            aria-pressed={active === c}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === c
                ? "bg-forest text-offwhite"
                : "border border-forest/20 bg-white text-forest hover:border-forest"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((a) => (
          <Link
            key={a.slug}
            href={`/learn/${a.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              {a.category}
            </span>
            <h2 className="mt-2 text-xl font-bold text-forest group-hover:text-accent">
              {a.title}
            </h2>
            <p className="mt-3 flex-1 text-charcoal/75">{a.summary}</p>
            <div className="mt-5 flex items-center justify-between text-sm text-charcoal/60">
              <span className="flex items-center gap-1.5">
                <Clock size={16} aria-hidden="true" />
                {a.readingTime} min read
              </span>
              <ArrowRight
                size={18}
                className="text-accent transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
