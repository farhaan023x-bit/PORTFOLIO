"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SkillVectorIcon } from "@/components/ui/skill-icon";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

export function ToolkitShowcaseSection() {
  const prefersReduced = useSafeReducedMotion();

  const accentWords = portfolio.toolkitShowcase.accentLead.split(" ");
  const restWords = portfolio.toolkitShowcase.restLead.split(" ");

  return (
    <section
      id="toolkit"
      aria-label="Core engineering toolkit"
      className="px-6 pt-24 pb-28 sm:pt-32 sm:pb-36 lg:pt-40 lg:pb-44"
    >
      <div className="mx-auto max-w-[1000px]">
        {/* Eyebrow + 24px gap + Two-tone Statement (exact Gen Studio Creative Partners geometry) */}
        <div className="mx-auto max-w-[600px] text-center">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="text-accent font-serif text-[22px] leading-[1.2] font-normal tracking-normal uppercase xl:text-[24px]"
          >
            {portfolio.toolkitShowcase.eyebrow}
          </motion.p>

          <h2 className="mt-6 font-serif text-[36px] leading-[1.1] font-normal tracking-[-0.02em] text-balance sm:text-[46px] lg:text-[52px] xl:text-[60px] xl:leading-[1.18]">
            <span className="text-accent block">
              {accentWords.map((word, idx) =>
                prefersReduced ? (
                  <span key={`ta-${word}-${idx}`}>
                    {word}
                    {idx < accentWords.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <motion.span
                    key={`ta-${word}-${idx}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 + idx * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                    {idx < accentWords.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                )
              )}
            </span>

            <span className="text-fg block">
              {restWords.map((word, idx) =>
                prefersReduced ? (
                  <span key={`tr-${word}-${idx}`}>
                    {word}
                    {idx < restWords.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <motion.span
                    key={`tr-${word}-${idx}`}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.06 + (accentWords.length + idx) * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                    {idx < restWords.length - 1 ? "\u00A0" : ""}
                  </motion.span>
                )
              )}
            </span>
          </h2>
        </div>

        {/* 64px gap -> Muted DM Sans uppercase subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.48,
            delay: prefersReduced ? 0 : 0.36,
            ease: EDITORIAL_EASE,
          }}
          className="text-fg-muted mx-auto mt-14 max-w-[320px] text-center font-sans text-sm leading-[1.15] font-medium tracking-normal text-balance uppercase sm:mt-16 sm:text-base"
        >
          {portfolio.toolkitShowcase.subtitle}
        </motion.p>

        {/* 64px gap -> Centered edge-masked infinite skills marquee (Gen Studio exact style) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.5,
            delay: prefersReduced ? 0 : 0.44,
            ease: EDITORIAL_EASE,
          }}
          aria-label="Core technical skills marquee"
          className="marquee-wrapper mx-auto mt-14 max-w-[660px] overflow-hidden rounded-[10px] [mask-image:linear-gradient(270deg,rgba(0,0,0,0)_0%,rgb(0,0,0)_11%,rgb(0,0,0)_89%,rgba(0,0,0,0)_100%)] sm:mt-16"
        >
          <div className="animate-marquee flex w-max items-center py-1 will-change-transform">
            {[0, 1].map((dupIndex) => (
              <ul
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {portfolio.toolkitShowcase.skills.map((skill, idx) => (
                  <li
                    key={`${dupIndex}-${skill.id}-${idx}`}
                    className="text-fg flex items-center gap-2.5 opacity-80 transition-opacity hover:opacity-100"
                  >
                    <SkillVectorIcon
                      id={skill.id}
                      className="h-6 w-6 shrink-0"
                    />
                    <span className="font-sans text-base font-semibold tracking-tight whitespace-nowrap sm:text-lg">
                      {skill.name}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
