import type { CSSProperties } from "react";
import styles from "./SamiThinking.module.css";

/**
 * The nine dots of the Sami isotype, from the official export (centre,
 * radius and fill-opacity), drawn in order from the smallest to the largest.
 */
const DOTS = [
  [73.86, 36, 3, 0.45],
  [60, 28, 3.5, 0.52],
  [46.14, 36, 4, 0.59],
  [46.14, 52, 4.5, 0.66],
  [60, 60, 5, 0.73],
  [73.86, 68, 5.5, 0.8],
  [73.86, 84, 6, 0.87],
  [60, 92, 6.5, 0.94],
  [46.14, 84, 7, 1],
] as const;

/**
 * "Thinking" indicator (Sami brand guidelines v1.0, §8): the nine dots of the
 * hidden S appear in sequence and then pulse while Sami processes. White
 * dots with the isotype's own opacities, for contrast on the chat bubble
 * (Erick, 18 Nov 2026). Decorative; static with reduced motion.
 */
export function SamiThinking({ className }: { className?: string }) {
  return (
    <svg viewBox="36 18 48 92" aria-hidden="true" focusable="false" className={[styles.thinking, className].filter(Boolean).join(" ")}>
      {DOTS.map(([cx, cy, r, opacity], index) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r={r}
          fill="#FFFFFF"
          fillOpacity={opacity}
          className={styles.dot}
          style={{ "--i": index } as CSSProperties}
        />
      ))}
    </svg>
  );
}
