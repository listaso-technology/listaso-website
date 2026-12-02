import Image from "next/image";
import styles from "./DeliveryHeroArtwork.module.css";

const base = "/images/products/delivery/hero";

/**
 * Delivery hero motion graphic, built from Marketing's composition: the
 * delivery photo (with its signature panel) and the stop tracking card.
 * 7.2s CSS loop that follows one stop: “Started Driving” fills → the line
 * runs → “Stop Arrived” fills → a tap on the tablet → the signature panel
 * is captured (sweep + outline). The photo carries the alt text; the card
 * is decorative sample UI. Static with reduced motion.
 */
export function DeliveryHeroArtwork() {
  return (
    <div data-reveal="media" className={styles.artwork}>
      <picture className={styles.photo}>
        <source
          type="image/webp"
          srcSet={[520, 780, 1041].map((w) => `${base}/driver-customer-signature-tablet-hand-truck-${w}.webp ${w}w`).join(", ")}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 22rem, 72vw"
        />
        <Image
          src={`${base}/driver-customer-signature-tablet-hand-truck-780.webp`}
          width={1041}
          height={1275}
          alt="A delivery driver with a hand truck of boxes while the customer signs for the delivery on a rugged tablet"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 22rem, 72vw"
          loading="eager"
          fetchPriority="high"
          className={styles.photoImage}
        />
      </picture>

      <span aria-hidden="true" className={styles.tap}><span /></span>
      <span aria-hidden="true" className={styles.signature}><span /></span>

      <span aria-hidden="true" className={styles.card}>
        <span className={styles.cardInner}>
          <Image src={`${base}/stop-tracking-card.svg`} width={505} height={247} alt="" className={styles.cardImage} />
          <span className={`${styles.dot} ${styles.dotStart}`} />
          <span className={styles.line} />
          <span className={`${styles.dot} ${styles.dotArrived}`} />
        </span>
      </span>
    </div>
  );
}
