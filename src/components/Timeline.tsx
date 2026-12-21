export type TimelineItem = { title: string; detail?: string; confirm?: boolean };

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative border-l-2 border-sandstone pl-8">
      {items.map((item) => (
        <li key={item.title} className="relative mb-7 last:mb-0">
          <span
            className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-offwhite bg-accent"
            aria-hidden="true"
          />
          <h3 className="font-heading font-bold text-forest">
            {item.title}
            {item.confirm && <ConfirmTag />}
          </h3>
          {item.detail && <p className="mt-1 text-charcoal/75">{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

export function ConfirmTag() {
  return (
    <span className="ml-2 inline-block rounded bg-accent/15 px-1.5 py-0.5 align-middle font-sans text-xs font-semibold text-accent-dark">
      to confirm
    </span>
  );
}
