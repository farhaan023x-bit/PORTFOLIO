"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { portfolio, type ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ProjectCover } from "@/components/ui/project-cover";
import {
  EDITORIAL_EASE,
  useCanHover,
  useSafeReducedMotion,
} from "@/lib/motion";

interface ProjectsSectionProps {
  projectImages: Record<string, boolean>;
}

function BrowserFramePreview({
  project,
  hasImage,
  canHover,
}: {
  project: ProjectItem;
  hasImage: boolean;
  canHover: boolean;
}) {
  return (
    <div
      className={`w-[88%] max-w-[460px] overflow-hidden rounded-[10px] bg-[#FFFFFF] shadow-[0_22px_50px_rgba(0,0,0,0.28)] ${
        canHover
          ? "transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02]"
          : ""
      }`}
    >
      {/* Minimalist browser top bar */}
      <div className="flex items-center justify-between bg-[#EDEDED] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#B5B5B5]" />
          <span className="h-2 w-2 rounded-full bg-[#B5B5B5]" />
          <span className="h-2 w-2 rounded-full bg-[#B5B5B5]" />
        </div>
        {project.liveUrl ? (
          <span className="max-w-[180px] truncate rounded bg-[#FFFFFF]/80 px-2 py-0.5 font-mono text-[9px] text-[#666666]">
            {project.liveUrl.replace(/^https?:\/\//, "")}
          </span>
        ) : (
          <span className="h-2 w-16 rounded-full bg-[#DCDCDC]" />
        )}
      </div>

      {/* Real project screenshot inside browser frame, or clean fallback wireframe */}
      {hasImage && project.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1024}
            height={640}
            unoptimized
            quality={100}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] w-full space-y-2.5 bg-[#FFFFFF] p-4 sm:p-5">
          <div
            className="h-2 w-1/2 rounded-full"
            style={{ backgroundColor: project.tileAccentBar }}
          />
          <div
            className="h-[54%] w-full rounded-[6px]"
            style={{ backgroundColor: project.tileAccentFill }}
          />
          <div className="h-2 w-5/6 rounded-full bg-[#E5E5E5]" />
          <div className="h-2 w-1/2 rounded-full bg-[#E5E5E5]" />
        </div>
      )}
    </div>
  );
}

function ProjectMockupTile({
  project,
  hasImage,
  index,
  onSelect,
  canHover,
  prefersReduced,
}: {
  project: ProjectItem;
  hasImage: boolean;
  index: number;
  onSelect: (project: ProjectItem, trigger: HTMLButtonElement) => void;
  canHover: boolean;
  prefersReduced: boolean;
}) {
  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.5,
        delay: prefersReduced ? 0 : index * 0.08,
        ease: EDITORIAL_EASE,
      }}
      style={{ backgroundColor: project.tileBg }}
      className="group relative flex min-h-[540px] w-full flex-col items-center justify-between overflow-hidden rounded-[16px] p-6 text-center sm:min-h-[600px] sm:p-10 lg:min-h-[640px] lg:p-12"
    >
      {/* Top Row: Optional Winner Badge (Left) + Clear Inspect Cue (Right) */}
      <div className="relative z-10 flex min-h-7 w-full items-start justify-between gap-2">
        <div>
          {project.tileBadge ? (
            <span className="inline-block rounded-full bg-[#F8EDED] px-3.5 py-1 font-sans text-[10px] font-semibold tracking-[0.08em] text-[#C92219] uppercase">
              {project.tileBadge}
            </span>
          ) : null}
        </div>

        <span className="pointer-events-none inline-flex items-center gap-1 rounded-full border border-[#FFFCFB]/25 bg-[#121212]/30 px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-[#FFFCFB]/90 uppercase backdrop-blur-sm transition-colors group-hover:bg-[#121212]/60">
          <span>Click cover for info</span>
        </span>
      </div>

      {/* Centered Project Cover, Title, Tech Line & Optional Live Demo CTA */}
      <div className="my-auto flex w-full flex-col items-center gap-6 py-4 sm:gap-7 sm:py-6">
        <button
          type="button"
          onClick={(event) => onSelect(project, event.currentTarget)}
          aria-label={`Open ${project.title} details`}
          className="flex w-full cursor-pointer flex-col items-center justify-center gap-6 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFFCFB] sm:gap-7"
        >
          <div className="flex w-full items-center justify-center">
            <BrowserFramePreview
              project={project}
              hasImage={hasImage}
              canHover={canHover}
            />
          </div>

          <div className="w-full px-2">
            <h3 className="font-serif text-[26px] leading-tight font-normal tracking-normal text-[#FFFCFB] uppercase sm:text-[30px] lg:text-[34px]">
              {project.shortTitle}
            </h3>
            <p className="mt-1 font-sans text-[10px] font-medium tracking-[0.14em] text-[#FFFCFB]/80 uppercase sm:text-[11px]">
              {project.tileTechLine}
            </p>
            <p className="mx-auto mt-3 line-clamp-2 max-w-[42ch] font-sans text-xs leading-relaxed text-[#FFFCFB]/90 sm:text-[13px]">
              {project.pitch}
            </p>
          </div>
        </button>

        {/* Live Demo & GitHub Repo Actions */}
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#FFFCFB] px-5 font-sans text-[11px] font-semibold tracking-[0.12em] text-[#121212] uppercase shadow-md transition-transform duration-200 hover:scale-[1.03]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#FFFCFB]/45 bg-[#121212]/25 px-4 font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FFFCFB] uppercase backdrop-blur-sm transition-colors duration-200 hover:bg-[#FFFCFB]/15"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.codeLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ projectImages }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const prefersReduced = useSafeReducedMotion();
  const canHover = useCanHover();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const allProjects = portfolio.projects.items;
  const leftColumnProjects = allProjects.filter((_, idx) => idx % 2 === 0);
  const rightColumnProjects = allProjects.filter((_, idx) => idx % 2 === 1);

  const openProjectDetail = (
    project: ProjectItem,
    trigger: HTMLButtonElement
  ) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  const closeProjectDetail = () => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus({ preventScroll: true });
  };

  const navigateDetail = (direction: "prev" | "next") => {
    if (!selectedProject) return;
    const currentIdx = allProjects.findIndex(
      (p) => p.id === selectedProject.id
    );
    if (currentIdx === -1) return;
    const nextIdx =
      direction === "next"
        ? (currentIdx + 1) % allProjects.length
        : (currentIdx - 1 + allProjects.length) % allProjects.length;
    setSelectedProject(allProjects[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedProject(null);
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
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const headingChars = portfolio.projects.heading.split("");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="pt-20 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Header matching uploaded design ("SELECTED / PROJECTS / WORK" + 3-part metadata strip) */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: EDITORIAL_EASE }}
          className="flex flex-col gap-6 sm:gap-8"
        >
          <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:items-stretch sm:px-6">
            <span className="text-accent font-serif text-[20px] leading-[1.2] font-normal uppercase sm:self-start xl:text-[24px]">
              {portfolio.projects.topTag}
            </span>

            <h2
              id="projects-heading"
              className="text-fg px-3 text-center font-serif text-[64px] leading-[1.04] font-normal tracking-[-0.02em] uppercase italic sm:text-[104px] lg:text-[124px] xl:text-[140px]"
            >
              {headingChars.map((char, idx) =>
                prefersReduced ? (
                  <span key={`${char}-${idx}`}>{char}</span>
                ) : (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.04 * idx,
                      ease: EDITORIAL_EASE,
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                )
              )}
            </h2>

            <span className="text-accent font-serif text-[20px] leading-[1.2] font-normal uppercase sm:self-end xl:text-[24px]">
              {portfolio.projects.bottomTag}
            </span>
          </div>

          {/* 3-Part Metadata Strip */}
          <div className="grid grid-cols-1 items-end gap-4 pb-6 md:grid-cols-6 md:gap-8">
            <span className="text-fg font-sans text-xs leading-none font-bold uppercase md:col-span-1">
              {portfolio.projects.label}
            </span>

            <p className="text-fg-muted mx-auto max-w-[360px] text-center font-sans text-xs leading-[1.25] font-medium uppercase sm:text-sm md:col-span-4">
              FULL-STACK WEB APPS, BROWSER TOOLS &amp; PYTHON PLATFORMS, BUILT
              AND SHIPPED.
            </p>
          </div>
        </motion.div>

        {/* Staggered 2-Column Project Grid */}
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
          {/* Left Column: P2Shield + Khaata */}
          <div className="flex flex-col gap-5 md:gap-6 lg:gap-8">
            {leftColumnProjects.map((project, idx) => (
              <ProjectMockupTile
                key={project.id}
                project={project}
                hasImage={Boolean(projectImages[project.id])}
                index={idx * 2}
                onSelect={openProjectDetail}
                canHover={canHover}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>

          {/* Right Column (staggered slightly down) */}
          <div className="flex flex-col gap-5 md:gap-6 md:pt-[56px] lg:gap-8 lg:pt-[72px]">
            {rightColumnProjects.map((project, idx) => (
              <ProjectMockupTile
                key={project.id}
                project={project}
                hasImage={Boolean(projectImages[project.id])}
                index={idx * 2 + 1}
                onSelect={openProjectDetail}
                canHover={canHover}
                prefersReduced={prefersReduced}
              />
            ))}
          </div>
        </div>

        {/* Bottom Pill CTA */}
        <div className="mt-12 flex justify-center sm:mt-14">
          <a
            href={portfolio.projects.moreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-fg text-fg hover:bg-inverted-bg hover:text-inverted-fg inline-flex min-h-12 items-center gap-2 rounded-full border px-7 font-sans text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
          >
            <span>{portfolio.projects.moreLabel}</span>
          </a>
        </div>
      </div>

      {/* Full-Screen Project Detail Panel */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            className="bg-bg text-fg fixed inset-0 z-50 h-dvh w-full overflow-y-auto overscroll-contain pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              transition={{
                duration: prefersReduced ? 0 : 0.28,
                ease: EDITORIAL_EASE,
              }}
              className="flex min-h-dvh flex-col"
            >
              {/* Sticky Top Bar */}
              <div className="border-border bg-bg/90 sticky top-0 z-20 border-b backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-8">
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeProjectDetail}
                    aria-label="Close project detail panel"
                    className="bg-inverted-bg text-inverted-fg hover:bg-accent hover:text-accent-fg inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-medium tracking-wider uppercase transition-colors"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Close</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                      Project {selectedProject.number} / 0{allProjects.length}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => navigateDetail("prev")}
                        aria-label="Previous project"
                        className="border-border bg-surface hover:border-border-strong inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateDetail("next")}
                        aria-label="Next project"
                        className="border-border bg-surface hover:border-border-strong inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detail Content */}
              <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.categories.map((cat) => (
                    <span
                      key={cat}
                      className="border-border bg-surface text-fg-muted rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.14em] uppercase"
                    >
                      {cat}
                    </span>
                  ))}
                  {selectedProject.badge ? (
                    <span className="bg-accent-soft text-accent inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium">
                      <Award
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{selectedProject.badge}</span>
                    </span>
                  ) : null}
                </div>

                <h3
                  id="project-detail-title"
                  className="text-fg mt-5 max-w-4xl font-serif text-4xl leading-[1.04] font-normal tracking-tight italic sm:text-6xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="text-fg-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
                  {selectedProject.pitch}
                </p>

                <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
                  {/* Preview Cover */}
                  <div className="lg:col-span-7">
                    <ProjectCover
                      project={selectedProject}
                      hasImage={Boolean(projectImages[selectedProject.id])}
                      canHover={false}
                    />
                  </div>

                  {/* Full Description, Tech & Links */}
                  <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                    <div>
                      <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                        Overview &amp; Architecture
                      </p>
                      <p className="text-fg mt-3 text-base leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {selectedProject.contribution ? (
                      <div>
                        <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                          My Role &amp; Pitch
                        </p>
                        <p className="text-fg mt-2 text-sm leading-relaxed">
                          {selectedProject.contribution}
                        </p>
                      </div>
                    ) : null}

                    <div>
                      <p className="text-accent font-mono text-xs tracking-[0.18em] uppercase">
                        Tech Stack
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <li
                            key={tech}
                            className="border-border bg-surface text-fg rounded-full border px-3.5 py-1.5 font-mono text-xs"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-border flex flex-wrap items-center gap-3 border-t pt-6">
                      {selectedProject.liveUrl ? (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-accent text-accent-fg inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-xs font-semibold tracking-wider uppercase transition-opacity hover:opacity-90"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}

                      <a
                        href={selectedProject.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-border bg-surface hover:border-border-strong text-fg inline-flex min-h-12 items-center gap-2 rounded-full border px-6 text-xs font-semibold tracking-wider uppercase transition-colors"
                      >
                        <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                        <span>{selectedProject.codeLabel}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
