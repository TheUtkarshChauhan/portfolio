"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion, type MotionValue, useMotionValueEvent } from "framer-motion";
import { cn, clamp, getCoverDrawRect } from "@/lib/utils";

interface ScrollCanvasProps {
  images: HTMLImageElement[];
  progress: MotionValue<number>;
  opacity?: MotionValue<number> | number;
  className?: string;
}

export const ScrollCanvas = ({
  images,
  progress,
  opacity = 1,
  className
}: ScrollCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress.get());
  const rafRef = useRef<number | null>(null);

  const draw = useCallback(() => {
    rafRef.current = null;

    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    // Read size from the parent container — the canvas has no intrinsic CSS size
    // so getBoundingClientRect() on it can return 0 before width/height attrs are set.
    const parent = canvas.parentElement;
    const rawWidth = parent ? parent.clientWidth : window.innerWidth;
    const rawHeight = parent ? parent.clientHeight : window.innerHeight;
    const width = Math.max(1, rawWidth);
    const height = Math.max(1, rawHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextWidth = Math.floor(width * dpr);
    const nextHeight = Math.floor(height * dpr);

    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth;
      canvas.height = nextHeight;
    }

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    const frameIndex = Math.min(
      images.length - 1,
      Math.floor(clamp(progressRef.current) * (images.length - 1))
    );
    const image = images[frameIndex];

    if (!image) {
      return;
    }

    const drawRect = getCoverDrawRect(
      image.naturalWidth || image.width,
      image.naturalHeight || image.height,
      width,
      height
    );

    context.drawImage(
      image,
      drawRect.x,
      drawRect.y,
      drawRect.width,
      drawRect.height
    );
  }, [images]);

  const scheduleDraw = useCallback(() => {
    // Always cancel + reschedule so React Strict Mode's double-effect cleanup
    // (which cancels the RAF but leaves rafRef non-null) can never block a draw.
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(draw);
  }, [draw]);

  useMotionValueEvent(progress, "change", (latest) => {
    progressRef.current = latest;
    scheduleDraw();
  });

  useEffect(() => {
    progressRef.current = progress.get();
    scheduleDraw();
  }, [images, progress, scheduleDraw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    // Observe the parent container since the canvas itself has no intrinsic layout size.
    const target = canvas.parentElement ?? canvas;
    const resizeObserver = new ResizeObserver(scheduleDraw);
    resizeObserver.observe(target);
    window.addEventListener("resize", scheduleDraw);
    window.addEventListener("orientationchange", scheduleDraw);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleDraw);
      window.removeEventListener("orientationchange", scheduleDraw);

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null; // Reset so next mount's scheduleDraw isn't blocked
      }
    };
  }, [scheduleDraw]);

  return (
    <motion.canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity }}
      className={cn("absolute inset-0 h-full w-full", className)}
    />
  );
};
