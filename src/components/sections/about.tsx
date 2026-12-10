"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ResumeModal } from "@/components/ui/resume-modal";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

interface AboutSectionProps {
  resumeAvailable: boolean;
}

function splitFirstSentence(text: string): { lead: string; rest: string } {
  const idx = text.indexOf(". ");
  if (idx === -1) {
    return { lead: text, rest: "" };
  }
  return {
    lead: text.slice(0, idx + 1),
    rest: text.slice(idx + 1),
  };
}

function SpotlightTile({
  children,
  className = "",
  enabled,
}: {
  children: ReactNode;
  className?: string;
  enabled: boolean;
}) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );
    event.currentTarget.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden ${className}`}
    >
      {enabled ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 11%, transparent), transparent 72%)",
          }}
        />
      ) : null}
      <div className="relative z-10 flex h-full w-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export function AboutSection({ resumeAvailable }: AboutSectionProps) {
  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();
  const enableHoverFX = canHover && !prefersReduced;
  const [resumeOpen, setResumeOpen] = useState(false);
  const headingChars = portfolio.about.heading.split("");

  return (
    <section
      id="background"
      aria-labelledby="background-heading"
      className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading styled identically to PROJECTS (Instrument Serif, italic, uppercase) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="mb-12 sm:mb-16"
        >
          <h2
            id="background-heading"
            className="text-fg text-center font-serif text-[56px] leading-[1.04] font-normal tracking-[-0.02em] uppercase italic sm:text-[96px] lg:text-[120px] xl:text-[140px]"
          >
            {headingChars.map((char, idx) =>
              prefersReduced ? (
                <span key={`${char}-${idx}`}>{char}</span>
              ) : (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.035 * idx,
                    ease: EDITORIAL_EASE,
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              )
            )}
          </h2>
        </motion.div>

        {/* Compact Scannable Key Metrics Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="border-border bg-border mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border lg:grid-cols-4"
        >
          {portfolio.about.metrics.map((metric) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-accent font-sans text-[11px] font-semibold tracking-[0.14em] uppercase">
                    {metric.label}
                  </span>
                  {metric.href ? (
                    <ArrowUpRight
                      className="text-fg-muted group-hover:text-accent h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="group-hover:text-accent mt-1.5 font-serif text-3xl leading-none tracking-[-0.02em] text-[var(--fg-strong)] italic transition-all duration-300 group-hover:-translate-y-0.5 sm:text-4xl">
                  {metric.value}
                </p>
                <p className="text-fg-muted mt-1.5 font-sans text-xs font-medium">
                  {metric.detail}
                </p>
              </>
            );

            if (metric.href) {
              return (
                <a
                  key={metric.label}
                  href={metric.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface block transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <SpotlightTile
                    enabled={enableHoverFX}
                    className="h-full px-4 py-3.5 sm:px-5 sm:py-4"
                  >
                    {inner}
                  </SpotlightTile>
                </a>
              );
            }

            return (
              <SpotlightTile
                key={metric.label}
                enabled={enableHoverFX}
                className="bg-surface px-4 py-3.5 transition-colors hover:bg-[var(--bg-subtle)] sm:px-5 sm:py-4"
              >
                {inner}
              </SpotlightTile>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Narrative using Gen Studio's DM Sans font with high-contrast #111 / #3A3A3A hierarchy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="space-y-5 font-sans lg:col-span-7"
          >
            {portfolio.about.paragraphs.map((paragraph, index) => {
              const { lead, rest } = splitFirstSentence(paragraph);
              return (
                <p
                  key={index}
                  className="font-sans text-base leading-relaxed text-[var(--fg-body)] sm:text-lg"
                >
                  <span className="font-medium text-[var(--fg-strong)]">
                    {lead}
                  </span>
                  {rest}
                </p>
              );
            })}

            <div className="border-border bg-border grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border sm:grid-cols-2">
              <SpotlightTile enabled={enableHoverFX} className="bg-surface p-5">
                <div>
                  <p className="text-accent font-sans text-xs font-semibold tracking-[0.14em] uppercase">
                    Currently working on
                  </p>
                  <ul className="mt-3 space-y-2">
                    {portfolio.about.currentlyWorkingOn.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs leading-snug font-medium text-[var(--fg-strong)] transition-transform duration-200 hover:translate-x-1 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-accent mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightTile>

              <SpotlightTile enabled={enableHoverFX} className="bg-surface p-5">
                <div>
                  <p className="text-accent font-sans text-xs font-semibold tracking-[0.14em] uppercase">
                    Goals
                  </p>
                  <ul className="mt-3 space-y-2">
                    {portfolio.about.goals.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs leading-snug font-medium text-[var(--fg-strong)] transition-transform duration-200 hover:translate-x-1 sm:text-sm"
                      >
                        <span
                          aria-hidden="true"
                          className="bg-accent mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightTile>
            </div>

            <SpotlightTile
              enabled={enableHoverFX}
              className="border-border bg-surface rounded-[18px] border px-5 py-3.5"
            >
              <p className="text-accent font-sans text-xs font-semibold tracking-[0.14em] uppercase">
                Beyond code
              </p>
              <p className="mt-1 font-sans text-xs font-medium text-[var(--fg-body)] sm:text-sm">
                {portfolio.about.beyondCode}
              </p>
            </SpotlightTile>
          </motion.div>

          {/* Facts Grid + Direct Actions */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <dl className="border-border bg-border grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border sm:grid-cols-2 lg:grid-cols-1">
              {portfolio.about.facts.map((fact) => (
                <SpotlightTile
                  key={fact.label}
                  enabled={enableHoverFX}
                  className="bg-surface gap-1 p-5 transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <dt className="text-accent font-sans text-xs font-semibold tracking-[0.14em] uppercase">
                    {fact.label}
                  </dt>
                  <dd className="font-sans text-sm font-medium text-[var(--fg-strong)] sm:text-base">
                    {fact.value}
                  </dd>
                </SpotlightTile>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={portfolio.socials.email.url}
                className="bg-accent text-accent-fg inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="bg-inverted-bg text-inverted-fg hover:bg-accent hover:text-accent-fg inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-4 font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeAvailable={resumeAvailable}
      />
    </section>
  );
}
