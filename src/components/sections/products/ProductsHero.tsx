import { Container } from "@/components/layout/Container";
import { BrandAsset } from "@/components/brand/BrandAsset";
import { Signature } from "@/components/sections/Signature";
import type { BrandAssetId } from "@/content/brand/assets";
import type { ProductSlug } from "@/content/products/types";
import { productsOverview } from "@/content/products/hub";
import { productCatalog } from "@/content/products/shared";
import { cx } from "@/lib/utils/cx";
import styles from "./ProductsHub.module.css";

const steps = ["Sales", "Inventory", "Delivery", "Back Office"] as const;

/** Official product marks link to their corresponding product pages. */
const orbitMarks = [
  { id: "product-van-sales", product: "pre-sales" },
  { id: "product-advanced-inventory", product: "inventory" },
  { id: "product-delivery", product: "delivery" },
  { id: "product-warehouse-inventory", product: "back-office" },
] as const satisfies readonly { id: BrandAssetId; product: ProductSlug }[];

/**
 * Secondary Products overview on the brand band. The interactive infographic
 * precedes the heading and description; official product marks navigate to
 * their product pages. Motion is finite on load and scroll-linked for the
 * orbit; static with reduced motion.
 */
export function ProductsHero() {
  return (
    <section aria-labelledby="products-overview-title" data-surface="band" className={styles.hero}>
      <span aria-hidden="true" className={cx(styles.heroGlow, styles.heroGlowAqua)} />
      <span aria-hidden="true" className={cx(styles.heroGlow, styles.heroGlowMagenta)} />
      <Container width="wide" className={styles.heroLayout}>
        <div className={styles.heroDiagram} role="group" aria-label="Explore Listaso products by workflow">
          <svg className={styles.diagramLines} viewBox="0 0 600 560" fill="none" aria-hidden="true" focusable="false">
            <circle className={styles.diagramOrbit} cx="300" cy="282" r="180" />
            <path className={styles.diagramPath} pathLength={1} d="M100 145 C230 95 390 95 500 145 M500 145 C565 235 555 345 500 420 M500 420 C375 490 220 490 100 420 M100 420 C45 330 50 235 100 145" />
            <path className={styles.diagramCross} d="M100 145 C230 245 370 310 500 420 M500 145 C375 245 220 310 100 420" />
            <circle className={styles.diagramRing} pathLength={1} cx="300" cy="282" r="126" />
            <circle className={styles.diagramRing} pathLength={1} cx="300" cy="282" r="98" />
          </svg>
          <nav className={styles.orbit} aria-label="Product pages">
            {orbitMarks.map(({ id, product: slug }, index) => {
              const product = productCatalog[slug];

              return (
                <a
                  key={id}
                  href={product.href}
                  aria-label={`Explore ${product.name}`}
                  className={cx(styles.orbitTile, styles[`orbit${index + 1}`])}
                  data-analytics-event="product_card_click"
                  data-analytics-label={product.name}
                  data-analytics-location="products-workflow-infographic"
                >
                  <span className={styles.orbitMark}>
                    <BrandAsset id={id} height={48} alt="" />
                  </span>
                </a>
              );
            })}
          </nav>
          <div className={styles.diagramCenter}>
            <span aria-hidden="true" className={styles.centerHalo} />
            <BrandAsset id="listaso-symbol-white" height={48} alt="" className={styles.diagramMark} />
            <span>Listaso</span>
          </div>
          {steps.map((step, index) => (
            <div key={step} className={`${styles.diagramNode} ${styles[`node${index + 1}`]}`}>
              <span className={styles.nodeNumber}>0{index + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>

        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{productsOverview.eyebrow}</p>
          <h2 id="products-overview-title" className={styles.heroTitle}>
            <Signature text={productsOverview.title} />
          </h2>
          <p className={styles.heroLead}>{productsOverview.lead}</p>
        </div>
      </Container>
    </section>
  );
}
