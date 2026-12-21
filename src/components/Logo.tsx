export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg font-heading text-sm font-extrabold tracking-tight ${
          light ? "bg-sandstone text-forest" : "bg-forest text-sandstone"
        }`}
        aria-hidden="true"
      >
        TEP
      </span>
      <span
        className={`font-heading text-base font-bold leading-tight ${
          light ? "text-offwhite" : "text-forest"
        }`}
      >
        The Exercise
        <br />
        Project
      </span>
    </span>
  );
}
