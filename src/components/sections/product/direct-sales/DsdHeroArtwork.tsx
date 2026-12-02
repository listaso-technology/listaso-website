import Image from "next/image";
import styles from "./DsdHeroArtwork.module.css";

const base = "/images/products/direct-sales/hero";

/**
 * Direct Store Delivery hero motion graphic, built from Marketing's
 * composition: the driver photo (with its “Tax 15%” tag) and the customer
 * card. 7.2s CSS loop that tells the sale: a tap on the phone → the tax tag
 * lights up → the belt printer's receipt shines as it prints → the customer
 * card confirms the visit. The photo carries the alt text; the card is
 * decorative sample UI. Static with reduced motion.
 */
export function DsdHeroArtwork() {
  return (
    <div data-reveal="media" className={styles.artwork}>
      <picture className={styles.photo}>
        <source
          type="image/webp"
          srcSet={[520, 780, 1041].map((w) => `${base}/driver-phone-sale-belt-printer-store-${w}.webp ${w}w`).join(", ")}
          sizes="(min-width: 1024px) 36vw, (min-width: 640px) 24rem, 72vw"
        />
        <Image
          src={`${base}/driver-phone-sale-belt-printer-store-780.webp`}
          width={1041}
          height={1275}
          alt="A route driver completes a store sale on his phone while a belt printer issues the invoice"
          sizes="(min-width: 1024px) 36vw, (min-width: 640px) 24rem, 72vw"
          loading="eager"
          fetchPriority="high"
          className={styles.photoImage}
        />
      </picture>

      <span aria-hidden="true" className={styles.tap}><span /></span>
      <span aria-hidden="true" className={styles.taxGlow} />
      <span aria-hidden="true" className={styles.receipt}><span /></span>

      <span aria-hidden="true" className={styles.card}>
        <span className={styles.cardInner}>
          <Image src={`${base}/customer-card.svg`} width={852} height={214} alt="" className={styles.cardImage} />
          <span className={styles.cardCheck} />
        </span>
      </span>
    </div>
  );
}
