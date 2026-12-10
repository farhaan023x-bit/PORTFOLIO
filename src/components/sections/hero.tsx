"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, User } from "lucide-react";
import { portfolio, type FloatingSkill } from "@/data/portfolio";
import { useToast } from "@/components/layout/providers";
import { SkillVectorIcon } from "@/components/ui/skill-icon";
import { PortraitShader } from "@/components/ui/portrait-shader";
import { ResumeModal } from "@/components/ui/resume-modal";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

function getEyebrowWordTokens(text: string) {
  let offset = 0;
  return text.split(" ").map((word) => {
    const startIndex = offset;
    offset += word.length + 1;
    return { word, startIndex };
  });
}

interface HeroProps {
  resumeAvailable: boolean;
  portraitSrc: string | null;
}

function DraggableFloatingSkill({
  skill,
  prefersReduced,
}: {
  skill: FloatingSkill;
  prefersReduced: boolean;
}) {
  const [isDragging, setIsDragging] = useState(false);

  const riseStyle: CSSProperties = {
    ["--x-mobile" as string]: `${Math.min(skill.xPercent, 4)}%`,
    ["--x-desktop" as string]: `${skill.xPercent}%`,
    top: prefersReduced ? `${skill.reducedTopPercent}%` : 0,
    ["--size-desktop" as string]: `${skill.sizePx}px`,
    zIndex: isDragging ? 45 : 25,
    animationPlayState: isDragging ? "paused" : "running",
    ["--tilt" as string]: `${skill.tiltDeg}deg`,
    ["--sway" as string]: `${skill.swayPx}px`,
    ["--rise-dur" as string]: `${skill.durationSec}s`,
    ["--rise-delay" as string]: `${skill.delaySec}s`,
  };

  const sidePositionClass =
    skill.side === "left"
      ? "left-[var(--x-mobile)] md:left-[var(--x-desktop)]"
      : "right-[var(--x-mobile)] md:right-[var(--x-desktop)]";

  const mobileVisibilityClass = skill.xPercent > 12 ? "hidden md:block" : "";

  return (
    <div
      style={riseStyle}
      className={`pointer-events-none absolute h-[68px] w-[68px] will-change-transform sm:h-[84px] sm:w-[84px] md:h-[var(--size-desktop)] md:w-[var(--size-desktop)] ${sidePositionClass} ${mobileVisibilityClass} ${
        prefersReduced ? "" : "animate-skill-rise"
      }`}
    >
      <motion.div
        drag
        dragSnapToOrigin
        dragElastic={0.65}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
        whileHover={{ scale: 1.07 }}
        whileDrag={{ scale: 1.12, rotate: 0 }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        aria-label={`${skill.name} (${skill.category}) — drag to move`}
        className="pointer-events-auto flex h-full w-full cursor-grab touch-none flex-col items-center justify-center gap-1 rounded-[12px] border border-[#FFFCFB]/25 bg-[#121212]/80 p-1.5 text-center text-[#FFFCFB] shadow-[0_20px_45px_rgba(0,0,0,0.42)] backdrop-blur-md transition-colors select-none hover:border-[#FFFCFB]/60 active:cursor-grabbing md:gap-2 md:p-3"
      >
        <span style={{ color: skill.accent }} className="pointer-events-none">
          <SkillVectorIcon
            id={skill.id}
            className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 lg:h-10 lg:w-10"
          />
        </span>
        <div className="pointer-events-none">
          <p className="font-sans text-[9px] font-semibold tracking-wide uppercase sm:text-[10px] md:text-[11px]">
            {skill.name}
          </p>
          <p className="hidden font-mono text-[9px] tracking-[0.12em] text-[#FFFCFB]/60 uppercase md:block">
            {skill.category}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero({ resumeAvailable, portraitSrc }: HeroProps) {
  const { showToast } = useToast();
  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introCurtainsDone, setIntroCurtainsDone] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const portraitParallax = useTransform(scrollY, [0, 900], [0, 64]);
  const textParallax = useTransform(scrollY, [0, 900], [0, 40]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      showToast(portfolio.contact.copiedToast);
    } catch {
      showToast(portfolio.contact.email);
    }
  };

  const enableParallax = canHover && !prefersReduced;

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="Introduction"
      className="relative z-0 flex min-h-dvh flex-col justify-between overflow-hidden bg-gradient-to-b from-[#547D9E] via-[#6B95B7] to-[#5883A5] px-4 pt-24 pb-6 text-[#FFFCFB] sm:px-6 sm:pb-7 md:sticky md:top-0 md:h-dvh lg:px-8"
    >
      {/* Subtle studio sky highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(255,252,251,0.22),transparent_58%)]"
      />

      {/* Centered Portrait + Gen Studio WebGL Mouse Shader + Subtle Scroll Parallax */}
      <motion.div
        style={enableParallax ? { y: portraitParallax } : undefined}
        className="pointer-events-none absolute inset-x-0 top-16 bottom-0 z-10 flex items-end justify-center will-change-transform sm:top-20"
      >
        {portraitSrc ? (
          <div className="relative h-full w-full max-w-[540px] sm:max-w-[660px]">
            <Image
              src={portraitSrc}
              alt={portfolio.hero.portrait.alt}
              fill
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 660px"
              className="object-contain object-bottom drop-shadow-[0_24px_48px_rgba(18,18,18,0.45)]"
            />
            <PortraitShader src={portraitSrc} containerRef={heroRef} />
          </div>
        ) : (
          <div className="relative flex h-[78dvh] w-[82vw] max-w-[440px] flex-col items-center justify-end overflow-hidden rounded-t-[220px] bg-gradient-to-b from-[#121212]/10 via-[#121212]/25 to-[#121212]/70">
            <User
              className="mb-44 h-36 w-36 text-[#FFFCFB]/25 sm:mb-52 sm:h-44 sm:w-44"
              strokeWidth={1.05}
              aria-hidden="true"
            />
          </div>
        )}
      </motion.div>

      {/* Bottom dark gradient scrim for crisp white typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[48dvh] bg-gradient-to-t from-[#121212]/80 via-[#121212]/35 to-transparent"
      />

      {/* Scattered, Rising, Draggable Skill Cards (Mobile compact edges + Desktop full) */}
      <div
        aria-label="Interactive floating skills"
        className="pointer-events-none absolute inset-0 z-25 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
      >
        {portfolio.hero.scatteredSkills.map((skill) => (
          <DraggableFloatingSkill
            key={skill.id}
            skill={skill}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>

      {/* Gen Studio Page-Load Asymmetric Split-Red Curtains */}
      {!prefersReduced && !introCurtainsDone ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[28] overflow-hidden"
        >
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "-105%" }}
            transition={{
              delay: 1.22,
              duration: 0.56,
              ease: CURTAIN_EASE,
            }}
            className="bg-accent absolute inset-y-0 left-0 w-[calc(50%+1px)] will-change-transform"
          />
          <motion.div
            initial={{ y: "0%" }}
            animate={{ y: "-105%" }}
            transition={{
              delay: 1.36,
              duration: 0.62,
              ease: CURTAIN_EASE,
            }}
            onAnimationComplete={() => setIntroCurtainsDone(true)}
            className="bg-accent absolute inset-y-0 right-0 w-1/2 will-change-transform"
          />
        </div>
      ) : null}

      {/* Top spacer for floating pill navbar */}
      <div className="h-14 shrink-0" aria-hidden="true" />

      {/* Top Recruiter Availability Pill (top-left open sky on desktop, centered below navbar on mobile) */}
      <div className="relative z-30 flex justify-center pt-1.5 md:pointer-events-none md:absolute md:top-6 md:left-8 md:justify-start md:pt-0 lg:left-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.52,
            duration: 0.48,
            ease: EDITORIAL_EASE,
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#FFFCFB]/25 bg-[#121212]/55 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[#FFFCFB] uppercase shadow-sm backdrop-blur-md sm:text-[11px]"
        >
          <span
            className="bg-accent h-2 w-2 shrink-0 rounded-full"
            aria-hidden="true"
          />
          <span>OPEN TO INTERNSHIPS · RANCHI, INDIA</span>
        </motion.div>
      </div>

      {/* Center-Bottom Editorial Typography Overlay */}
      <motion.div
        style={enableParallax ? { y: textParallax } : undefined}
        className="pointer-events-none relative z-30 mx-auto mt-auto flex w-full max-w-4xl flex-col items-center pt-8 pb-3 text-center will-change-transform sm:pt-16 sm:pb-4"
      >
        <motion.p
          initial={prefersReduced ? false : { y: 96 }}
          animate={{ y: 0 }}
          transition={{
            delay: 0.68,
            duration: 0.84,
            ease: EDITORIAL_EASE,
          }}
          className="font-serif text-xl tracking-normal text-[#FFFCFB] uppercase drop-shadow-sm will-change-transform sm:text-[30px]"
        >
          {getEyebrowWordTokens(portfolio.hero.eyebrow).map(
            ({ word, startIndex }, wordIdx, arr) => (
              <span key={`${word}-${wordIdx}`}>
                <span className="inline-block whitespace-nowrap">
                  {word.split("").map((char, charIdx) => (
                    <motion.span
                      key={`${char}-${startIndex + charIdx}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.24 + (startIndex + charIdx) * 0.032,
                        duration: 0.46,
                        ease: EDITORIAL_EASE,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                {wordIdx < arr.length - 1 ? " " : null}
              </span>
            )
          )}
        </motion.p>

        <h1 className="text-hero-statement mt-2 font-serif font-normal text-[#FFFCFB] uppercase italic drop-shadow-[0_6px_28px_rgba(0,0,0,0.55)]">
          {portfolio.hero.headline.split(" ").map((word, idx, arr) => (
            <span key={`${word}-${idx}`}>
              <motion.span
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 1.48 + idx * 0.036,
                  duration: 0.56,
                  ease: EDITORIAL_EASE,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
              {idx < arr.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.68,
            duration: 0.52,
            ease: EDITORIAL_EASE,
          }}
          className="mt-2.5 font-sans text-[9.5px] font-medium tracking-[0.16em] text-[#FFFCFB]/95 uppercase sm:mt-3 sm:text-xs sm:tracking-[0.24em]"
        >
          {portfolio.hero.tagline}
        </motion.p>

        {/* Primary Red Accent CTA */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.76,
            duration: 0.5,
            ease: EDITORIAL_EASE,
          }}
          className="pointer-events-auto mt-3.5 sm:mt-4"
        >
          <a
            href="#projects"
            className="bg-accent text-accent-fg inline-flex min-h-11 items-center gap-2 rounded-full px-7 font-sans text-xs font-semibold tracking-[0.16em] uppercase shadow-[0_12px_30px_rgba(233,40,31,0.42)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>VIEW PROJECTS</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom Anchors: Left "SCROLL TO EXPLORE ——", Right uniform 44px quick links */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.82,
          duration: 0.5,
          ease: EDITORIAL_EASE,
        }}
        className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-center pt-1 text-[11px] font-semibold tracking-[0.16em] text-[#FFFCFB] uppercase sm:justify-between sm:gap-4 sm:pt-2 sm:text-xs"
      >
        <a
          href="#intro"
          className="hidden min-h-11 min-w-11 items-center gap-3 px-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] transition-opacity hover:opacity-80 sm:inline-flex"
        >
          <span>{portfolio.hero.scrollHint}</span>
          <span aria-hidden="true" className="h-px w-12 bg-[#FFFCFB]/80" />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end sm:gap-2.5">
          <a
            href="#projects"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#FFFCFB]/20 bg-[#121212]/40 px-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#FFFCFB] uppercase backdrop-blur-sm transition-colors hover:border-[#FFFCFB]/55 hover:bg-[#121212]/65 sm:text-xs"
          >
            WORK
          </a>
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-[#FFFCFB]/20 bg-[#121212]/40 px-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#FFFCFB] uppercase backdrop-blur-sm transition-colors hover:border-[#FFFCFB]/55 hover:bg-[#121212]/65 sm:text-xs"
          >
            RESUME
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-[#FFFCFB]/20 bg-[#121212]/40 px-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] text-[#FFFCFB] uppercase backdrop-blur-sm transition-colors hover:border-[#FFFCFB]/55 hover:bg-[#121212]/65 sm:text-xs"
          >
            COPY EMAIL
          </button>
        </div>
      </motion.div>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeAvailable={resumeAvailable}
      />
    </section>
  );
}
