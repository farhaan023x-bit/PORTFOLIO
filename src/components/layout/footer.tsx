"use client";

import { ArrowUp, Code2, Copy, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useToast } from "@/components/layout/providers";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/brand-icons";

export function Footer() {
  const { showToast } = useToast();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.contact.email);
      showToast(portfolio.contact.copiedToast);
    } catch {
      showToast(portfolio.contact.email);
    }
  };

  const footerNavLinks = [
    { label: "HOME", href: "#top" },
    ...portfolio.nav.links
      .filter((link) => link.href !== "#contact")
      .map((link) => ({
        label: link.label.toUpperCase(),
        href: link.href,
      })),
  ];

  return (
    <footer className="bg-bg text-fg relative z-20 pt-12 pb-[calc(2rem+env(safe-area-inset-bottom))] md:py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6">
        {/* Gen Studio 3-Column Footer Grid */}
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-3 md:gap-4 md:text-left">
          {/* Column 1: GET IN TOUCH */}
          <div className="flex flex-col items-center gap-6 md:items-start md:gap-10">
            <h2 className="text-accent font-serif text-[18px] leading-[1.2] font-normal uppercase lg:text-[22px] xl:text-[24px]">
              GET IN TOUCH
            </h2>

            <div className="text-fg-muted flex flex-col items-center gap-4 font-sans text-sm leading-[1.15] font-medium uppercase md:items-start md:gap-6 lg:text-base">
              <span>OPEN TO SWE &amp; FULL-STACK INTERNSHIPS</span>

              <div className="flex items-center gap-1.5">
                <a
                  href={`mailto:${portfolio.contact.email}`}
                  className="hover:text-fg lowercase transition-colors duration-300"
                >
                  {portfolio.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="hover:text-fg inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors duration-300"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: NAVIGATION + Clean Monochrome Social Icons */}
          <div className="flex flex-col items-center gap-6 text-center md:gap-10">
            <h2 className="text-accent font-serif text-[18px] leading-[1.2] font-normal uppercase lg:text-[22px] xl:text-[24px]">
              NAVIGATION
            </h2>

            <div className="flex flex-col items-center gap-8">
              <nav
                aria-label="Footer navigation"
                className="text-fg-muted flex flex-col items-center gap-5 font-sans text-sm leading-[1.1] font-medium uppercase md:flex-row md:flex-wrap md:justify-center md:gap-x-3.5 md:gap-y-2 lg:text-base"
              >
                {footerNavLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-fg transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center justify-center gap-2">
                <a
                  href={portfolio.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-fg inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolio.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-fg inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolio.socials.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="text-fg inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={portfolio.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-fg inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={portfolio.socials.email.url}
                  aria-label="Email"
                  className="text-fg inline-flex h-10 w-10 items-center justify-center transition-transform duration-200 hover:scale-110"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: LOCATION */}
          <div className="flex flex-col items-center gap-6 md:items-end md:gap-10 md:text-right">
            <h2 className="text-accent font-serif text-[18px] leading-[1.2] font-normal uppercase lg:text-[22px] xl:text-[24px]">
              LOCATION
            </h2>

            <div className="text-fg-muted flex flex-col items-center gap-4 font-sans text-sm leading-[1.15] font-medium uppercase md:items-end md:gap-6 lg:text-base">
              <span>AMITY UNIVERSITY JHARKHAND</span>
              <span>RANCHI, JHARKHAND,</span>
              <span>INDIA</span>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="bg-border h-px w-full" aria-hidden="true" />

        {/* Bottom Legal & Meta Strip */}
        <div className="text-fg-muted grid grid-cols-1 gap-4 text-center font-sans text-xs leading-none font-semibold uppercase md:grid-cols-3 md:items-center md:text-left">
          <span>© 2026 FARHAN IQBAL HUSSAIN</span>

          <span className="md:text-center">PORTFOLIO</span>

          <div className="flex justify-center md:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="hover:text-fg inline-flex cursor-pointer items-center gap-1.5 transition-colors duration-300"
            >
              <span>{portfolio.footer.backToTopLabel}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
