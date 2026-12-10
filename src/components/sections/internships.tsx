"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Award,
  CheckCircle2,
  Expand,
  FileBadge2,
  Globe,
  Sparkles,
  X,
} from "lucide-react";
import { portfolio, type InternshipShowcaseItem } from "@/data/portfolio";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

interface InternshipsSectionProps {
  certificateImages: Record<string, boolean>;
}

const CERT_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2Y1ZjJmMCIvPjwvc3ZnPg==";

function InternshipCurtainCard({
  item,
  hasImage,
  onInspect,
  enableParallax,
  prefersReduced,
}: {
  item: InternshipShowcaseItem;
  hasImage: boolean;
  onInspect: (item: InternshipShowcaseItem, trigger: HTMLButtonElement) => void;
  enableParallax: boolean;
  prefersReduced: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "0%"]);

  const titleChars = item.organization.split("");

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  return (
    <article
      ref={cardRef}
      style={{ backgroundColor: item.bgColor }}
      className="relative h-dvh min-h-[680px] w-full overflow-clip text-[#FFFCFB]"
    >
      {/* Background parallax glow layer (-10% top, 110% height, matching Gen Studio) */}
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: bgParallaxY } : undefined}
        className="pointer-events-none absolute inset-x-0 -top-[10%] h-[110%] will-change-transform"
      >
        <div
          className="absolute top-1/4 -left-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: item.accentColor }}
        />
        <div
          className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: item.accentColor }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.09]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`intern-grid-${item.id}`}
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#FFFCFB"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill={`url(#intern-grid-${item.id})`}
          />
        </svg>
      </motion.div>

      {/* Gen Studio 0.11 subtle grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.11]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
          backgroundSize: "100px 100px",
        }}
      />

      {/* Gen Studio Sticky-Curtain Track: 300dvh centered at -100dvh so inner 100dvh pins at y=0 */}
      <div className="relative -top-[100dvh] z-[2] h-[300dvh] w-full">
        <div className="sticky top-0 flex h-dvh min-h-[680px] w-full flex-col justify-between p-6 pt-24 sm:p-8 sm:pt-28">
          {/* Center Column: Icon + Organization Serif Title + Flippable Certificate */}
          <div className="my-auto flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="inline-flex h-8 w-8 items-center justify-center text-[#FFFCFB]/90">
                {item.id === "iit-ropar" ? (
                  <Globe
                    className="h-7 w-7"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                ) : (
                  <Sparkles
                    className="h-7 w-7"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                )}
              </span>

              <h3 className="font-serif text-[34px] leading-[1.05] font-normal tracking-normal text-[#FFFCFB] uppercase sm:text-[42px] xl:text-[48px]">
                {titleChars.map((char, idx) =>
                  prefersReduced ? (
                    <span key={`${item.id}-${char}-${idx}`}>
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ) : (
                    <motion.span
                      key={`${item.id}-${char}-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.03 * idx,
                        ease: EDITORIAL_EASE,
                      }}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  )
                )}
              </h3>

              <p className="font-mono text-xs tracking-[0.18em] text-[#FFFCFB]/80 uppercase">
                {item.role} · {item.duration}
              </p>
            </div>

            {/* Centered 3D Flippable Certificate Frame + Independent Zoom Button */}
            <div
              style={{
                width: "min(90vw, 560px, calc(50dvh * 1.41))",
                aspectRatio: "1.41 / 1",
              }}
              className="relative"
            >
              <div
                role="button"
                tabIndex={0}
                aria-pressed={isFlipped}
                aria-label={
                  isFlipped
                    ? `Flip ${item.organization} internship details back to certificate`
                    : `Click ${item.organization} certificate to flip and read internship details`
                }
                onClick={toggleFlip}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleFlip();
                  }
                }}
                className="h-full w-full cursor-pointer [perspective:1200px]"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.6,
                    ease: EDITORIAL_EASE,
                  }}
                  className="relative h-full w-full [transform-style:preserve-3d]"
                >
                  {/* FRONT FACE: Certificate Image or Framed Credential */}
                  <div className="absolute inset-0 overflow-hidden rounded-[6px] border border-[#FFFCFB]/25 bg-[#FFFCFB] text-[#121212] shadow-[0_24px_60px_rgba(0,0,0,0.45)] [backface-visibility:hidden]">
                    {hasImage ? (
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        width={1024}
                        height={726}
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={CERT_BLUR_DATA_URL}
                        sizes="(max-width: 640px) 90vw, 560px"
                        className="h-full w-full bg-[#FFFCFB] object-contain"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between border-[8px] border-[#F2EFEA] bg-[#FFFCFB] p-5 text-left sm:p-7">
                        <div className="flex items-center justify-between border-b border-[#121212]/15 pb-3">
                          <span
                            className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase"
                            style={{ color: item.accentColor }}
                          >
                            CERTIFICATE OF INTERNSHIP
                          </span>
                          <Award
                            className="h-4 w-4 text-[#121212]/60"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="my-auto py-2">
                          <p className="font-mono text-[10px] tracking-[0.14em] text-[#121212]/55 uppercase">
                            Awarded to Farhan Iqbal Hussain
                          </p>
                          <p className="mt-1.5 font-serif text-2xl leading-tight text-[#121212] italic sm:text-3xl">
                            {item.role}
                          </p>
                          <p className="mt-1 font-sans text-xs font-semibold tracking-[0.12em] text-[#121212]/75 uppercase">
                            {item.organization}
                          </p>
                        </div>

                        <div className="border-t border-[#121212]/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#121212]/60 uppercase">
                          {item.programTag} · {item.duration}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* BACK FACE: Internship Role & Summary Details */}
                  <div
                    data-lenis-prevent
                    className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col justify-between overflow-y-auto overscroll-contain rounded-[6px] border border-[#FFFCFB]/25 bg-[#FFFCFB] p-5 text-left text-[#121212] shadow-[0_24px_60px_rgba(0,0,0,0.45)] [backface-visibility:hidden] sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-[#121212]/15 pb-3">
                      <div>
                        <p
                          className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase"
                          style={{ color: item.accentColor }}
                        >
                          ROLE &amp; SUMMARY · {item.organization}
                        </p>
                        <h4 className="mt-1 font-serif text-xl leading-tight text-[#111111] italic sm:text-2xl">
                          {item.role}
                        </h4>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#121212]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-[#121212]/70 uppercase">
                        {item.duration}
                      </span>
                    </div>

                    <div className="my-auto space-y-3 py-2">
                      <p className="font-sans text-xs leading-relaxed text-[#3A3A3A] sm:text-sm">
                        {item.description}
                      </p>

                      <ul className="space-y-1.5">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 font-sans text-xs font-medium text-[#111111]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              style={{ color: item.accentColor }}
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#121212]/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#121212]/60 uppercase">
                      {item.programTag} · {item.duration}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Zoom Symbol Button (opens full certificate lightbox) */}
              <button
                type="button"
                onClick={(event) => onInspect(item, event.currentTarget)}
                aria-label={`Zoom ${item.organization} certificate`}
                className="hover:bg-accent hover:text-accent-fg absolute right-3 bottom-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#121212]/85 text-[#FFFCFB] shadow-lg backdrop-blur-sm transition-all hover:scale-105"
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom 3-Column Metadata Bar (exact Gen Studio layout) */}
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-2 pt-3 font-sans text-[11px] leading-none font-semibold tracking-[0.14em] text-[#FFFCFB]/90 uppercase sm:grid-cols-3 sm:gap-3 sm:text-xs">
            <span className="text-left">ROLE · {item.role}</span>
            <span className="sm:text-center">{item.duration}</span>
            <span className="sm:text-right">{item.organization}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function InternshipsSection({
  certificateImages,
}: InternshipsSectionProps) {
  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();
  const enableParallax = canHover && !prefersReduced;

  const [selectedItem, setSelectedItem] =
    useState<InternshipShowcaseItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (
    item: InternshipShowcaseItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
    lastTriggerRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!selectedItem) return;

    document.documentElement.classList.add("overflow-hidden");
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedItem(null);
        lastTriggerRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus({ preventScroll: true });
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  const headingChars = portfolio.internships.heading.split("");

  return (
    <section
      id="internships"
      aria-labelledby="internships-heading"
      className="pt-12 sm:pt-20"
    >
      {/* Gen Studio Header Block ("FEATURED / INTERNSHIPS / EXPERIENCE" + 3-part metadata strip) */}
      <div className="mx-auto max-w-[1440px] px-6 pb-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:items-stretch sm:px-6">
            <span className="text-accent font-serif text-[22px] leading-[1.2] font-normal uppercase sm:self-start xl:text-[24px]">
              {portfolio.internships.topTag}
            </span>

            <h2
              id="internships-heading"
              className="text-fg px-3 text-center font-serif text-[52px] leading-[1.08] font-normal tracking-[-0.02em] uppercase italic sm:text-[96px] lg:text-[120px] xl:text-[140px]"
            >
              {headingChars.map((char, idx) =>
                prefersReduced ? (
                  <span key={`${char}-${idx}`}>{char}</span>
                ) : (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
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

            <span className="text-accent font-serif text-[22px] leading-[1.2] font-normal uppercase sm:self-end xl:text-[24px]">
              {portfolio.internships.bottomTag}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-6 md:gap-12">
            <span className="text-fg-muted font-sans text-xs leading-none font-semibold uppercase md:col-span-1">
              {portfolio.internships.label}
            </span>

            <p className="text-fg-muted mx-auto max-w-[340px] text-center font-sans text-sm leading-[1.1] font-medium uppercase sm:text-base md:col-span-4">
              {portfolio.internships.subtitle}
            </p>

            <span className="text-fg-muted font-sans text-xs leading-none font-semibold uppercase md:col-span-1 md:text-right">
              {portfolio.internships.rightTag}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Gen Studio Stacked Full-Bleed Sticky-Curtain Internship Cards */}
      <div className="flex w-full flex-col gap-0">
        {portfolio.internships.items.map((item) => (
          <InternshipCurtainCard
            key={item.id}
            item={item}
            hasImage={Boolean(certificateImages[item.id])}
            onInspect={openModal}
            enableParallax={enableParallax}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>

      {/* Certificate Zoom Lightbox Modal */}
      <AnimatePresence>
        {selectedItem ? (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeModal();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-[#121212]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="internship-cert-title"
              initial={
                prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 10 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.22,
                ease: EDITORIAL_EASE,
              }}
              className="border-border bg-surface text-fg relative w-full max-w-2xl rounded-[24px] border p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                    Internship · {selectedItem.organization} ·{" "}
                    {selectedItem.duration}
                  </p>
                  <h3
                    id="internship-cert-title"
                    className="mt-1.5 font-serif text-2xl italic sm:text-3xl"
                  >
                    {selectedItem.role}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="border-border bg-bg text-fg hover:border-border-strong inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="border-border bg-bg mt-5 overflow-hidden rounded-[16px] border">
                {certificateImages[selectedItem.id] ? (
                  <Image
                    src={selectedItem.image}
                    alt={selectedItem.imageAlt}
                    width={1200}
                    height={900}
                    placeholder="blur"
                    blurDataURL={CERT_BLUR_DATA_URL}
                    className="max-h-[65dvh] w-full object-contain"
                  />
                ) : (
                  <div className="flex min-h-60 flex-col items-center justify-center p-8 text-center">
                    <FileBadge2
                      className="text-accent h-10 w-10"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-serif text-2xl italic">
                      {selectedItem.role} — {selectedItem.organization}
                    </p>
                    <p className="text-fg-muted mt-2 max-w-md text-sm">
                      Add your certificate scan at{" "}
                      <code className="text-fg font-mono text-xs">
                        /public{selectedItem.image}
                      </code>{" "}
                      to display the full credential image here.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
