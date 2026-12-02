"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./SapSyncGraphic.module.css";

gsap.registerPlugin(useGSAP);

type SyncRow = { item: string; direction: "in" | "out" | "both" };

/** Data lanes mirror the table exactly; the warehouse illustration is decorative. */
export function SapSyncGraphic({ rows, label, children }: { rows: readonly SyncRow[]; label: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ repeat: -1, repeatRefresh: true, paused: true });
      const tableRows = element.querySelectorAll<HTMLElement>("dl > div");
      element.querySelectorAll<HTMLElement>("[data-channel]").forEach((channel, index) => {
        const start = index * 2.8;
        const targets = [tableRows[index], channel].filter(Boolean);
        timeline.to(targets, { "--sync-highlight": 1, duration: 0.2 }, start)
          .to(targets, { "--sync-highlight": 0, duration: 0.3 }, start + 2.5);
        channel.querySelectorAll<HTMLElement>("[data-packet]").forEach((packet) => {
          const reverse = packet.dataset.reverse === "true";
          const distance = () => Math.max(0, (packet.parentElement?.clientWidth ?? 0) - 26);
          timeline.fromTo(packet, { x: () => reverse ? distance() : 0, opacity: 0 }, {
            keyframes: [
              { opacity: 1, duration: 0.2 },
              { x: () => reverse ? 0 : distance(), duration: 2, ease: "sine.inOut" },
              { opacity: 0, duration: 0.3 },
            ],
          }, start);
        });
      });
      const playback = () => timeline.paused(!visible || document.hidden);
      let visible = false;
      const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); }, { threshold: 0.15 });
      observer.observe(element);
      document.addEventListener("visibilitychange", playback);
      return () => { observer.disconnect(); document.removeEventListener("visibilitychange", playback); };
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root} className={`${styles.root} grid items-center gap-6 lg:grid-cols-2 lg:gap-10`}>
      {children}
    <div data-surface="band" className="overflow-hidden rounded-lg border border-line-subtle p-5 sm:p-6">
      <svg viewBox="0 0 520 180" role="img" aria-label={label} className="mb-5 w-full text-fg-accent">
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path opacity=".25" d="M25 164H495 M45 172H475" />
          <path fill="currentColor" fillOpacity=".06" d="M65 145V60L165 20 265 60V145H65Z M65 60H265 M90 145V85H150V145 M175 145V85H240V145" />
          <path fill="currentColor" fillOpacity=".08" opacity=".8" d="M98 103H140 M98 119H140 M183 103H232 M183 119H232 M285 125H315V80H405L438 110V145H285Z M405 80V112H438" />
          <circle cx="320" cy="145" r="13" /><circle cx="413" cy="145" r="13" />
          <path opacity=".3" d="M80 58L165 24 250 58 M78 70H252 M85 77H245" />
          <path d="M100 143V125H120V143 M124 143V125H144V143 M185 143V125H205V143 M209 143V125H229V143" />
          <rect x="146" y="38" width="38" height="14" rx="3" fill="currentColor" fillOpacity=".12" />
          <path d="M325 44H455 M445 35L455 44 445 53 M455 65H325 M335 56L325 65 335 74" />
        </g>
      </svg>
      <div aria-hidden="true" className="mb-4 flex justify-between text-small font-bold text-fg-heading"><span>SAP</span><span>Listaso</span></div>
      <div className="flex flex-col gap-4">
        {rows.map((row) => (
          <div key={row.item} data-channel className={styles.channel}>
            <p className="mb-1 text-small text-fg-muted">{row.item}</p>
            <div className={styles.lane} aria-hidden="true">
              <span className={styles.arrow}>{row.direction === "in" ? "→" : row.direction === "out" ? "←" : "↔"}</span>
              <span data-packet data-reverse={row.direction === "out"} className={styles.packet}><Truck reverse={row.direction === "out"} /></span>
              {row.direction === "both" ? <span data-packet data-reverse="true" className={`${styles.packet} ${styles.returnPacket}`}><Truck reverse /></span> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

function Truck({ reverse = false }: { reverse?: boolean }) {
  return <svg viewBox="0 0 28 20" width="26" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" style={{ transform: reverse ? "scaleX(-1)" : undefined }}>
    <path fill="var(--listaso-surface-page)" d="M2 3H17V15H2Z M17 7H22L26 11V15H17Z" />
    <path d="M19 8V11H25" /><circle cx="7" cy="16" r="2.5" fill="var(--listaso-surface-page)" /><circle cx="22" cy="16" r="2.5" fill="var(--listaso-surface-page)" />
  </svg>;
}
