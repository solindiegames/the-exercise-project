"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { chatHref, navLinks } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "./Button";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-offwhite/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <Link href="/" onClick={() => setOpen(false)} aria-label="The Exercise Project home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                isActive(link.href) ? "text-accent" : "text-forest"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button href={chatHref} size="sm">
            Book a free chat
          </Button>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-forest lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-forest/10 bg-offwhite px-5 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-forest/5 py-3 text-lg font-medium ${
                    isActive(link.href) ? "text-accent" : "text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-full h-24 bg-gradient-to-b from-offwhite/80 via-offwhite/25 to-transparent transition-opacity duration-300 md:h-32 ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}
