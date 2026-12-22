import { bookingHref, chatHref } from "@/lib/site";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-forest/10 bg-offwhite/95 p-3 backdrop-blur lg:hidden">
      <a
        href={chatHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 rounded-full bg-accent py-3 text-center font-heading font-semibold text-white"
      >
        Book a free chat
      </a>
      <a
        href={bookingHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 rounded-full border-2 border-forest py-3 text-center font-heading font-semibold text-forest"
      >
        Book a class
      </a>
    </div>
  );
}
