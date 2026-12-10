"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type PanInfo,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronsRight,
  Copy,
  Mail,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useToast } from "@/components/layout/providers";
import { SkillVectorIcon } from "@/components/ui/skill-icon";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

const THUMB_SIZE = 44;
const TRACK_PADDING = 6;

function SlideToEmail() {
  const prefersReduced = useSafeReducedMotion();
  const { showToast } = useToast();

  const trackRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [maxDragPx, setMaxDragPx] = useState(284);
  const [sent, setSent] = useState(false);

  const x = useMotionValue(0);
  const maxDragMv = useMotionValue(284);
  const fillWidth = useTransform([x, maxDragMv], ([val, limit]) => {
    const v = val as number;
    const max = limit as number;
    return Math.max(THUMB_SIZE, Math.min(max + THUMB_SIZE, v + THUMB_SIZE));
  });
  const promptOpacity = useTransform([x, maxDragMv], ([val, limit]) => {
    const v = val as number;
    const max = Math.max(40, (limit as number) * 0.48);
    return Math.max(0, Math.min(1, 1 - v / max));
  });
  const targetScale = useTransform([x, maxDragMv], ([val, limit]) => {
    const v = val as number;
    const start = Math.max(40, (limit as number) * 0.6);
    const end = Math.max(60, limit as number);
    const t = Math.max(0, Math.min(1, (v - start) / Math.max(1, end - start)));
    return 1 + t * 0.12;
  });

  useEffect(() => {
    const updateBounds = () => {
      if (!trackRef.current) return;
      const available =
        trackRef.current.clientWidth - TRACK_PADDING * 2 - THUMB_SIZE;
      if (available > 0) {
        setMaxDragPx(available);
        maxDragMv.set(available);
      }
    };

    updateBounds();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateBounds);
      return () => window.removeEventListener("resize", updateBounds);
    }

    const observer = new ResizeObserver(updateBounds);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [maxDragMv]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const emailSubject = encodeURIComponent("Internship / Project Inquiry");
  const mailtoUrl = `mailto:${portfolio.contact.email}?subject=${emailSubject}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    portfolio.contact.email
  )}&su=${emailSubject}`;

  const handleCopyOnly = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      showToast(portfolio.contact.copiedToast);
    } catch {
      showToast(portfolio.contact.email);
    }
  };

  const triggerEmailSend = async () => {
    if (sent) return;
    setSent(true);

    animate(x, maxDragPx, {
      duration: prefersReduced ? 0 : 0.24,
      ease: EDITORIAL_EASE,
    });

    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      showToast(`Email copied · Opening mail client`);
    } catch {
      showToast(`Email: ${portfolio.contact.email}`);
    }

    window.location.assign(mailtoUrl);

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      setSent(false);
      animate(x, 0, {
        type: "spring",
        stiffness: 320,
        damping: 28,
      });
    }, 3200);
  };

  const handleDragStart = () => {
    didDragRef.current = true;
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const currentX = x.get();
    const threshold = maxDragPx * 0.72;

    if (currentX >= threshold || info.velocity.x > 650) {
      void triggerEmailSend();
    } else {
      animate(x, 0, {
        type: "spring",
        stiffness: 360,
        damping: 28,
      });
    }

    setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={trackRef}
        className="border-border bg-inverted-bg relative flex h-14 w-[min(88vw,340px)] items-center overflow-hidden rounded-full border p-1.5 shadow-xl select-none"
      >
        {/* Dynamic Crimson Fill Trail Behind Thumb */}
        <motion.div
          aria-hidden="true"
          style={{ width: fillWidth }}
          className="bg-accent/90 pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 rounded-full"
        />

        {/* Center Shimmer Prompt */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: sent ? 0 : promptOpacity }}
          className="text-inverted-fg/80 pointer-events-none absolute inset-0 flex items-center justify-center gap-1.5 pl-9 font-sans text-[11px] font-semibold tracking-[0.16em] uppercase"
        >
          <span>SLIDE TO SEND EMAIL</span>
          <ChevronsRight
            className={`h-3.5 w-3.5 ${prefersReduced ? "" : "animate-pulse"}`}
          />
        </motion.div>

        {/* Sent Confirmation Label */}
        {sent ? (
          <span
            role="status"
            className="text-accent-fg pointer-events-none relative z-10 mx-auto pr-8 font-sans text-[11px] font-semibold tracking-[0.16em] uppercase"
          >
            COPIED · OPENING MAIL
          </span>
        ) : null}

        {/* Draggable Thumb Button (also activates via click or Enter/Space for keyboard accessibility) */}
        <motion.button
          type="button"
          drag={sent || prefersReduced ? false : "x"}
          dragConstraints={{ left: 0, right: maxDragPx }}
          dragElastic={0.04}
          dragMomentum={false}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onClick={() => {
            if (!didDragRef.current && !sent) {
              void triggerEmailSend();
            }
          }}
          whileHover={sent ? undefined : { scale: 1.04 }}
          whileTap={sent ? undefined : { scale: 0.96 }}
          style={{ x }}
          aria-label={`Slide or press Enter to send email to ${portfolio.contact.email}`}
          className="bg-accent text-accent-fg relative z-20 inline-flex h-11 w-11 shrink-0 cursor-grab items-center justify-center rounded-full shadow-md active:cursor-grabbing"
        >
          {sent ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          )}
        </motion.button>

        {/* Right Endpoint Icon */}
        {!sent ? (
          <motion.span
            aria-hidden="true"
            style={{ scale: targetScale }}
            className="border-inverted-fg/20 text-inverted-fg/55 pointer-events-none absolute right-1.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-dashed"
          >
            <Mail className="h-4 w-4" />
          </motion.span>
        ) : null}
      </div>

      <div className="text-fg-muted flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-[0.04em]">
        <a href={mailtoUrl} className="hover:text-fg transition-colors">
          {portfolio.contact.email}
        </a>

        <button
          type="button"
          onClick={handleCopyOnly}
          aria-label="Copy email address"
          className="hover:text-fg inline-flex cursor-pointer items-center gap-1 transition-colors"
        >
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Copy</span>
        </button>

        <span aria-hidden="true" className="opacity-35">
          ·
        </span>

        <a
          href={gmailComposeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-fg inline-flex items-center gap-1 transition-colors"
        >
          <span>Open in Gmail</span>
          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

const HEADLINE_LINES = [
  { text: "LET'S BUILD", accent: false, offset: 0 },
  { text: "SOMETHING!", accent: true, offset: 12 },
];

export function ContactSection() {
  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();
  const enableScrollFX = canHover && !prefersReduced;

  const headingRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.1 });
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.95", "center 0.55"],
  });
  const headingScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg relative z-20 pt-14 sm:pt-24"
    >
      {/* Centered Animated Contact Header: "LET'S BUILD SOMETHING!" */}
      <div ref={headingRef} className="mx-auto max-w-[1280px] px-6 pb-8">
        <div className="flex flex-col items-center gap-7">
          <motion.h2
            id="contact-heading"
            style={enableScrollFX ? { scale: headingScale } : undefined}
            className="text-fg max-w-[820px] px-3 text-center font-serif text-[42px] leading-[0.98] font-normal tracking-[-0.02em] uppercase italic will-change-transform sm:text-[72px] sm:leading-[1.02] lg:text-[92px] xl:text-[110px]"
          >
            {HEADLINE_LINES.map((line, lineIdx) => {
              let runningOffset = line.offset;
              const words = line.text.split(" ");
              return (
                <span
                  key={line.text}
                  className={`block ${line.accent ? "text-accent" : "text-fg"}`}
                >
                  {words.map((word, wordIdx) => {
                    const wordStart = runningOffset;
                    runningOffset += word.length + 1;
                    return (
                      <span key={`${lineIdx}-${word}-${wordIdx}`}>
                        <span className="inline-block whitespace-nowrap">
                          {word.split("").map((char, charIdx) =>
                            prefersReduced ? (
                              <span key={`${char}-${wordStart + charIdx}`}>
                                {char}
                              </span>
                            ) : (
                              <span
                                key={`${char}-${wordStart + charIdx}`}
                                className="-mx-[0.04em] -my-[0.06em] inline-block overflow-hidden px-[0.04em] py-[0.06em] align-bottom"
                              >
                                <motion.span
                                  initial={{ y: "105%", opacity: 0, rotate: 3 }}
                                  animate={
                                    isHeadingInView
                                      ? { y: "0%", opacity: 1, rotate: 0 }
                                      : { y: "105%", opacity: 0, rotate: 3 }
                                  }
                                  transition={{
                                    duration: 0.56,
                                    delay: (wordStart + charIdx) * 0.026,
                                    ease: EDITORIAL_EASE,
                                  }}
                                  className="inline-block will-change-transform"
                                >
                                  {char}
                                </motion.span>
                              </span>
                            )
                          )}
                        </span>
                        {wordIdx < words.length - 1 ? " " : null}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </motion.h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EDITORIAL_EASE }}
            className="text-fg-muted max-w-[360px] text-center font-sans text-sm leading-[1.2] font-medium text-balance uppercase sm:text-base"
          >
            {portfolio.contact.description}
          </motion.p>

          {/* Creative Interactive Slide-to-Email Control */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
            className="pt-1"
          >
            <SlideToEmail />
          </motion.div>
        </div>
      </div>

      {/* Gen Studio Edge-to-Edge Footer Marquee Strip (Skills replacing images) */}
      <div
        aria-label="Technical skills marquee"
        className="marquee-wrapper relative w-full overflow-x-clip"
      >
        <div className="animate-marquee flex w-max items-center will-change-transform">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center"
            >
              {portfolio.toolkitShowcase.skills.map((skill, idx) => (
                <li
                  key={`${dupIndex}-${skill.id}-${idx}`}
                  className="border-border bg-surface hover:bg-surface-elevated group flex h-[84px] w-[132px] shrink-0 flex-col items-center justify-center gap-2 border-y border-r px-3 transition-colors duration-300 sm:h-[108px] sm:w-[164px] sm:gap-2.5"
                >
                  <SkillVectorIcon
                    id={skill.id}
                    className="text-fg-muted group-hover:text-accent h-6 w-6 shrink-0 transition-colors duration-300 sm:h-7 sm:w-7"
                  />
                  <span className="text-fg font-sans text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase sm:text-xs">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
