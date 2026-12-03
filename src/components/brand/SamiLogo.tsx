import Image from "next/image";
import type { CSSProperties } from "react";
import { getSamiLogoAsset, type SamiLogoId } from "@/content/brand/sami";
import { cx } from "@/lib/utils/cx";
import styles from "./SamiLogo.module.css";

/**
 * Minimum rendered height of the SVG box. The artwork (isotype height H) is
 * 94/120 of the box, so these keep H at the manual's 24 px (horizontal) and
 * 16 px (isotype) digital minimums.
 */
const MIN_BOX_HEIGHT: Record<SamiLogoId, number> = {
  "sami-horizontal-light": 31,
  "sami-horizontal-dark": 31,
  "sami-isotype": 21,
};

type SamiLogoProps = {
  id: SamiLogoId;
  /**
   * Rendered height of the SVG box in px. Omit it only when a class sets
   * `--sami-logo-height` (for responsive sizes that never fall below the
   * minimum).
   */
  height?: number;
  /** Accessible name; "" when the same name is already written next to it. */
  alt: string;
  className?: string;
  /** Load immediately (above the fold). */
  eager?: boolean;
};

/**
 * Static SAMI logo from the manual v1.0 exports, rendered unchanged. The
 * wrapper completes the 0.25 H clear space on every side; never rotate,
 * animate, recolor or add effects to the artwork.
 */
export function SamiLogo({ id, height, alt, className, eager = false }: SamiLogoProps) {
  const asset = getSamiLogoAsset(id);
  if (height !== undefined && height < MIN_BOX_HEIGHT[id]) {
    throw new Error(`SamiLogo ${id} needs at least ${MIN_BOX_HEIGHT[id]}px; got ${height}px.`);
  }
  const style = height === undefined ? undefined : ({ "--sami-logo-height": `${height}px` } as CSSProperties);

  return (
    <span className={cx(styles.clearSpace, className)} style={style}>
      <Image
        src={asset.file}
        width={asset.width}
        height={asset.height}
        alt={alt}
        loading={eager ? "eager" : undefined}
        draggable={false}
        className={styles.art}
      />
    </span>
  );
}
