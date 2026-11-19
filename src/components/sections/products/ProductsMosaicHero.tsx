import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Signature } from "@/components/sections/Signature";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/products/hub";
import { productsMosaic, type ProductMosaicTile } from "@/content/products/mosaic";
import { productCatalog } from "@/content/products/shared";
import { cx } from "@/lib/utils/cx";
import heroStyles from "./ProductsHub.module.css";
import styles from "./ProductsMosaicHero.module.css";

type PercentBox = ProductMosaicTile["frame"];

function unionBox(first: PercentBox, second: PercentBox): PercentBox {
  const left = Math.min(first.left, second.left);
  const top = Math.min(first.top, second.top);
  const right = Math.max(first.left + first.width, second.left + second.width);
  const bottom = Math.max(first.top + first.height, second.top + second.height);

  return { left, top, width: right - left, height: bottom - top };
}

function relativeBox(box: PercentBox, parent: PercentBox): CSSProperties {
  return {
    left: `${((box.left - parent.left) / parent.width) * 100}%`,
    top: `${((box.top - parent.top) / parent.height) * 100}%`,
    width: `${(box.width / parent.width) * 100}%`,
    height: `${(box.height / parent.height) * 100}%`,
  };
}

/** Product hero matching the designer's copy-left, connected-mosaic-right layout. */
export function ProductsMosaicHero() {
  return (
    <section aria-labelledby="products-title" data-surface="band" className={heroStyles.hero}>
      <span aria-hidden="true" className={cx(heroStyles.heroGlow, heroStyles.heroGlowAqua)} />
      <span aria-hidden="true" className={cx(heroStyles.heroGlow, heroStyles.heroGlowMagenta)} />

      <Container width="wide" className={heroStyles.heroLayout}>
        <div className={heroStyles.heroCopy} data-reveal="group">
          <p data-reveal-item className={heroStyles.eyebrow}>{hero.eyebrow}</p>
          <h1 data-reveal-item id="products-title" className={heroStyles.heroTitle}>
            <Signature text={hero.title} />
          </h1>
          <p data-reveal-item className={heroStyles.heroLead}>{hero.lead}</p>
          <div data-reveal-item className={heroStyles.heroActions}>
            <Button href="#product-explorer" size="lg">{hero.explore}</Button>
            <a href="/integrations/" className={heroStyles.heroTextLink}>
              {hero.integrations} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div
          className={styles.stage}
          role="group"
          aria-labelledby="products-mosaic-title"
          style={{ "--mosaic-ratio": productsMosaic.aspectRatio } as CSSProperties}
        >
          <h2
            id="products-mosaic-title"
            className={styles.centerPanel}
            style={relativeBox(productsMosaic.centerFrame, { left: 0, top: 0, width: 100, height: 100 })}
          >
            <span>{productsMosaic.centerTitle.firstLine}</span>
            <strong>{productsMosaic.centerTitle.emphasis}</strong>
          </h2>

          <nav aria-label="Explore product areas" className={styles.productLinks}>
            {productsMosaic.tiles.map((tile, index) => {
              const bounds = unionBox(tile.frame, tile.badge);
              const product = productCatalog[tile.product];

              return (
                <a
                  key={tile.id}
                  href={product.href}
                  aria-label={`Explore ${product.name}`}
                  className={styles.tile}
                  style={{
                    ...relativeBox(bounds, { left: 0, top: 0, width: 100, height: 100 }),
                    "--tile-delay": `${120 + index * 80}ms`,
                  } as CSSProperties}
                  data-analytics-event="product_card_click"
                  data-analytics-label={product.name}
                  data-analytics-location="products-mosaic-hero"
                >
                  <Image
                    src={tile.image}
                    alt=""
                    width={tile.imageSize[0]}
                    height={tile.imageSize[1]}
                    sizes="(max-width: 1024px) 90vw, 48vw"
                    className={styles.tileImage}
                    style={relativeBox(tile.frame, bounds)}
                  />
                  <span className={styles.badge} style={relativeBox(tile.badge, bounds)}>
                    {tile.label}
                  </span>
                </a>
              );
            })}

          </nav>
        </div>
      </Container>
    </section>
  );
}
