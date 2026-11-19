"use client";

import { useEffect, useRef } from "react";
import type { EditorialVideo as Clip } from "@/content/media/video";
import { cx } from "@/lib/utils/cx";

/**
 * Decorative clip that fills a positioned frame. The poster shows at once;
 * the file is only requested and played while at least a third of the frame
 * is on screen and the tab is visible. With reduced motion it never plays
 * and the poster stays. No visible control (decision by Erick, 18 Nov 2026).
 */
export function EditorialVideo({ clip, className }: { clip: Clip; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const sync = () => {
      if (!inView || document.hidden || motion.matches || video.error) {
        video.pause();
        return;
      }
      if (!video.getAttribute("src")) video.src = clip.src;
      void video.play().catch(() => undefined);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.33 });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [clip.src]);

  return (
    <video
      ref={videoRef}
      width={clip.width}
      height={clip.height}
      poster={clip.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      className={cx("absolute inset-0 h-full w-full object-cover", className)}
    />
  );
}
