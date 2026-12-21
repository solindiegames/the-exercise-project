"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-forest/20 bg-offwhite px-4 py-3 text-charcoal outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  // No backend yet: the enquiry is handed to the visitor's email app.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      "",
      "What I'm hoping to get out of training:",
      String(data.get("goals") ?? ""),
      "",
      "Injuries or limitations:",
      String(data.get("injuries") ?? ""),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Free intro chat enquiry: ${data.get("name")}`,
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-forest">
          Name
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-forest">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-forest">
        Email
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <label className="block text-sm font-semibold text-forest">
        What are you hoping to get out of training?
        <textarea name="goals" rows={4} className={inputClass} />
      </label>
      <label className="block text-sm font-semibold text-forest">
        Any injuries or limitations I should know about?
        <textarea name="injuries" rows={3} className={inputClass} />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-accent px-6 py-4 font-heading text-lg font-semibold text-white transition-colors hover:bg-accent-dark sm:w-auto"
      >
        Send enquiry
      </button>
      {opened && (
        <p className="text-sm text-charcoal/70" role="status">
          Your email app should have opened with your enquiry ready to send. If it didn&apos;t,
          email me directly at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-accent underline">
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
