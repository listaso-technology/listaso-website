import Image from "next/image";
import styles from "./PreSalesHeroArtwork.module.css";

const base = "/images/products/pre-sales/hero";

/**
 * Pre-sales hero motion graphic, built from Marketing's composition: the
 * tablet photo, the product card and the catalog card. A tap on the tablet
 * sends a pulse to the product card's “+” control (CSS only, 7.2s loop).
 * The photo carries the alt text; the cards are decorative sample UI, not copy.
 * With reduced motion everything stays in its final, static position.
 */
export function PreSalesHeroArtwork() {
  return (
    <div data-reveal="media" className={styles.artwork}>
      <picture className={styles.photo}>
        <source
          type="image/webp"
          srcSet={[520, 780, 1041].map((w) => `${base}/sales-rep-tablet-catalog-store-aisle-${w}.webp ${w}w`).join(", ")}
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 22rem, 70vw"
        />
        <Image
          src={`${base}/sales-rep-tablet-catalog-store-aisle-780.webp`}
          width={1041}
          height={1275}
          alt="A sales rep taps a product in the order catalog on a rugged tablet in a store aisle"
          sizes="(min-width: 1024px) 34vw, (min-width: 640px) 22rem, 70vw"
          loading="eager"
          fetchPriority="high"
          className={styles.photoImage}
        />
      </picture>

      <span aria-hidden="true" className={styles.tap}>
        <span />
      </span>

      <span aria-hidden="true" className={`${styles.card} ${styles.product}`}>
        <span className={styles.cardInner}>
          <picture>
            <source
              type="image/webp"
              srcSet={`${base}/product-card-orange-juice-320.webp 320w, ${base}/product-card-orange-juice-640.webp 640w`}
              sizes="(min-width: 1024px) 15vw, 40vw"
            />
            <Image
              src={`${base}/product-card-orange-juice-640.webp`}
              width={1472}
              height={1500}
              alt=""
              sizes="(min-width: 1024px) 15vw, 40vw"
              className={styles.cardImage}
            />
          </picture>
          <span className={styles.addPulse} />
        </span>
      </span>

      <span aria-hidden="true" className={`${styles.card} ${styles.catalog}`}>
        <span className={styles.cardInner}>
          <Image src={`${base}/catalog-card.svg`} width={240} height={169} alt="" className={styles.cardImage} />
        </span>
      </span>
    </div>
  );
}
