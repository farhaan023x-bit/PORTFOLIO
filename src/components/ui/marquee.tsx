interface MarqueeProps {
  items: string[];
  label?: string;
}

export function Marquee({
  items,
  label = "Core stack & engineering tools",
}: MarqueeProps) {
  return (
    <div
      aria-label={label}
      className="border-border bg-surface/60 marquee-wrapper relative overflow-hidden border-y py-4 sm:py-5"
    >
      <div className="animate-marquee flex w-max items-center will-change-transform">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item, idx) => (
              <div
                key={`${dupIndex}-${item}-${idx}`}
                className="flex items-center"
              >
                <span className="text-fg-muted hover:text-fg px-4 font-mono text-xs tracking-[0.16em] uppercase transition-colors sm:px-6 sm:text-sm">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="bg-accent h-1.5 w-1.5 rounded-full opacity-75"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
