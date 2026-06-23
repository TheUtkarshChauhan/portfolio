"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";
import { Loader } from "@/components/ui/Loader";
import { ScrollCanvas } from "@/components/canvas/ScrollCanvas";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { getSequenceFramePaths, SEQUENCES } from "@/lib/constants";

export const HeroScroll = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const upperPaths = useMemo(
    () =>
      getSequenceFramePaths(
        SEQUENCES.upper.directory,
        SEQUENCES.upper.frameCount
      ),
    []
  );
  const lowerPaths = useMemo(
    () =>
      getSequenceFramePaths(
        SEQUENCES.lower.directory,
        SEQUENCES.lower.frameCount
      ),
    []
  );

  const upper = useImagePreloader(upperPaths);
  const lower = useImagePreloader(lowerPaths);
  const preloadProgress = Math.round((upper.progress + lower.progress) / 2);
  const isReady = upper.isReady && lower.isReady;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const upperFrameProgress = useTransform(scrollYProgress, [0, 0.46], [0, 1]);
  const lowerFrameProgress = useTransform(scrollYProgress, [0.5, 0.96], [0, 1]);
  const upperOpacity = useTransform(scrollYProgress, [0, 0.4, 0.54], [1, 1, 0]);
  const lowerOpacity = useTransform(
    scrollYProgress,
    [0.42, 0.56, 0.9, 1],
    [0, 1, 1, 0]
  );

  const titleScale = useTransform(scrollYProgress, [0, 0.28], [1, 0.88]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.34, 0.48], [1, 1, 0]);
  const upperTextOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.22, 0.43],
    [0, 1, 0]
  );
  const lowerTextOpacity = useTransform(
    scrollYProgress,
    [0.46, 0.6, 0.82, 0.95],
    [0, 1, 1, 0]
  );

  return (
    <section
      id="top"
      ref={containerRef}
      style={{ position: "relative" }}
      className="relative h-[520vh] bg-obsidian"
    >
      <AnimatePresence>{!isReady && <Loader progress={preloadProgress} />}</AnimatePresence>

      <div className="sticky top-0 h-screen overflow-hidden">
        {upper.isReady && (
          <ScrollCanvas
            images={upper.images}
            progress={upperFrameProgress}
            opacity={upperOpacity}
            className="z-0"
          />
        )}

        {lower.isReady && (
          <ScrollCanvas
            images={lower.images}
            progress={lowerFrameProgress}
            opacity={lowerOpacity}
            className="z-0"
          />
        )}

        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.2)_52%,rgba(0,0,0,0.85)_100%)]" />
        <div className="scanline absolute inset-0 z-10 opacity-25" />

        <div className="relative z-20 flex h-full items-center justify-center px-4 text-center">
          <motion.div
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="max-w-6xl"
          >
            <p className="mb-5 font-mono text-xs uppercase tracking-widecode text-volt md:text-sm">
              Architectural Software Engineering // Elite Physical Discipline
            </p>
            <h1 className="text-[19vw] font-black uppercase italic leading-[0.8] tracking-normal text-white md:text-[11.6rem]">
              Iron <span className="text-volt">Logic</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-mono text-sm uppercase tracking-wide text-white/65 md:text-base">
              Pushing limits. Building systems. No wasted reps.
            </p>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: upperTextOpacity }}
          className="pointer-events-none absolute bottom-8 left-4 right-4 z-30 mx-auto max-w-7xl md:bottom-12 md:left-8 md:right-8"
        >
          <div className="max-w-xl border-l-2 border-volt pl-5">
            <p className="font-mono text-xs uppercase tracking-widecode text-volt">
              {SEQUENCES.upper.eyebrow} / {SEQUENCES.upper.label}
            </p>
            <h2 className="mt-3 text-4xl font-black uppercase italic leading-none tracking-normal md:text-7xl">
              {SEQUENCES.upper.title}
            </h2>
            <p className="mt-4 max-w-md text-sm uppercase tracking-wide text-white/65 md:text-base">
              {SEQUENCES.upper.proof}
            </p>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: lowerTextOpacity }}
          className="pointer-events-none absolute bottom-8 left-4 right-4 z-30 mx-auto max-w-7xl text-right md:bottom-12 md:left-8 md:right-8"
        >
          <div className="ml-auto max-w-2xl border-r-2 border-volt pr-5">
            <p className="font-mono text-xs uppercase tracking-widecode text-volt">
              {SEQUENCES.lower.eyebrow} / {SEQUENCES.lower.label}
            </p>
            <h2 className="mt-3 text-4xl font-black uppercase italic leading-none tracking-normal md:text-7xl">
              {SEQUENCES.lower.title}
            </h2>
            <p className="ml-auto mt-4 max-w-md text-sm uppercase tracking-wide text-white/65 md:text-base">
              {SEQUENCES.lower.proof}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
