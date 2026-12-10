"use client";

import { motion } from "framer-motion";
import { portfolio, type HighlightSplitCard } from "@/data/portfolio";
import { useToast } from "@/components/layout/providers";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/ui/brand-icons";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

function SocialLogo({ id }: { id: HighlightSplitCard["id"] }) {
  switch (id) {
    case "github":
      return <GitHubIcon className="h-11 w-11" />;
    case "linkedin":
      return <LinkedInIcon className="h-11 w-11" />;
    case "leetcode":
    default:
      return <LeetCodeIcon className="h-11 w-11" />;
  }
}

export function StatementSection() {
  const prefersReduced = useSafeReducedMotion();
  const { showToast } = useToast();

  const accentWords = portfolio.statement.accentLead.split(" ");
  const restWords = portfolio.statement.restLead.split(" ");

  // Gen Studio center-first order: middle card (index 1) enters first, then outer cards
  const cardDelays = [0.24, 0.08, 0.24];

  return (
    <section
      id="intro"
      aria-label="About me introduction"
      className="px-6 pt-36 pb-20 sm:pt-48 sm:pb-28 lg:pt-[220px] lg:pb-36"
    >
      <div className="mx-auto max-w-[1000px]">
        {/* Gen Studio Page 2 Header Block: Eyebrow + 24px gap + Two-tone Statement */}
        <div className="mx-auto max-w-[660px] text-center">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="text-accent font-serif text-[22px] leading-[1.2] font-normal tracking-normal uppercase xl:text-[24px]"
          >
            {portfolio.statement.eyebrow}
          </motion.p>

          <h2 className="mt-6 font-serif text-[36px] leading-[1.12] font-normal tracking-[-0.02em] text-balance sm:text-[46px] lg:text-[52px] xl:text-[60px] xl:leading-[1.15]">
            <span className="text-accent block">
              {accentWords.map((word, idx) =>
                prefersReduced ? (
                  <span key={`a-${word}-${idx}`}>
                    {word}
                    {idx < accentWords.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <motion.span
                    key={`a-${word}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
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
                  <span key={`r-${word}-${idx}`}>
                    {word}
                    {idx < restWords.length - 1 ? " " : ""}
                  </span>
                ) : (
                  <motion.span
                    key={`r-${word}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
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

        {/* 64px gap -> Centered muted DM Sans uppercase subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.48,
            delay: prefersReduced ? 0 : 0.38,
            ease: EDITORIAL_EASE,
          }}
          className="text-fg-muted mx-auto mt-14 max-w-[340px] text-center font-sans text-sm leading-[1.15] font-medium tracking-normal text-balance uppercase sm:mt-16 sm:text-base"
        >
          {portfolio.statement.subtitle}
        </motion.p>

        {/* 64px gap -> Gen Studio 3 Horizontal 50/50 Split Cards (319x124px, sharp corners, 16px gap) */}
        <div className="mx-auto mt-14 grid max-w-[990px] grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-3">
          {portfolio.statement.cards.map((card, index) => {
            const inner = (
              <>
                {/* Left 50%: Crisp social brand logo */}
                <div className="bg-surface text-fg flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <SocialLogo id={card.id} />
                </div>

                {/* Right 50%: Inverted surface transitioning to Gen Studio red on hover */}
                <div className="bg-inverted-bg text-inverted-fg group-hover:bg-accent group-hover:text-accent-fg flex items-center justify-center px-3 py-2 text-center transition-colors duration-300">
                  <h3 className="font-serif text-[22px] leading-none font-normal tracking-normal uppercase xl:text-[24px]">
                    {card.title}
                  </h3>
                </div>
              </>
            );

            return (
              <motion.div
                key={card.id}
                initial={
                  prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.52,
                  delay: prefersReduced ? 0 : (cardDelays[index] ?? 0.16),
                  ease: EDITORIAL_EASE,
                }}
              >
                {card.href ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border-border grid h-[124px] w-full grid-cols-2 overflow-hidden rounded-none border"
                  >
                    {inner}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      showToast("Instagram link will be added soon.")
                    }
                    className="group border-border grid h-[124px] w-full cursor-pointer grid-cols-2 overflow-hidden rounded-none border text-left"
                  >
                    {inner}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
