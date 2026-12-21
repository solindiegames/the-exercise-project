import { chatHref } from "@/lib/site";
import { Button } from "./Button";

export function CTASection({
  title = "Not sure if it's for you?",
  text = "Let's have a quick chat about what you're after.",
  buttonLabel = "Book a free chat",
  href = chatHref,
}: {
  title?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
}) {
  return (
    <section className="bg-sandstone">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:py-16">
        <div>
          <h2 className="text-2xl font-bold text-forest md:text-3xl">{title}</h2>
          <p className="mt-2 text-lg text-forest/80">{text}</p>
        </div>
        <Button href={href} size="lg" className="shrink-0">
          {buttonLabel}
        </Button>
      </div>
    </section>
  );
}
