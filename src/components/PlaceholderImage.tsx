import { Camera } from "lucide-react";

export function PlaceholderImage({
  label,
  className = "",
  dark = false,
}: {
  label: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-2 rounded-3xl p-6 text-center ${
        dark ? "bg-forest-light text-sandstone" : "bg-sandstone-light text-forest/60"
      } ${className}`}
    >
      <Camera size={32} aria-hidden="true" />
      <span className="max-w-xs text-sm font-medium">{label}</span>
    </div>
  );
}
