"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Award, Database, Expand, FileBadge2, Trophy, X } from "lucide-react";
import { portfolio, type CertificateItem } from "@/data/portfolio";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

interface HonorsSectionProps {
  certificateImages: Record<string, boolean>;
}

const CERT_BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjU2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjU2MCIgZmlsbD0iIzE2MTYxNCIvPjwvc3ZnPg==";

function AchievementSlide({
  cert,
  hasImage,
  enableParallax,
  prefersReduced,
  onInspect,
}: {
  cert: CertificateItem;
  hasImage: boolean;
  enableParallax: boolean;
  prefersReduced: boolean;
  onInspect: (cert: CertificateItem, trigger: HTMLButtonElement) => void;
}) {
  const slideRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: slideRef,
    offset: ["start end", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "0%"]);

  return (
    <article
      ref={slideRef}
      style={{ backgroundColor: cert.bgColor }}
      className={
        prefersReduced
          ? "relative w-full overflow-hidden text-[#FFFCFB]"
          : "relative w-full text-[#FFFCFB] lg:h-dvh lg:min-h-[680px] lg:overflow-clip"
      }
    >
      {/* Gen Studio sticky wipe track: 300dvh centered at -100dvh inside a 100dvh overflow-clip mask */}
      <div
        className={
          prefersReduced
            ? "relative w-full"
            : "relative w-full lg:absolute lg:inset-x-0 lg:-top-[100dvh] lg:h-[300dvh]"
        }
      >
        <div
          style={{ backgroundColor: cert.bgColor }}
          className={
            prefersReduced
              ? "relative flex w-full flex-col justify-between overflow-hidden px-5 pt-16 pb-10 sm:px-8"
              : "relative flex w-full flex-col justify-between overflow-hidden px-5 pt-16 pb-10 sm:px-8 lg:sticky lg:top-0 lg:h-dvh lg:min-h-[680px] lg:pt-28 lg:pb-8"
          }
        >
          {/* Colorful background parallax glow + subtle architectural grid */}
          <motion.div
            aria-hidden="true"
            style={enableParallax ? { y: bgParallaxY } : undefined}
            className="pointer-events-none absolute inset-x-0 -top-[10%] z-0 h-[110%] will-change-transform"
          >
            <div
              className="absolute top-1/4 -left-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
              style={{ backgroundColor: cert.accentColor }}
            />
            <div
              className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: cert.accentColor }}
            />
            <svg
              className="absolute inset-0 h-full w-full opacity-[0.09]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id={`achieve-grid-${cert.id}`}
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
                fill={`url(#achieve-grid-${cert.id})`}
              />
            </svg>
          </motion.div>

          {/* Subtle 0.11 film grain overlay */}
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

          {/* Main 3-Column Gen Studio Reviews Layout */}
          <div className="relative z-[2] mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.65fr)_minmax(0,0.75fr)] lg:gap-6">
            {/* Left Column: Outcome + Accent Headline + Big Stat */}
            <div className="flex flex-col items-center justify-center gap-4 px-2 text-center lg:gap-8 xl:gap-10">
              <span className="font-sans text-xs font-medium tracking-[0.16em] text-[#FFFCFB]/80 uppercase sm:text-sm">
                {cert.leftLabel}
              </span>

              <p className="max-w-[340px] font-serif text-[30px] leading-[1.08] font-normal italic sm:text-[34px] xl:text-[42px]">
                <span style={{ color: cert.highlightColor }}>
                  {cert.leftHighlight}
                </span>{" "}
                <span className="text-[#FFFCFB]">{cert.leftRest}</span>
              </p>

              <div className="flex flex-col items-center gap-2">
                <span
                  className="font-serif text-[38px] leading-[0.88] font-normal uppercase lg:text-[46px] xl:text-[54px]"
                  style={{ color: cert.highlightColor }}
                >
                  {cert.statValue}
                </span>
                <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#FFFCFB]/75 uppercase sm:text-sm">
                  {cert.statLabel}
                </span>
              </div>
            </div>

            {/* Center Column: Certificate Frame Sized to Natural Certificate Proportions (Zero Cropping) */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={(event) => onInspect(cert, event.currentTarget)}
                aria-label={`Inspect ${cert.title}`}
                style={{
                  width: `min(92vw, 660px, calc(58dvh * ${cert.aspectRatio}))`,
                  aspectRatio: `${cert.aspectRatio} / 1`,
                }}
                className="group relative block cursor-pointer overflow-hidden rounded-[6px] border border-[#FFFCFB]/25 bg-[#FFFCFB] text-left text-[#121212] shadow-[0_28px_70px_rgba(0,0,0,0.48)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFCFB]"
              >
                {hasImage ? (
                  <Image
                    src={cert.image}
                    alt={cert.imageAlt}
                    width={1420}
                    height={1000}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={CERT_BLUR_DATA_URL}
                    sizes="(max-width: 768px) 92vw, 660px"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between border-[8px] border-[#F2EFEA] bg-[#FFFCFB] p-6 sm:p-8">
                    <div className="flex items-center justify-between border-b border-[#121212]/15 pb-3.5">
                      <span
                        className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase"
                        style={{ color: cert.bgColor }}
                      >
                        {cert.tag}
                      </span>
                      {cert.id === "martinovation" ? (
                        <Trophy
                          className="h-4 w-4 text-[#121212]/60"
                          aria-hidden="true"
                        />
                      ) : (
                        <Database
                          className="h-4 w-4 text-[#121212]/60"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="my-auto py-3">
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#121212]/55 uppercase">
                        Awarded to Farhan Iqbal Hussain
                      </p>
                      <h3 className="mt-2 font-serif text-2xl leading-[1.12] font-normal text-[#121212] italic sm:text-3xl">
                        {cert.title}
                      </h3>
                      {cert.detail ? (
                        <p className="mt-3 font-sans text-xs leading-relaxed text-[#3A3A3A] sm:text-sm">
                          {cert.detail}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex items-center justify-between border-t border-[#121212]/15 pt-3.5">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#121212]/60 uppercase">
                        {cert.issuerLabel}
                      </span>
                      <span
                        className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
                        style={{ color: cert.bgColor }}
                      >
                        {cert.statValue}
                      </span>
                    </div>
                  </div>
                )}

                <span className="hover:bg-accent hover:text-accent-fg absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#121212]/85 text-[#FFFCFB] shadow-lg backdrop-blur-sm transition-all duration-200 group-hover:scale-105">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Right Column: Recognition Quote + Medallion Badge */}
            <div className="flex flex-col items-center justify-center gap-4 px-2 text-center lg:gap-8 xl:gap-10">
              <span className="font-sans text-xs font-medium tracking-[0.16em] text-[#FFFCFB]/80 uppercase sm:text-sm">
                {cert.rightLabel}
              </span>

              <p className="max-w-[340px] font-serif text-[30px] leading-[1.08] font-normal italic sm:text-[34px] xl:text-[42px]">
                <span style={{ color: cert.highlightColor }}>
                  {cert.rightHighlight}
                </span>{" "}
                <span className="text-[#FFFCFB]">{cert.rightRest}</span>
              </p>

              <div className="flex flex-col items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FFFCFB]/25 bg-[#FFFCFB]/12 font-serif text-lg text-[#FFFCFB] italic backdrop-blur-sm"
                >
                  {cert.id === "martinovation" ? (
                    <Award className="h-5 w-5" />
                  ) : (
                    cert.badgeText
                  )}
                </span>
                <span className="font-sans text-xs font-medium tracking-[0.14em] text-[#FFFCFB]/75 uppercase sm:text-sm">
                  {cert.issuerLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom 3-Column Metadata Bar (Gen Studio slide footer) */}
          <div className="relative z-[2] mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-2 pt-4 font-sans text-[11px] leading-none font-semibold tracking-[0.14em] text-[#FFFCFB]/90 uppercase sm:grid-cols-3 sm:gap-3 sm:text-xs">
            <span className="text-left">AWARD · {cert.tag}</span>
            <span className="sm:text-center">VERIFIED CREDENTIAL</span>
            <span className="sm:text-right">{cert.issuer}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function HonorsSection({ certificateImages }: HonorsSectionProps) {
  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();
  const enableParallax = canHover && !prefersReduced;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  const openLightbox = (cert: CertificateItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedCert(cert);
  };

  const closeLightbox = () => {
    setSelectedCert(null);
    lastTriggerRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!selectedCert) return;

    document.documentElement.classList.add("overflow-hidden");
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedCert(null);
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
  }, [selectedCert]);

  const headingChars = portfolio.honors.heading.split("");

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-bg pt-12 sm:pt-20"
    >
      {/* Gen Studio Reviews-Style Section Header ("REAL WORLD / ACHIEVEMENTS / CREDENTIALS") */}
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
              {portfolio.honors.topTag}
            </span>

            <h2
              id="achievements-heading"
              className="text-fg px-3 text-center font-serif text-[48px] leading-[1.08] font-normal tracking-[-0.02em] uppercase italic sm:text-[90px] lg:text-[116px] xl:text-[136px]"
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
                      delay: 0.03 * idx,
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
              {portfolio.honors.bottomTag}
            </span>
          </div>

          <div className="grid w-full grid-cols-1 items-end gap-4 md:grid-cols-6 md:gap-12">
            <span className="text-fg-muted font-sans text-xs leading-none font-semibold uppercase md:col-span-1">
              {portfolio.honors.label}
            </span>

            <p className="text-fg-muted mx-auto max-w-[340px] text-center font-sans text-sm leading-[1.1] font-medium uppercase sm:text-base md:col-span-4">
              {portfolio.honors.subtitle}
            </p>

            <span className="text-fg-muted font-sans text-xs leading-none font-semibold uppercase md:col-span-1 md:text-right">
              {portfolio.honors.rightTag}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Colorful Gen Studio Sticky-Wipe Achievement Slides */}
      <div className="flex w-full flex-col gap-0">
        {portfolio.honors.certificates.map((cert) => (
          <AchievementSlide
            key={cert.id}
            cert={cert}
            hasImage={Boolean(certificateImages[cert.id])}
            enableParallax={enableParallax}
            prefersReduced={prefersReduced}
            onInspect={openLightbox}
          />
        ))}
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-lightbox-title"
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
              className="border-border bg-surface text-fg relative w-full max-w-3xl rounded-[24px] border p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                    {selectedCert.tag} · {selectedCert.issuer}
                  </p>
                  <h3
                    id="cert-lightbox-title"
                    className="mt-1.5 font-serif text-2xl italic sm:text-3xl"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close certificate preview"
                  className="border-border bg-bg text-fg hover:border-border-strong inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="border-border bg-bg mt-5 overflow-hidden rounded-[16px] border">
                {certificateImages[selectedCert.id] ? (
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.imageAlt}
                    width={1420}
                    height={1000}
                    placeholder="blur"
                    blurDataURL={CERT_BLUR_DATA_URL}
                    className="max-h-[70dvh] w-full object-contain"
                  />
                ) : (
                  <div className="flex min-h-60 flex-col items-center justify-center p-8 text-center">
                    <FileBadge2
                      className="text-accent h-10 w-10"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-serif text-2xl italic">
                      {selectedCert.title}
                    </p>
                    <p className="text-fg-muted mt-2 max-w-md text-sm">
                      Add the certificate image at{" "}
                      <code className="text-fg font-mono text-xs">
                        /public{selectedCert.image}
                      </code>{" "}
                      to display the scanned credential here.
                    </p>
                  </div>
                )}
              </div>

              {selectedCert.detail ? (
                <p className="text-fg-muted mt-4 text-sm">
                  {selectedCert.detail}
                </p>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
