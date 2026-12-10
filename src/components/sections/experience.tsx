"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { Briefcase, Code2, GraduationCap, Terminal } from "lucide-react";
import { EXPERIENCE } from "@/data/constants";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { usePreloader } from "../preloader";
import { BoxReveal } from "../reveal-animations";
import SectionWrapper from "../ui/section-wrapper";

type ExperienceMeta = {
  badge: string;
  description: string;
  accent: string;
  glowRgb: string;
  kindLabel: string;
  icon: React.ComponentType<{ className?: string }>;
};

const EXPERIENCE_META: Record<string, ExperienceMeta> = {
  Elbess: {
    badge: "Academic Project · 2CP",
    description:
      "A platform consisting of a customer application and a seller application.",
    accent: "#2563EB",
    glowRgb: "37, 99, 235",
    kindLabel: "University Project",
    icon: GraduationCap,
  },
  CompanyPOS: {
    badge: "Freelance Project",
    description: "A Point of Sale and business management solution.",
    accent: "#10B981",
    glowRgb: "16, 185, 129",
    kindLabel: "Client Work",
    icon: Briefcase,
  },
  Kodikos: {
    badge: "Hackathon Participation · 2026",
    description: "Participated in the Kodikos Hackathon.",
    accent: "#7C3AED",
    glowRgb: "124, 58, 237",
    kindLabel: "Hackathon",
    icon: Code2,
  },
  Innobyte: {
    badge: "Hackathon Participation · 2026",
    description: "Participated in the Innobyte Hackathon.",
    accent: "#F59E0B",
    glowRgb: "245, 158, 11",
    kindLabel: "Hackathon",
    icon: Terminal,
  },
};

const DEFAULT_META: ExperienceMeta = {
  badge: "Experience",
  description: "",
  accent: "#2563EB",
  glowRgb: "37, 99, 235",
  kindLabel: "Milestone",
  icon: Code2,
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const MAX_TILT_DEG = 4;

const ExperienceSection = () => {
  const { isLoading } = usePreloader();
  const { reducedMotion } = usePerfProfile();
  const skipInitial = isLoading || reducedMotion;

  return (
    <SectionWrapper
      id="experience"
      className="relative z-10 flex flex-col items-center justify-center py-24 md:py-28"
    >
      <div className="mx-auto w-full max-w-[896px] px-4 md:px-6">
        {/* Heading — stays cleanly above cards so the 3D keyboard stays framed behind */}
        <motion.div
          key={isLoading ? "exp-head-static" : "exp-head-reveal"}
          initial={skipInitial ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            ease: EASE_OUT,
          }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative z-10 mb-12 text-center md:mb-14"
        >
          <a href="#experience" className="inline-block">
            <BoxReveal width="100%">
              <h2 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-7xl">
                Experience
              </h2>
            </BoxReveal>
          </a>
          <p className="mx-auto mt-3 max-w-2xl text-base font-normal text-muted-foreground">
            Academic, freelance, and hackathon milestones.
          </p>
        </motion.div>

        {/* Balanced 2x2 grid on desktop, single-column stack on mobile */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIENCE.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={index}
              isLoading={isLoading}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
  isLoading,
  reducedMotion,
}: {
  experience: (typeof EXPERIENCE)[number];
  index: number;
  isLoading: boolean;
  reducedMotion: boolean;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const meta = EXPERIENCE_META[experience.title] ?? {
    ...DEFAULT_META,
    badge: experience.company,
    description: experience.description[0] ?? "",
  };
  const Icon = meta.icon;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, {
    stiffness: 200,
    damping: 24,
    mass: 0.4,
  });
  const rotateY = useSpring(rawRotateY, {
    stiffness: 200,
    damping: 24,
    mass: 0.4,
  });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${spotX}% ${spotY}%, rgba(${meta.glowRgb}, 0.14), rgba(${meta.glowRgb}, 0.04) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * 2 * MAX_TILT_DEG);
    rawRotateX.set((0.5 - py) * 2 * MAX_TILT_DEG);
    spotX.set(px * 100);
    spotY.set(py * 100);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    spotOpacity.set(0);
  };

  const skipInitial = isLoading || reducedMotion;

  return (
    <motion.div
      key={isLoading ? `exp-${experience.id}-static` : `exp-${experience.id}-reveal`}
      initial={skipInitial ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: EASE_OUT,
      }}
      viewport={{ once: true, amount: 0.15 }}
      className="h-full [perspective:1100px]"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={reducedMotion ? undefined : { y: -4, scale: 1.01 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
        style={
          reducedMotion
            ? ({ "--exp-accent": meta.accent } as React.CSSProperties)
            : ({
                "--exp-accent": meta.accent,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              } as React.CSSProperties)
        }
        className={cn(
          "group pointer-events-auto relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-7",
          "border-border/80 bg-card/90 text-card-foreground backdrop-blur-md",
          "shadow-[0_12px_32px_-16px_rgba(5,10,24,0.16)] transition-shadow duration-300",
          "hover:border-[var(--exp-accent)]/45 hover:shadow-[0_18px_42px_-16px_rgba(5,10,24,0.24)]",
          "dark:border-white/10 dark:bg-[#050A18]/88 dark:shadow-[0_18px_45px_-20px_rgba(0,0,0,0.7)]",
          "dark:hover:border-[var(--exp-accent)]/55"
        )}
      >
        {/* Subtle animated gradient border glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: `inset 0 0 0 1px rgba(${meta.glowRgb}, 0.28)`,
          }}
        />

        {/* Decorative gradient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full opacity-25 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
          style={{ backgroundColor: meta.accent }}
        />

        {/* Cursor spotlight */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight, opacity: spotOpacity }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />
        )}

        {/* Light sweep across surface on hover */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/12 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 dark:via-white/6"
          />
        )}

        {/* Top row: Category badge + animated accent icon */}
        <div className="relative z-10 flex items-start justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
              "border-border/80 bg-secondary/60 text-foreground",
              "dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            )}
          >
            <span className="relative flex size-1.5 shrink-0">
              {!reducedMotion && (
                <span
                  className="absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping"
                  style={{ backgroundColor: meta.accent }}
                />
              )}
              <span
                className="relative size-1.5 rounded-full"
                style={{ backgroundColor: meta.accent }}
              />
            </span>
            <span>{meta.badge}</span>
          </span>

          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300",
              "border-border/80 bg-background/70 group-hover:scale-105 group-hover:-rotate-3",
              "dark:border-white/10 dark:bg-white/5"
            )}
            style={{ color: meta.accent }}
          >
            <Icon className="size-4" aria-hidden="true" />
          </div>
        </div>

        {/* Middle: Title & readable description */}
        <div className="relative z-10 mt-6 space-y-2.5">
          <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {experience.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {meta.description}
          </p>
        </div>

        {/* Bottom: Subtle timeline/milestone footer bar */}
        <div className="relative z-10 mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted-foreground dark:border-white/10">
          <span className="font-mono tracking-wide">{meta.kindLabel}</span>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1 w-6 rounded-full transition-all duration-300 group-hover:w-10"
              style={{ backgroundColor: meta.accent }}
            />
            <span className="font-mono text-[11px] opacity-75">
              0{index + 1}
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export default ExperienceSection;
