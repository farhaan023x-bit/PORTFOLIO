import fs from "node:fs";
import path from "node:path";
import { portfolio } from "@/data/portfolio";

export interface PublicAssetAvailability {
  resumeAvailable: boolean;
  portraitSrc: string | null;
  projectImages: Record<string, boolean>;
  certificateImages: Record<string, boolean>;
}

/**
 * Checks `/public` on the server so missing optional files (portrait photo,
 * resume PDF, certificate photos, project screenshots) render graceful
 * placeholders without triggering 404 image requests in the browser.
 */
function publicFileExists(publicRelativePath?: string): boolean {
  if (!publicRelativePath) return false;
  const normalized = publicRelativePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

function resolvePortraitSrc(): string | null {
  const candidates = [
    portfolio.hero.portrait.src,
    "/farhan-portrait.png",
    "/farhan-portrait.jpg",
    "/farhan-portrait.jpeg",
    "/farhan-portrait.webp",
  ];
  for (const candidate of candidates) {
    if (publicFileExists(candidate)) {
      const normalized = candidate.replace(/^\/+/, "");
      const fullPath = path.join(process.cwd(), "public", normalized);
      try {
        const mtime = Math.round(fs.statSync(fullPath).mtimeMs);
        return `${candidate}?v=${mtime}`;
      } catch {
        return candidate;
      }
    }
  }
  return null;
}

export function getPublicAssetAvailability(): PublicAssetAvailability {
  const projectImages: Record<string, boolean> = {};
  for (const project of portfolio.projects.items) {
    projectImages[project.id] = publicFileExists(project.image);
  }

  const certificateImages: Record<string, boolean> = {};
  for (const intern of portfolio.internships.items) {
    certificateImages[intern.id] = publicFileExists(intern.image);
  }
  for (const cert of portfolio.honors.certificates) {
    certificateImages[cert.id] = publicFileExists(cert.image);
  }

  return {
    resumeAvailable: publicFileExists(portfolio.nav.resume.href),
    portraitSrc: resolvePortraitSrc(),
    projectImages,
    certificateImages,
  };
}
