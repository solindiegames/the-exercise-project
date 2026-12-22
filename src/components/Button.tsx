import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "border-2 border-forest text-forest hover:bg-forest hover:text-offwhite",
  light: "border-2 border-offwhite text-offwhite hover:bg-offwhite hover:text-forest",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center rounded-full font-heading font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`;

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
