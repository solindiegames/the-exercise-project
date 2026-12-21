import Link from "next/link";
import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import { bookingHref, navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "./Button";

export function Footer() {
  return (
    <footer className="bg-forest pb-24 text-offwhite/85 lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 font-heading font-semibold text-sandstone">{site.tagline}</p>
          <Button href={bookingHref} className="mt-6" size="sm">
            Book a class
          </Button>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-sandstone">
            Class times
          </h2>
          <ul className="space-y-1">
            {site.classTimes.map((c) => (
              <li key={c.day}>
                {c.day}, {c.time}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">Classes resume {site.resumeDate}.</p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-sandstone">
            Find us
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-sandstone" />
              <span>
                {site.address}
                <br />
                {site.addressNote}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone size={18} className="shrink-0 text-sandstone" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail size={18} className="shrink-0 text-sandstone" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-2">
              <AtSign size={18} className="shrink-0 text-sandstone" />
              <a
                href={`https://instagram.com/${site.instagram}`}
                className="hover:text-white"
                target="_blank"
                rel="noreferrer"
              >
                @{site.instagram}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-sandstone">
            Explore
          </h2>
          <ul className="space-y-1.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-offwhite/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-offwhite/60">
          © The Exercise Project 2027. General information only, not individual medical advice.
        </p>
      </div>
    </footer>
  );
}
