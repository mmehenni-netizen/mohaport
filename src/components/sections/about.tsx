"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { ABOUT, EDUCATION } from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { usePreloader } from "../preloader";
import SectionWrapper from "../ui/section-wrapper";

const CORE_STACK = ["Flutter", "Dart", "Machine Learning", "Deep Learning"] as const;
const LEARNING_STACK = ["LLMs", "RAG", "AI Agents"] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const AboutSection = () => {
  const { isLoading } = usePreloader();
  const { reducedMotion } = usePerfProfile();
  const portraitRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24, mass: 0.4 });
  const imageX = useMotionValue(50);
  const imageY = useMotionValue(50);
  const imagePosition = useMotionTemplate`${imageX}% ${imageY}%`;

  const reveal = (delay: number, y = 18) => ({
    initial: isLoading || reducedMotion ? false : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 as const },
    transition: { duration: reducedMotion ? 0 : 0.72, delay: reducedMotion ? 0 : delay, ease: EASE_OUT },
  });

  const handlePortraitMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !portraitRef.current) return;
    const bounds = portraitRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    rawRotateY.set((x - 0.5) * 2.2);
    rawRotateX.set((0.5 - y) * 2.2);
    imageX.set(50 + (x - 0.5) * 2);
    imageY.set(50 + (y - 0.5) * 2);
  };

  const resetPortrait = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    imageX.set(50);
    imageY.set(50);
  };

  return (
    <SectionWrapper id="about" className="relative z-10 bg-[#F8FAFC]/95 py-24 text-[#111827] transition-colors duration-300 dark:bg-[#0D1117]/95 dark:text-[#F2F5F8] sm:py-32 lg:py-40">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div {...reveal(0)} className="mb-12 flex items-center gap-4 sm:mb-16">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-[#2563EB] dark:text-[#5EA2FF]">01 / About</span>
          <span className="h-px w-16 bg-[#CBD5E1] dark:bg-[#334155]" aria-hidden="true" />
          <span className="text-xs text-[#64748B] dark:text-[#77869A]">A work in progress</span>
        </motion.div>

        <div className="grid items-start gap-14 lg:grid-cols-[minmax(260px,0.72fr)_minmax(0,1.28fr)] lg:gap-24">
          <motion.div {...reveal(0.08, 24)} className="lg:sticky lg:top-28">
            <div ref={portraitRef} onMouseMove={handlePortraitMove} onMouseLeave={resetPortrait} className="[perspective:1000px]">
              <motion.div style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }} className="group relative mx-auto max-w-[360px] lg:mx-0">
                <div className="absolute -bottom-2 -right-2 h-full w-full rounded-[1.35rem] border border-[#CBD5E1] dark:border-[#263448]" aria-hidden="true" />
                <div className="relative aspect-[4/5] max-h-[560px] overflow-hidden rounded-[1.35rem] border border-[#CBD5E1] bg-[#E2E8F0] p-1.5 shadow-[0_28px_70px_-38px_rgba(15,23,42,0.35)] dark:border-[#2A3A4E] dark:bg-[#111923] dark:shadow-[0_28px_70px_-38px_rgba(0,0,0,0.9)]">
                  <div className="h-full overflow-hidden rounded-[1rem] bg-[#E2E8F0] dark:bg-[#111923]">
                    <motion.div style={reducedMotion ? undefined : { transformOrigin: imagePosition }} className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.025]">
                      <Image src={ABOUT.photo} alt={ABOUT.name} fill sizes="(max-width: 1024px) 80vw, 360px" className="object-cover object-[50%_18%]" />
                    </motion.div>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B] dark:text-[#77869A]">
                  <span>Portrait / 01</span>
                  <span className="flex items-center gap-2"><span className="relative flex size-2"><span className="absolute inset-0 rounded-full bg-[#2563EB]/30 motion-safe:animate-ping dark:bg-[#5EA2FF]/40" /><span className="relative size-2 rounded-full bg-[#2563EB] dark:bg-[#5EA2FF]" /></span>Available</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="min-w-0">
            <motion.div {...reveal(0.16, 26)}>
              <p className="mb-5 flex items-center gap-2 text-sm font-medium text-[#64748B] dark:text-[#9AA8B8]"><span className="size-1.5 rounded-full bg-[#2563EB] dark:bg-[#5EA2FF]" />Mobile Developer</p>
              <h2 className="max-w-4xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-[#111827] dark:text-[#F2F5F8]">Mohamed<br /><span className="text-[#2563EB] dark:text-[#5EA2FF]">Mehenni.</span></h2>
            </motion.div>

            <motion.div {...reveal(0.25, 20)} className="mt-10 grid gap-10 border-t border-[#CBD5E1] pt-7 dark:border-[#263448] sm:mt-14 sm:grid-cols-[minmax(0,1.05fr)_minmax(180px,0.65fr)] sm:gap-12">
              <div>
                <p className="max-w-[39rem] text-[15px] leading-[1.9] text-[#475569] sm:text-base dark:text-[#AAB6C4]">{ABOUT.bio}</p>
                <motion.div whileHover={reducedMotion ? undefined : { x: 4 }} transition={{ duration: 0.25 }} className="mt-8 flex w-fit items-center gap-3 text-sm text-[#64748B] dark:text-[#9AA8B8]"><MapPin className="size-4 text-[#2563EB] dark:text-[#5EA2FF]" aria-hidden="true" /><span>Algeria</span><motion.span aria-hidden="true" className="h-px w-10 bg-[#2563EB]/50 dark:bg-[#5EA2FF]/60" initial={reducedMotion ? false : { scaleX: 0, transformOrigin: "left" }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.45, ease: EASE_OUT }} /></motion.div>
              </div>
              <motion.div whileHover={reducedMotion ? undefined : { y: -2 }} transition={{ duration: 0.25 }} className="relative border-l border-[#CBD5E1] bg-white/60 pl-5 transition-colors hover:border-[#93C5FD] dark:border-[#263448] dark:bg-[#111923]/50 dark:hover:border-[#3B536E] sm:pl-7">
                <div className="absolute -left-[5px] top-0 size-2 rounded-full bg-[#2563EB] dark:bg-[#5EA2FF]" aria-hidden="true" />
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#64748B] dark:text-[#77869A]">Education</p>
                {EDUCATION.map((education) => <div key={education.id}><GraduationCap className="mb-3 size-5 text-[#2563EB] dark:text-[#5EA2FF]" strokeWidth={1.5} aria-hidden="true" /><p className="text-sm font-semibold leading-snug text-[#111827] dark:text-[#F2F5F8]">{education.institution}</p><p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#9AA8B8]">{education.field} · {education.level}</p><p className="mt-1 font-mono text-[11px] text-[#2563EB] dark:text-[#5EA2FF]">{education.period}</p></div>)}
              </motion.div>
            </motion.div>

            <motion.div {...reveal(0.34, 18)} className="mt-14 border-t border-[#CBD5E1] pt-7 dark:border-[#263448] sm:mt-20"><div className="grid gap-8 sm:grid-cols-2 sm:gap-12"><SkillGroup label="Core knowledge" skills={CORE_STACK} reducedMotion={reducedMotion} /><SkillGroup label="Currently studying" note="Building familiarity" skills={LEARNING_STACK} reducedMotion={reducedMotion} /></div></motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

function SkillGroup({ label, note, skills, reducedMotion }: { label: string; note?: string; skills: readonly string[]; reducedMotion: boolean }) {
  const learning = label === "Currently studying";
  return <div><div className="mb-4 flex items-baseline justify-between gap-3"><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#64748B] dark:text-[#77869A]">{label}</p>{note && <span className="text-[10px] text-[#64748B]">{note}</span>}</div><div className="flex flex-wrap gap-2">{skills.map((skill, index) => <motion.span key={skill} initial={reducedMotion ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: reducedMotion ? 0 : 0.38, delay: reducedMotion ? 0 : index * 0.05, ease: EASE_OUT }} whileHover={reducedMotion ? undefined : { y: -3, borderColor: learning ? "#64748B" : "#2563EB" }} className="group/skill inline-flex cursor-default items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white/70 px-3 py-2 text-xs font-medium text-[#334155] shadow-[0_8px_20px_-16px_rgba(15,23,42,0.45)] transition-colors dark:border-[#263448] dark:bg-[#111923] dark:text-[#C2CCD8]"><span className={learning ? "size-1.5 rounded-full bg-[#64748B] transition-transform duration-300 group-hover/skill:scale-150 dark:bg-[#94A3B8]" : "size-1.5 rounded-full bg-[#2563EB] transition-transform duration-300 group-hover/skill:scale-150 dark:bg-[#5EA2FF]"} />{skill}<ArrowUpRight className="size-3 -translate-y-0.5 opacity-0 transition-opacity duration-300 group-hover/skill:opacity-60" aria-hidden="true" /></motion.span>)}</div></div>;
}

export default AboutSection;
