import Image from "next/image";
import styles from "./HomeHeroArtwork.module.css";

/** Decorative composition supplied by Marketing; sample interface values are not page copy. */
export function HomeHeroArtwork() {
  return (
    <div data-reveal="media" className={styles.artwork} aria-hidden="true">
      <div className={styles.photoFrame}>
        <Image
          src="/images/home/hero/warehouse-hero.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 639px) calc((100vw - 2rem) * 0.86), (max-width: 1023px) 34rem, 42vw"
          className={styles.photo}
        />
      </div>

      <Image
        src="/images/home/hero/connector.svg"
        alt=""
        width={104}
        height={120}
        className={`${styles.connector} ${styles.connectorTop}`}
      />
      <Image
        src="/images/home/hero/connector.svg"
        alt=""
        width={104}
        height={120}
        className={`${styles.connector} ${styles.connectorMiddle}`}
      />
      <Image
        src="/images/home/hero/connector.svg"
        alt=""
        width={104}
        height={120}
        className={`${styles.connector} ${styles.connectorBottom}`}
      />

      <Image
        src="/images/home/hero/route-load.svg"
        alt=""
        width={313}
        height={186}
        className={`${styles.card} ${styles.routeLoad}`}
      />
      <Image
        src="/images/home/hero/delivery-status.svg"
        alt=""
        width={316}
        height={192}
        className={`${styles.card} ${styles.deliveryStatus}`}
      />
      <Image
        src="/images/home/hero/product-order.svg"
        alt=""
        width={302}
        height={155}
        className={`${styles.card} ${styles.productOrder}`}
      />
      <Image
        src="/images/home/hero/order-summary.svg"
        alt=""
        width={288}
        height={138}
        className={`${styles.card} ${styles.orderSummary}`}
      />
    </div>
  );
}
