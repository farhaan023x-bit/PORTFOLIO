import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCoverProps {
  project: ProjectItem;
  hasImage: boolean;
  canHover: boolean;
}

const GRADIENT_STYLES: Record<
  ProjectItem["accentGradient"],
  { bg: string; orb1: string; orb2: string; tag: string }
> = {
  orange: {
    bg: "from-[#1A120E] via-[#121210] to-[#0D0D0C]",
    orb1: "bg-[#FF5A1F]/28",
    orb2: "bg-[#FFB088]/15",
    tag: "MV3 PRIVACY ENGINE",
  },
  emerald: {
    bg: "from-[#0E1914] via-[#101412] to-[#0C0D0C]",
    orb1: "bg-[#22C55E]/22",
    orb2: "bg-[#84CC16]/15",
    tag: "EFFICIENTNET-B4 · RAG",
  },
  amber: {
    bg: "from-[#1A160E] via-[#131210] to-[#0C0C0B]",
    orb1: "bg-[#F59E0B]/24",
    orb2: "bg-[#FF5A1F]/16",
    tag: "MERN REST ARCHITECTURE",
  },
  sky: {
    bg: "from-[#0E161D] via-[#101316] to-[#0B0C0D]",
    orb1: "bg-[#38BDF8]/22",
    orb2: "bg-[#818CF8]/14",
    tag: "REAL-TIME WEATHER API",
  },
};

export function ProjectCover({
  project,
  hasImage,
  canHover,
}: ProjectCoverProps) {
  const style = GRADIENT_STYLES[project.accentGradient];
  const scaleClass = canHover
    ? "transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    : "";

  if (hasImage && project.image) {
    return (
      <div className="border-border bg-surface-elevated relative w-full overflow-hidden rounded-[16px] border">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1024}
          height={640}
          unoptimized
          quality={100}
          className={`block h-auto w-full object-contain ${scaleClass}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`border-border relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border bg-gradient-to-br ${style.bg}`}
    >
      <div className={`h-full w-full ${scaleClass}`}>
        {/* Ambient gradient mesh */}
        <div
          aria-hidden="true"
          className={`absolute -top-12 -right-10 h-56 w-56 rounded-full blur-3xl ${style.orb1}`}
        />
        <div
          aria-hidden="true"
          className={`absolute -bottom-16 -left-10 h-56 w-56 rounded-full blur-3xl ${style.orb2}`}
        />

        {/* Subtle architectural SVG grid */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-[0.16]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id={`grid-${project.id}`}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#F5F5F0"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        </svg>

        {/* Editorial typographic cover */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[#F5F5F0]/15 bg-[#0A0A0A]/55 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#F5F5F0]/80 uppercase backdrop-blur-sm">
              {style.tag}
            </span>
            <span className="font-mono text-xs text-[#F5F5F0]/55">
              #{project.number}
            </span>
          </div>

          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F0] sm:text-3xl">
              {project.title.split(" — ")[0]}
            </p>
            <p className="mt-1.5 line-clamp-2 max-w-md text-xs text-[#F5F5F0]/70 sm:text-sm">
              {project.pitch}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
