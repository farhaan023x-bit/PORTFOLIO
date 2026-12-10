"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Copy, FileText, Mail, Moon, Sun, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useToast } from "@/components/layout/providers";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { ResumeModal } from "@/components/ui/resume-modal";
import { EDITORIAL_EASE, useSafeReducedMotion } from "@/lib/motion";

interface NavbarProps {
  resumeAvailable: boolean;
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function Navbar({ resumeAvailable }: NavbarProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();
  const { showToast } = useToast();
  const prefersReduced = useSafeReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      showToast(portfolio.contact.copiedToast);
    } catch {
      showToast(portfolio.contact.email);
    }
  };

  const isDark = isClient ? resolvedTheme === "dark" : false;

  return (
    <>
      {/* Gen Studio permanently pinned floating pill navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4 pt-[env(safe-area-inset-top)] sm:top-6">
        <nav
          aria-label="Primary navigation"
          className="bg-inverted-bg text-inverted-fg border-border pointer-events-auto flex items-center gap-4 rounded-full border px-2.5 py-2 shadow-2xl sm:gap-7 sm:px-3"
        >
          {/* Left circular theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="hover:bg-inverted-fg/10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-current/20 transition-colors"
          >
            {isDark ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Center italic serif wordmark */}
          <a
            href="#top"
            className="inline-flex min-h-11 items-center px-2 font-serif text-2xl font-normal tracking-tight italic sm:text-[26px]"
          >
            <span>Farhan</span>
          </a>

          {/* Right red/accent hamburger pill (Gen Studio signature) */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="gen-nav-overlay"
            className="bg-accent text-accent-fg inline-flex h-11 min-w-14 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full px-4 transition-transform active:scale-95"
          >
            <span className="h-[1.5px] w-5 rounded-full bg-current" />
            <span className="h-[1.5px] w-5 rounded-full bg-current" />
            <span className="h-[1.5px] w-5 rounded-full bg-current" />
          </button>
        </nav>
      </header>

      {/* Gen Studio centered navigation card overlay */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="gen-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/75 p-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-md"
          >
            <motion.div
              initial={
                prefersReduced ? false : { opacity: 0, scale: 0.95, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 14 }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="bg-inverted-bg text-inverted-fg border-border flex max-h-[90dvh] w-full max-w-md flex-col justify-between overflow-y-auto rounded-[28px] border p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl italic">Farhan</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="bg-accent text-accent-fg inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="my-6">
                <p className="text-accent font-mono text-[11px] tracking-[0.2em] uppercase">
                  NAVIGATION
                </p>
                <ul className="mt-3 space-y-1">
                  {portfolio.nav.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="hover:text-accent flex min-h-11 items-center justify-between border-b border-current/15 py-1.5 transition-colors"
                      >
                        <span className="font-serif text-2xl italic sm:text-3xl">
                          {link.label}
                        </span>
                        <span className="font-mono text-xs opacity-60">
                          {link.index}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      setResumeOpen(true);
                    }}
                    className="bg-accent text-accent-fg inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-medium tracking-wider uppercase"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Resume</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-current/25 px-4 text-xs font-medium tracking-wider uppercase transition-colors hover:border-current/50"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-current/15 pt-4">
                  <div className="flex items-center gap-2">
                    <a
                      href={portfolio.socials.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition-colors hover:border-current/50"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={portfolio.socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition-colors hover:border-current/50"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={portfolio.socials.leetcode.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LeetCode"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition-colors hover:border-current/50"
                    >
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={portfolio.socials.email.url}
                      aria-label="Email"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/20 transition-colors hover:border-current/50"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <span className="font-mono text-[11px] opacity-65">
                    Ranchi, India
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        resumeAvailable={resumeAvailable}
      />
    </>
  );
}
