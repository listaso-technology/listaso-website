"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { BrandAsset } from "@/components/brand/BrandAsset";
import styles from "./QuickBooksConnection.module.css";

gsap.registerPlugin(useGSAP);

/** Local animation boundary: static logos and connections are present without JS. */
export function QuickBooksConnection({ label, systemName = "QuickBooks", logoSrc = "/brand/integrations/quickbooks-icon.svg", variant = "quickbooks" }: { label: string; systemName?: string; logoSrc?: string; variant?: "quickbooks" | "sage" | "acumatica" | "sap" | "netsuite" | "zoho" }) {
  const isZoho = variant === "zoho";
  const isNetSuite = variant === "netsuite";
  const isSage = variant === "sage";
  const isAcumatica = variant === "acumatica";
  const isSap = variant === "sap";
  const automaticOnly = isAcumatica || isSap || isNetSuite || isZoho;
  const routes = isZoho
    ? ["M110 130 C170 130 180 95 220 95 H420 C460 95 470 130 530 130", "M530 130 C470 130 460 165 420 165 H220 C180 165 170 130 110 130"]
    : isNetSuite
    ? ["M110 130 C185 130 205 70 260 70 S300 130 320 130 S350 70 390 70 S455 130 530 130", "M530 130 H110", "M110 130 C185 130 205 190 260 190 S300 130 320 130 S350 190 390 190 S455 130 530 130"]
    : isSap
    ? ["M110 130 L170 100 H470 L530 130", "M530 130 L470 160 H170 L110 130", "M110 130 L170 100 H470 L530 130", "M530 130 L470 160 H170 L110 130"]
    : isAcumatica
    ? ["M110 130 C180 50 250 210 320 130 S460 50 530 130", "M530 130 C460 210 390 50 320 130 S180 210 110 130"]
    : isSage
    ? ["M110 130 H210 Q230 130 230 110 V80 Q230 64 246 64 H394 Q410 64 410 80 V110 Q410 130 430 130 H530", "M530 130 H430 Q410 130 410 150 V180 Q410 196 394 196 H246 Q230 196 230 180 V150 Q230 130 210 130 H110"]
    : ["M110 130 C250 40 390 40 530 130", "M530 130 C390 220 250 220 110 130"];
  const rootRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const userPaused = useRef(false);
  const pointerInside = useRef(false);
  const focusInside = useRef(false);
  const visible = useRef(false);
  const [paused, setPaused] = useState(false);
  const syncPlayback = () => tweenRef.current?.paused(userPaused.current || pointerInside.current || focusInside.current || !visible.current || document.hidden);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      const paths = Array.from(root.querySelectorAll<SVGPathElement>("[data-qb-path]"));
      const particles = Array.from(root.querySelectorAll<SVGGraphicsElement>("[data-qb-particle]"));
      const tracks = paths.map((path) => {
        const length = path.getTotalLength();
        return Array.from({ length: 257 }, (_, index) => path.getPointAtLength(length * index / 256));
      });
      const setters = particles.map((particle) => ({ x: gsap.quickSetter(particle, "x"), y: gsap.quickSetter(particle, "y") }));
      const clock = { progress: 0 };
      const render = () => tracks.forEach((track, index) => {
        const phase = (clock.progress + (isAcumatica ? 0 : index / tracks.length)) % 1;
        // Direction is fixed per channel; speed and position repeat smoothly.
        const progress = phase + Math.sin(phase * Math.PI * 2) * (isSage ? 0.055 : 0.02);
        const sample = progress * 256;
        const floor = Math.floor(sample);
        const from = track[floor];
        const to = track[Math.min(floor + 1, 256)];
        setters[index].x(from.x + (to.x - from.x) * (sample - floor));
        setters[index].y(from.y + (to.y - from.y) * (sample - floor));
      });
      render();
      if (context.conditions?.reduced) return;
      tweenRef.current = gsap.to(clock, { progress: 1, duration: isZoho ? 4.4 : isNetSuite ? 4.8 : isSap ? 4.2 : isAcumatica ? 6.2 : isSage ? 5.8 : 3.8, repeat: -1, ease: "none", paused: true, onUpdate: render });
      const observer = new IntersectionObserver(([entry]) => { visible.current = entry.isIntersecting; syncPlayback(); }, { threshold: 0.15 });
      observer.observe(root);
      document.addEventListener("visibilitychange", syncPlayback);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", syncPlayback); tweenRef.current = null; };
    });
    return () => media.revert();
  }, { scope: rootRef, dependencies: [variant], revertOnUpdate: true });

  return (
    <div ref={rootRef} className={styles.connection} data-connection-style={variant}
      onPointerEnter={(event) => { if (!automaticOnly && event.pointerType === "mouse") { pointerInside.current = true; syncPlayback(); } }}
      onPointerLeave={() => { pointerInside.current = false; syncPlayback(); }}
      onFocusCapture={() => { if (!automaticOnly) { focusInside.current = true; syncPlayback(); } }}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) { focusInside.current = false; syncPlayback(); } }}>
      <div role="img" aria-label={label} className={styles.diagram}>
        <svg viewBox="0 0 640 260" preserveAspectRatio="none" className={styles.wires} aria-hidden="true">
          {routes.map((path, index) => (
            <g key={`${index}-${path}`}>
              <path d={path} className={styles.wireGlow} />
              <path d={path} data-qb-path className={styles.wire} />
              {isZoho ? <g data-qb-particle className={styles.record}><rect x="-7" y="-7" width="14" height="14" rx="4" /><path d="M-3 0 L-1 2 3 -2" /></g> : isNetSuite ? <g data-qb-particle className={styles.document}><rect x="-6" y="-8" width="12" height="16" rx="2" /><path d="M-3 -3 H3 M-3 1 H3 M-3 5 H1" /></g> : isSap ? <rect data-qb-particle x="-9" y="-2.5" width="18" height="5" rx="2" className={styles.particle} /> : isAcumatica ? <path data-qb-particle d="M0 -4 L6 0 0 4 -6 0 Z" className={styles.particle} /> : isSage ? <rect data-qb-particle x="-5" y="-5" width="10" height="10" rx="2" className={styles.particle} /> : <circle data-qb-particle r="5.5" className={styles.particle} />}
              {!automaticOnly ? <path d={index === 0 ? "M320 60 l8 5 -8 5" : "M320 190 l-8 5 8 5"} className={styles.arrow} /> : null}
            </g>
          ))}
          {isZoho ? <g className={styles.workflow}>{[254, 298, 342, 386].map((x) => <g key={x}><rect x={x - 14} y="116" width="28" height="28" rx="7" /><path d={`M${x - 4} 130H${x + 4} M${x} 126V134`} /></g>)}<path d="M268 130H284 M312 130H328 M356 130H372" /></g> : null}
          {isNetSuite ? <g className={styles.relay}><circle cx="320" cy="130" r="21" /><path d="M310 125H330L325 120 M330 135H310L315 140" /></g> : null}
          {isAcumatica ? <g className={styles.handshake}><path d="M320 112 L350 130 320 148 290 130 Z" /><path d="M309 127 H331 M309 133 H331" className={styles.handshakeLines} /></g> : null}
          {isSap ? <g className={styles.sapMarkers}><path d="M282 123 V137 M320 123 V137 M358 123 V137" /><path d="M310 94 L320 100 310 106 M330 154 L320 160 330 166" /></g> : null}
          {isSage ? (
            <g className={styles.ports}>
              <circle cx="230" cy="64" r="4" /><circle cx="410" cy="64" r="4" />
              <circle cx="230" cy="196" r="4" /><circle cx="410" cy="196" r="4" />
              <path d="M288 112 H352 M288 130 H352 M288 148 H352" />
            </g>
          ) : null}
        </svg>
        <span className={`${styles.brand} ${styles.listaso}`}>
          <span className={styles.tile}><BrandAsset id="listaso-symbol-multicolor" height={88} alt="" className={styles.listasoLogo} /></span>
          <span className={styles.brandName}>Listaso</span>
        </span>
        <span className={`${styles.brand} ${styles.quickbooks}`}>
          <span className={styles.tile}><Image src={logoSrc} alt="" width={120} height={120} className={styles.qbLogo} /></span>
          <span className={styles.brandName}>{systemName}</span>
        </span>
      </div>
      {!automaticOnly ? <button type="button" className={styles.control} aria-label={paused ? "Resume sync animation" : "Pause sync animation"} aria-pressed={paused}
        onClick={() => { userPaused.current = !userPaused.current; setPaused(userPaused.current); syncPlayback(); }}>
        <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span> {paused ? "Resume motion" : "Pause motion"}
      </button> : null}
    </div>
  );
}
