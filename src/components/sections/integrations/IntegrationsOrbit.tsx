"use client";

import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useId, useRef, useState, type CSSProperties } from "react";
import { BrandAsset } from "@/components/brand/BrandAsset";
import { accountingSystems } from "@/content/products/shared";
import styles from "./IntegrationsOrbit.module.css";

gsap.registerPlugin(useGSAP);

type Point = readonly [number, number];
const marks: Record<string, { file: string; position: Point; compact: Point; size: number }> = {
  "/accountmate/": { file: "accountmate", position: [18, 18], compact: [17, 16], size: 1 },
  "/quickbooks/": { file: "quickbooks", position: [50, 12], compact: [50, 16], size: 1 },
  "/sage/": { file: "sage", position: [82, 18], compact: [83, 16], size: 1 },
  "/netsuite/": { file: "oracle-netsuite", position: [82, 50], compact: [83, 50], size: 1 },
  "/zoho/": { file: "zoho", position: [82, 82], compact: [83, 82], size: 1 },
  "/sap/": { file: "sap", position: [50, 88], compact: [50, 82], size: 1 },
  "/acctivate/": { file: "acctivate", position: [18, 82], compact: [17, 82], size: 1 },
  "/acumatica/": { file: "acumatica", position: [18, 50], compact: [17, 50], size: 1 },
};
const point = ([x, y]: Point) => `${x * 8} ${y * 6}`;
const center: Point = [50, 50];

/** One coordinate source keeps every connector attached to its logo at both sizes. */
function Network({ compact, gradientId }: { compact: boolean; gradientId: string }) {
  const at = (slug: string) => compact ? marks[slug].compact : marks[slug].position;
  return (
    <svg aria-hidden="true" viewBox="0 0 800 600" preserveAspectRatio="none" className={compact ? styles.compactNetwork : styles.desktopNetwork} data-network={compact ? "compact" : "desktop"}>
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="800" y2="600">
          <stop offset="0%" stopColor="var(--listaso-link-on-band)" />
          <stop offset="100%" stopColor="var(--listaso-white)" />
        </linearGradient>
      </defs>
      <circle cx="400" cy="300" r="91" className={styles.coreRing} />
      <path d="M288 288 V272 H304 M496 272 H512 V288 M512 312 V328 H496 M304 328 H288 V312" className={styles.coreBrackets} />
      {accountingSystems.map((system) => {
        const route = `M${point(center)} L${point(at(system.href))}`;
        return (
          <g key={system.href} data-connection={system.href}>
            <path d={route} className={styles.spokeGlow} />
            <path d={route} data-flow-route stroke={`url(#${gradientId})`} className={styles.spoke} />
            <circle r="7" className={styles.particle} data-flow-particle cx="400" cy="300" />
          </g>
        );
      })}
    </svg>
  );
}

export function IntegrationsOrbit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Tween | null>(null);
  const pausedRef = useRef(false);
  const pointerRef = useRef(false);
  const focusRef = useRef(false);
  const visibleRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const gradientId = useId().replace(/:/g, "");

  const syncPlayback = () => {
    timelineRef.current?.paused(pausedRef.current || pointerRef.current || focusRef.current || !visibleRef.current || document.hidden);
  };

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add({ compact: "(max-width: 639px)", fullMotion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      const network = root.querySelector(`[data-network="${context.conditions?.compact ? "compact" : "desktop"}"]`);
      if (!network) return;
      const paths = Array.from(network.querySelectorAll<SVGPathElement>("[data-flow-route]"));
      const particles = Array.from(network.querySelectorAll<SVGCircleElement>("[data-flow-particle]"));
      // Sample geometry once, so the loop only writes transforms; no layout reads per frame.
      const tracks = paths.map((path) => {
        const length = path.getTotalLength();
        return Array.from({ length: 513 }, (_, i) => path.getPointAtLength(length * i / 512));
      });
      const setters = particles.map((particle) => {
        gsap.set(particle, { attr: { cx: 0, cy: 0 } });
        return { x: gsap.quickSetter(particle, "x"), y: gsap.quickSetter(particle, "y"), opacity: gsap.quickSetter(particle, "opacity") };
      });
      const clock = { progress: 0 };
      const render = () => tracks.forEach((track, index) => {
        // All direct round trips last 3.6s with evenly spaced phases. Points
        // near a logo are masked by its surface while others stay in transit.
        const journey = (clock.progress + index / tracks.length) % 1;
        const position = (1 - Math.cos(journey * Math.PI * 2)) / 2;
        const sample = position * 512;
        const floor = Math.floor(sample);
        const start = track[floor];
        const end = track[Math.min(floor + 1, 512)];
        setters[index].x(start.x + (end.x - start.x) * (sample - floor));
        setters[index].y(start.y + (end.y - start.y) * (sample - floor));
        setters[index].opacity(1);
      });
      render();
      if (context.conditions?.reduced) return;
      const tween = gsap.to(clock, { progress: 1, duration: 3.6, repeat: -1, ease: "none", paused: true, onUpdate: render });
      timelineRef.current = tween;
      const observer = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting; syncPlayback(); }, { threshold: 0.1 });
      observer.observe(root);
      document.addEventListener("visibilitychange", syncPlayback);
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", syncPlayback);
        timelineRef.current = null;
      };
    });
    return () => media.revert();
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className={styles.orbit}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") { pointerRef.current = true; syncPlayback(); } }}
      onPointerLeave={() => { pointerRef.current = false; syncPlayback(); }}
      onFocusCapture={() => { focusRef.current = true; syncPlayback(); }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) { focusRef.current = false; syncPlayback(); } }}
    >
      <nav aria-label="Explore accounting system integrations" className={styles.diagram}>
        <Network compact={false} gradientId={`${gradientId}-desktop`} />
        <Network compact gradientId={`${gradientId}-compact`} />
        {accountingSystems.map((system) => {
          const mark = marks[system.href];
          return (
            <Link key={system.href} href={system.href} aria-label={`Explore ${system.label} integration`} className={styles.node}
              style={{ "--node-x": `${mark.position[0]}%`, "--node-y": `${mark.position[1]}%`, "--compact-x": `${mark.compact[0]}%`, "--compact-y": `${mark.compact[1]}%`, "--node-size": mark.size } as CSSProperties}
              data-analytics-event="integration_card_click" data-analytics-label={system.label} data-analytics-location="integrations-hero-orbit">
              <span className={styles.logoWell}>
                <Image src={`/brand/integrations/${mark.file}-icon.svg`} alt="" aria-hidden="true" width={120} height={120} loading="eager" className={styles.logo} />
              </span>
              <span className={styles.label}>{system.label}<span aria-hidden="true" className={styles.linkArrow}> ↗</span></span>
            </Link>
          );
        })}
        <span className={styles.center}>
          <BrandAsset id="listaso-symbol-multicolor" height={90} alt="Listaso" className={styles.centerLogo} />
        </span>
      </nav>
      <button type="button" className={styles.motionControl} aria-pressed={paused} aria-label={paused ? "Resume logo animation" : "Pause logo animation"}
        onClick={() => { pausedRef.current = !pausedRef.current; setPaused(pausedRef.current); syncPlayback(); }}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Resume motion" : "Pause motion"}
      </button>
    </div>
  );
}
