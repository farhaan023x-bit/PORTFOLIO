"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, FileText, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  resumeAvailable: boolean;
}

export function ResumeModal({
  open,
  onClose,
  resumeAvailable,
}: ResumeModalProps) {
  const prefersReduced = useSafeReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    document.documentElement.classList.add("overflow-hidden");
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.2 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={
              prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{
              duration: prefersReduced ? 0 : 0.22,
              ease: EDITORIAL_EASE,
            }}
            className="border-border bg-bg text-fg flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border shadow-2xl"
          >
            {/* Header */}
            <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="bg-accent-soft text-accent inline-flex h-9 w-9 items-center justify-center rounded-full">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-accent font-mono text-[11px] tracking-[0.16em] uppercase">
                    Curriculum Vitae
                  </p>
                  <h3
                    id="resume-modal-title"
                    className="font-serif text-xl sm:text-2xl"
                  >
                    {portfolio.site.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {resumeAvailable ? (
                  <>
                    <a
                      href={portfolio.nav.resume.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-border bg-surface hover:border-border-strong text-fg inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-medium uppercase"
                    >
                      <span>Full Tab</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={portfolio.nav.resume.href}
                      download={portfolio.nav.resume.fileName}
                      className="bg-accent text-accent-fg inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-xs font-medium uppercase transition-opacity hover:opacity-90"
                    >
                      <ArrowDownToLine
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>Download PDF</span>
                    </a>
                  </>
                ) : null}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="border-border bg-surface text-fg hover:border-border-strong inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7"
            >
              {resumeAvailable ? (
                <iframe
                  src={`${portfolio.nav.resume.href}?inline=1#view=FitH`}
                  title="Farhan Iqbal Hussain Resume PDF"
                  className="border-border h-[65dvh] w-full rounded-[14px] border bg-white"
                />
              ) : (
                <div className="space-y-6">
                  <div className="border-border bg-surface rounded-[16px] border p-4 text-sm">
                    <p className="text-accent font-mono text-xs uppercase">
                      PDF Pending · Structured Summary
                    </p>
                    <p className="text-fg-muted mt-1">
                      Add{" "}
                      <code className="text-fg font-mono text-xs">
                        /public/Farhan_Resume.pdf
                      </code>{" "}
                      to enable direct PDF preview and one-click download here.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-accent font-mono text-xs tracking-[0.16em] uppercase">
                      Education
                    </h4>
                    <p className="mt-2 font-medium">
                      Amity University Jharkhand — B.Tech, Computer Science
                      &amp; Engineering (Expected 2028)
                    </p>
                    <p className="text-fg-muted text-sm">CGPA: 9.03/10</p>
                  </div>

                  <div>
                    <h4 className="text-accent font-mono text-xs tracking-[0.16em] uppercase">
                      Internships
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm">
                      {portfolio.experience.items
                        .filter((item) => item.type === "Internship")
                        .map((item) => (
                          <li key={item.id}>
                            <span className="font-medium">
                              {item.role} — {item.organization}:
                            </span>{" "}
                            <span className="text-fg-muted">
                              {item.description}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-accent font-mono text-xs tracking-[0.16em] uppercase">
                      Selected Projects
                    </h4>
                    <ul className="mt-2 space-y-2 text-sm">
                      {portfolio.projects.items.map((project) => (
                        <li key={project.id}>
                          <span className="font-medium">{project.title}:</span>{" "}
                          <span className="text-fg-muted">{project.pitch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
