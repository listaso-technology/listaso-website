import Image from "next/image";
import styles from "./InventoryHeroArtwork.module.css";

const base = "/images/products/inventory/hero";
const sizes = "(min-width: 1024px) 40vw, (min-width: 640px) 27rem, 92vw";

/**
 * Inventory hero motion graphic, built from Marketing's composition: the
 * warehouse photo (with its Receive, Pick & Pack and truck-load badges) and
 * the receiving form card. 7.2s CSS loop that walks one receipt through the
 * warehouse: warehouse selected → reference entered → the box is scanned →
 * Receive → Pick & Pack → loaded on the truck. The photo carries the alt
 * text; the card is decorative sample UI. Static with reduced motion.
 */
export function InventoryHeroArtwork() {
  return (
    <div data-reveal="media" className={styles.artwork}>
      <picture className={styles.photo}>
        <source
          type="image/webp"
          srcSet={[520, 780, 1041]
            .map((w) => `${base}/warehouse-worker-scanning-receiving-pick-pack-${w}.webp ${w}w`)
            .join(", ")}
          sizes={sizes}
        />
        <Image
          src={`${base}/warehouse-worker-scanning-receiving-pick-pack-780.webp`}
          width={1041}
          height={1275}
          alt="A warehouse worker scans incoming boxes with a handheld barcode scanner while a teammate moves a loaded pallet jack toward the truck dock"
          sizes={sizes}
          loading="eager"
          fetchPriority="high"
          className={styles.photoImage}
        />
      </picture>

      <span aria-hidden="true" className={styles.stage}>
        <span className={`${styles.ring} ${styles.receive}`} />
        <span className={`${styles.ring} ${styles.pick}`} />
        <span className={`${styles.ring} ${styles.truck}`} />
        <span className={styles.scan}><span /></span>
      </span>

      <span aria-hidden="true" className={styles.card}>
        <span className={styles.cardInner}>
          <Image
            src={`${base}/warehouse-ref-number-form-card-820.webp`}
            width={820}
            height={317}
            alt=""
            sizes="(min-width: 1024px) 26vw, 60vw"
            className={styles.cardImage}
          />
          <span className={`${styles.field} ${styles.fieldWarehouse}`} />
          <span className={`${styles.field} ${styles.fieldRef}`} />
          <span className={styles.caret} />
        </span>
      </span>
    </div>
  );
}
