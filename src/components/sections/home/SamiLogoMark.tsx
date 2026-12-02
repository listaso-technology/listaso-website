import { SamiLogo } from "@/components/brand/SamiLogo";
import { SamiLogoFormation } from "@/components/brand/SamiLogoFormation";
import { cx } from "@/lib/utils/cx";
import styles from "./SamiLogoMark.module.css";

/**
 * Horizontal Sami lockup for the dark Sami surfaces. The /sami/ hero plays
 * the approved short formation once (brand guidelines v1.0, §8); the Home
 * section keeps the static artwork.
 */
export function SamiLogoMark({ alt, size = "default" }: { alt: string; size?: "default" | "hero" }) {
  if (size === "hero") {
    return <SamiLogoFormation alt={alt} className={cx(styles.mark, styles.hero)} />;
  }
  return <SamiLogo id="sami-horizontal-dark" alt={alt} className={styles.mark} />;
}
