"use client";

import type { PointerEvent } from "react";
import styles from "./HomeHeroConnections.module.css";

const connections = [
  { id: "route", path: "M 445 226 H 535 C 552 226 552 242 552 258 V 302 C 552 318 568 318 584 318 H 644", node: [644, 318] },
  { id: "delivery", path: "M 454 478 H 520 C 538 478 538 461 538 444 V 407 C 538 391 554 391 570 391 H 644", node: [644, 391] },
  { id: "order", path: "M 614 748 H 660 C 678 748 678 732 678 714 V 694 C 678 678 694 678 710 678 H 748", node: [748, 678] },
] as const;

function updatePointer(event: PointerEvent<SVGSVGElement>) {
  if (event.pointerType !== "mouse") return;

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 900;
  const y = ((event.clientY - bounds.top) / bounds.height) * 1000;
  event.currentTarget.style.setProperty("--pointer-x", `${x}`);
  event.currentTarget.style.setProperty("--pointer-y", `${y}`);
}

/** Decorative SVG connectors layered over the Home hero artwork. */
export function HomeHeroConnections() {
  return (
    <svg
      aria-hidden="true"
      className={styles.connections}
      onPointerMove={updatePointer}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--pointer-x");
        event.currentTarget.style.removeProperty("--pointer-y");
      }}
      viewBox="0 0 900 1000"
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <filter id="home-hero-connector-shadow" x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <linearGradient id="home-hero-connector" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--listaso-text-on-band-muted)" stopOpacity="0.88" />
          <stop offset="100%" stopColor="var(--listaso-link-on-band)" stopOpacity="0.72" />
        </linearGradient>
        <radialGradient id="home-hero-pointer-glow">
          <stop offset="0%" stopColor="var(--listaso-link-on-band)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--listaso-link-on-band)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle className={styles.pointerGlow} cx="var(--pointer-x, -200)" cy="var(--pointer-y, -200)" r="105" fill="url(#home-hero-pointer-glow)" />

      {connections.map(({ id, path, node }) => (
        <g className={styles.connection} key={id}>
          <path className={styles.contrastUnderlay} d={path} filter="url(#home-hero-connector-shadow)" />
          <path className={styles.base} d={path} pathLength="1" />
          <path className={styles.flow} d={path} pathLength="1" />
          <circle className={styles.nodeHalo} cx={node[0]} cy={node[1]} r="12" />
          <circle className={styles.node} cx={node[0]} cy={node[1]} r="7" />
        </g>
      ))}
    </svg>
  );
}
