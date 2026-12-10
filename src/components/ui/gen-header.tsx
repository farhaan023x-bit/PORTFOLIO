"use client";

import { RevealText } from "@/components/ui/reveal-text";

interface GenHeaderProps {
  id: string;
  label: string;
  topTag: string;
  heading: string;
  bottomTag: string;
  subtitle?: string;
}

/**
 * Gen Studio editorial header: asymmetric small tags flanking a massive italic
 * Instrument Serif title, followed by a 3-column hairline metadata strip.
 */
export function GenHeader({
  id,
  label,
  topTag,
  heading,
  bottomTag,
  subtitle,
}: GenHeaderProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="mx-auto max-w-4xl">
        <p className="text-fg-muted text-left font-sans text-xs tracking-[0.22em] uppercase sm:text-sm">
          {topTag}
        </p>

        <RevealText
          text={heading}
          as="h2"
          className="text-mega-serif text-fg my-1 text-center font-serif font-normal italic"
        />
        <span id={`${id}-heading`} className="sr-only">
          {heading}
        </span>

        <p className="text-fg-muted text-right font-sans text-xs tracking-[0.22em] uppercase sm:text-sm">
          {bottomTag}
        </p>
      </div>

      <div className="border-border mt-8 grid grid-cols-1 gap-3 border-y py-3.5 text-xs tracking-[0.16em] uppercase sm:grid-cols-3 sm:items-center">
        <span className="text-accent font-mono font-medium">{label}</span>
        <span className="text-fg-muted sm:text-center">
          {subtitle ?? "Engineered for production & clarity"}
        </span>
        <span className="text-fg-muted font-mono sm:text-right">
          {bottomTag}
        </span>
      </div>
    </div>
  );
}
