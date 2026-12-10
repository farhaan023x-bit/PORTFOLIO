"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { portfolio, type SkillRowItem } from "@/data/portfolio";
import { SkillVectorIcon } from "@/components/ui/skill-icon";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

function ScrollRevealWord({
  word,
  progress,
  start,
  end,
  prefersReduced,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  prefersReduced: boolean;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span
      style={prefersReduced ? undefined : { opacity }}
      className="inline-block will-change-[opacity]"
    >
      {word}
    </motion.span>
  );
}

function DraggableSkillTile({
  skill,
  index,
  prefersReduced,
}: {
  skill: SkillRowItem;
  index: number;
  prefersReduced: boolean;
}) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.36,
        delay: prefersReduced ? 0 : Math.min(index * 0.02, 0.25),
        ease: EDITORIAL_EASE,
      }}
      style={{ zIndex: isDragging ? 30 : 1 }}
      className="relative"
    >
      <motion.div
        drag={!prefersReduced}
        dragSnapToOrigin
        dragElastic={0.55}
        dragTransition={{ bounceStiffness: 280, bounceDamping: 20 }}
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        whileDrag={{ scale: 1.07 }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        aria-label={`${skill.name} — drag to move`}
        className={`group border-border bg-surface hover:border-accent hover:bg-accent flex h-full min-h-[52px] items-center justify-center gap-2 rounded-[10px] border px-3 py-2.5 text-center transition-[background-color,border-color,box-shadow] duration-200 select-none hover:shadow-[0_10px_28px_rgba(233,40,31,0.28)] sm:min-h-[58px] sm:px-3.5 dark:hover:shadow-[0_10px_28px_rgba(237,82,74,0.34)] ${
          prefersReduced ? "" : "cursor-grab active:cursor-grabbing"
        } ${
          isDragging
            ? "border-accent bg-accent shadow-[0_14px_34px_rgba(233,40,31,0.34)] dark:shadow-[0_14px_34px_rgba(237,82,74,0.4)]"
            : ""
        }`}
      >
        {skill.icon ? (
          <SkillVectorIcon
            id={skill.icon}
            className={`pointer-events-none h-4 w-4 shrink-0 transition-colors duration-200 sm:h-[18px] sm:w-[18px] ${
              isDragging
                ? "text-accent-fg"
                : "text-fg group-hover:text-accent-fg"
            }`}
          />
        ) : null}
        <span
          className={`pointer-events-none font-sans text-xs leading-snug font-medium transition-colors duration-200 sm:text-sm ${
            isDragging ? "text-accent-fg" : "text-fg group-hover:text-accent-fg"
          }`}
        >
          {skill.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function SkillsSection() {
  const prefersReduced = useSafeReducedMotion();
  const headlineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: headlineRef,
    offset: ["start 0.88", "center 0.42"],
  });

  const statementWords = portfolio.skills.restLead.split(" ");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-bg relative z-20 px-6 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1000px]">
        {/* Gen Studio Creative-Process Header: Red Eyebrow + Two-Tone Scroll Word-Reveal + Micro Caption */}
        <div ref={headlineRef} className="mx-auto max-w-[680px] text-center">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="text-accent font-serif text-[22px] leading-[1.2] font-normal tracking-normal uppercase xl:text-[24px]"
          >
            {portfolio.skills.eyebrow}
          </motion.p>

          <h2
            id="skills-heading"
            className="mt-6 font-serif text-[36px] leading-[1.12] font-normal tracking-[-0.02em] text-balance sm:text-[46px] lg:text-[52px] xl:text-[60px] xl:leading-[1.15]"
          >
            <span className="text-accent block">
              {portfolio.skills.accentLead}
            </span>

            <span className="text-fg block">
              {statementWords.map((word, idx) => {
                const start = idx / statementWords.length;
                const end = Math.min(1, start + 1.6 / statementWords.length);
                return (
                  <span key={`${word}-${idx}`}>
                    <ScrollRevealWord
                      word={word}
                      progress={scrollYProgress}
                      start={start}
                      end={end}
                      prefersReduced={prefersReduced}
                    />
                    {idx < statementWords.length - 1 ? " " : null}
                  </span>
                );
              })}
            </span>
          </h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EDITORIAL_EASE }}
            className="text-fg-muted mx-auto mt-8 max-w-[360px] font-sans text-xs leading-[1.3] font-semibold tracking-[0.06em] uppercase"
          >
            {portfolio.skills.caption}
          </motion.p>
        </div>

        {/* 5-Column Compact Bento Skills Grid (4x5, Draggable with Spring Snap-Back) */}
        <div className="mx-auto mt-10 grid max-w-[940px] auto-rows-fr grid-cols-2 gap-2.5 sm:mt-12 sm:grid-cols-4 sm:gap-3.5 md:grid-cols-5">
          {portfolio.skills.items.map((skill, idx) => (
            <DraggableSkillTile
              key={skill.name}
              skill={skill}
              index={idx}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>

        {/* Centered Pill CTA matching Gen Studio Creative Process footer */}
        <div className="mt-12 flex justify-center sm:mt-14">
          <a
            href={portfolio.skills.ctaHref}
            className="bg-accent text-accent-fg inline-flex min-h-11 items-center justify-center rounded-full px-8 font-sans text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_10px_24px_rgba(233,40,31,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
          >
            {portfolio.skills.ctaLabel}
          </a>
        </div>

        {/* Centered edge-masked compact skills marquee */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EDITORIAL_EASE }}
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
