"use client";

import { RevealText } from "@/components/ui/reveal-text";

interface SectionHeaderProps {
  label: string;
  heading: string;
  id?: string;
}

export function SectionHeader({ label, heading, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="text-accent font-mono text-xs tracking-[0.2em] uppercase">
        {label}
      </p>
      <RevealText
        text={heading}
        as="h2"
        className="font-display text-section text-fg mt-3 max-w-3xl font-semibold"
      />
      {id ? (
        <span id={`${id}-heading`} className="sr-only">
          {heading}
        </span>
      ) : null}
    </div>
  );
}
