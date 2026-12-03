"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/icons/Icon";
import { Container } from "@/components/layout/Container";
import { Signature } from "@/components/sections/Signature";
import { productCatalog } from "@/content/products/shared";
import { explorer, productGroups, productStoreLinks } from "@/content/products/hub";
import type { StoreLink } from "@/content/products/hub";
import type { ProductSlug } from "@/content/products/types";
import { FillPhoto } from "../variants/HeroParts";
import type { ProductPreview as ProductPreviewData } from "./productPreviews";
import styles from "./ProductsHub.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Previews = Record<ProductSlug, ProductPreviewData>;

const initialProduct: ProductSlug = "pre-sales";
const orderedProducts = productGroups.flatMap((group) => group.products) as ProductSlug[];
const productGroupLabel = Object.fromEntries(productGroups.flatMap((group) => group.products.map((slug) => [slug, group.label]))) as Record<ProductSlug, string>;

function groupStoreLinks(links: readonly StoreLink[]) {
  return links.reduce<Array<{ name: string; links: StoreLink[] }>>((groups, link) => {
    const group = groups.find((item) => item.name === link.name);
    if (group) group.links.push(link);
    else groups.push({ name: link.name, links: [link] });
    return groups;
  }, []);
}

/**
 * Stage for the selected product: its page's hero photo (or SAMI's example
 * question), the page headline and the position among all products. It is
 * re-keyed on change so the media and headline enter again (finite; instant
 * with reduced motion).
 */
function StageVisual({ preview }: { preview: ProductPreviewData }) {
  return preview.photo ? (
    <FillPhoto photo={preview.photo} sizes="(min-width: 1024px) 40vw, 92vw" />
  ) : (
    <div data-surface="sami" className={styles.samiScene}>
      {preview.question ? <span className={styles.samiQuestion}>{preview.question}</span> : null}
      <span className={styles.samiReply}>
        <span className={styles.samiName}>Sami</span>
        <span className={styles.samiDots}><span /><span /><span /></span>
      </span>
    </div>
  );
}

function ProductStage({ product, preview, previousProduct, previousPreview, transitionDirection }: {
  product: ProductSlug;
  preview: ProductPreviewData;
  previousProduct: ProductSlug | null;
  previousPreview: ProductPreviewData | null;
  transitionDirection: 1 | -1;
}) {
  const current = productCatalog[product];
  const position = orderedProducts.indexOf(product);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!previousProduct || !previousPreview || previousProduct === product) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timeline = gsap.timeline();
    const offset = transitionDirection * 34;
    timeline
      .fromTo("[data-stage-media]", { autoAlpha: 0, x: offset }, { autoAlpha: 1, x: 0, duration: 0.56, ease: "power3.out" }, 0)
      .to("[data-stage-media-exit]", { autoAlpha: 0, x: -offset, duration: 0.48, ease: "power2.out" }, 0)
      .fromTo("[data-stage-headline]", { autoAlpha: 0, x: offset * 0.55 }, { autoAlpha: 1, x: 0, duration: 0.46, ease: "power3.out" }, 0.08);

    return () => timeline.kill();
  }, { scope: stageRef, dependencies: [product, previousProduct, transitionDirection], revertOnUpdate: true });

  return (
    <div ref={stageRef} className={styles.stage} role="img" aria-label={`${current.name}: ${current.summary}`} data-media-slot={product}>
      {previousProduct && previousPreview && previousProduct !== product ? (
        <div data-stage-media-exit aria-hidden="true" className={styles.stageMedia}>
          <StageVisual preview={previousPreview} />
        </div>
      ) : null}
      <div key={product} data-stage-media aria-hidden="true" className={styles.stageMedia}>
        <StageVisual preview={preview} />
      </div>
      <span aria-hidden="true" className={styles.stageScrim} />
      <div aria-hidden="true" className={styles.stageTop}>
        <span className={styles.stageChip}>
          <Icon name={current.icon} size={16} />
          {current.name}
        </span>
        <span className={styles.stageGroup}>{productGroupLabel[product]}</span>
      </div>
      <p key={`${product}-headline`} data-stage-headline aria-hidden="true" className={styles.stageHeadline}>
        <Signature text={preview.headline} />
      </p>
      <span aria-hidden="true" className={styles.stageProgress}>
        {orderedProducts.map((slug, index) => (
          <span key={slug} data-state={index === position ? "active" : index < position ? "done" : undefined} />
        ))}
      </span>
    </div>
  );
}

function ProductPreview({ selected, preview, previousProduct, previousPreview, transitionDirection }: {
  selected: ProductSlug;
  preview: ProductPreviewData;
  previousProduct: ProductSlug | null;
  previousPreview: ProductPreviewData | null;
  transitionDirection: 1 | -1;
}) {
  const current = productCatalog[selected];
  const storeApps = groupStoreLinks(productStoreLinks[selected] ?? []);

  return (
    <div data-product-preview className={styles.productPreview}>
      <ProductStage product={selected} preview={preview} previousProduct={previousProduct} previousPreview={previousPreview} transitionDirection={transitionDirection} />
      <div data-preview-copy className={styles.previewBody}>
        <div aria-live="polite" aria-atomic="true">
          <p className={styles.previewKicker}>LISTASO PRODUCT</p>
          <h3 className={styles.previewTitle}>{current.name}</h3>
          <p className={styles.previewSummary}>{current.summary}</p>
        </div>
        {preview.highlights.length > 0 ? (
          <ul key={selected} className={styles.previewHighlights}>
            {preview.highlights.map((item) => (
              <li key={item.title}>
                <Icon name={item.icon} size={16} />
                {item.title}
              </li>
            ))}
          </ul>
        ) : null}
        <div className={styles.previewFooter}>
          {storeApps.length > 0 ? (
            <div className={styles.storeBlock}>
              <p className={styles.storeLabel}>{explorer.storeLabel}</p>
              <ul className={styles.storeList}>
                {storeApps.map((app) => (
                  <li
                    key={app.name}
                    className={styles.storeApp}
                    data-app-type={app.links.every((link) => link.store === "desktop") ? "desktop" : "mobile"}
                  >
                    <span className={styles.storeAppName}>{app.name}</span>
                    <span className={styles.storeBadges}>
                      {app.links.map((link) => {
                        if (link.store === "desktop") {
                          return (
                            <a key={link.store} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${explorer.openDesktopApp} (${explorer.desktopApp})`} className={styles.desktopAppLink}>
                              {explorer.openDesktopApp} <span aria-hidden="true">↗</span>
                            </a>
                          );
                        }
                        const isApple = link.store === "apple";
                        const storeName = isApple ? explorer.appStore : explorer.googlePlay;
                        return (
                          <a key={link.store} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${app.name} on ${storeName}`} className={styles.storeBadgeLink} data-store={link.store} data-analytics-event="external_appstore_click" data-analytics-label={app.name}>
                            <Image src={isApple ? "/images/store-badges/app-store.svg" : "/images/store-badges/google-play.svg"} alt="" aria-hidden="true" width={120} height={40} className={styles.storeBadge} />
                          </a>
                        );
                      })}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <a href={current.href} className={styles.previewLink} data-analytics-event="product_card_click" data-analytics-label={current.name}>
            {explorer.productLink} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/** Buttons and scroll steps share the preview state; each product keeps a direct link. */
export function ProductExplorer({ previews }: { previews: Previews }) {
  const [selected, setSelected] = useState<ProductSlug>(initialProduct);
  const [previousProduct, setPreviousProduct] = useState<ProductSlug | null>(null);
  const [transitionDirection, setTransitionDirection] = useState<1 | -1>(1);
  const selectedRef = useRef(selected);
  const sectionRef = useRef<HTMLElement>(null);
  const selectProduct = (product: ProductSlug, scrollDirection?: number) => {
    if (selectedRef.current === product) return;
    const currentIndex = orderedProducts.indexOf(selectedRef.current);
    const nextIndex = orderedProducts.indexOf(product);
    setTransitionDirection(scrollDirection === -1 || scrollDirection === 1 ? scrollDirection : nextIndex >= currentIndex ? 1 : -1);
    setPreviousProduct(selectedRef.current);
    selectedRef.current = product;
    setSelected(product);
  };

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        desktop: "(min-width: 1024px)",
        compact: "(max-width: 1023px)",
      },
      (context) => {
        const isCompact = context.conditions?.compact ?? false;
        const rows = gsap.utils.toArray<HTMLElement>("[data-product-slug]", sectionRef.current);

        rows.forEach((row) => {
          const slug = row.dataset.productSlug as ProductSlug;
          ScrollTrigger.create({
            trigger: row,
            start: isCompact ? "top 54%" : "top 58%",
            end: isCompact ? "bottom 46%" : "bottom 42%",
            onEnter: (self) => selectProduct(slug, self.direction),
            onEnterBack: (self) => selectProduct(slug, self.direction),
          });
        });
      },
    );

    return () => media.revert();
  }, { scope: sectionRef });

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        reduceMotion: "(prefers-reduced-motion: reduce)",
        fullMotion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const reduceMotion = context.conditions?.reduceMotion ?? false;
        const timeline = gsap.timeline();
        const copyPanels = gsap.utils.toArray<HTMLElement>("[data-preview-copy]", sectionRef.current);
        const copyOffset = reduceMotion ? 0 : transitionDirection * 22;
        timeline.fromTo(copyPanels, { autoAlpha: reduceMotion ? 1 : 0, x: copyOffset }, {
          autoAlpha: 1,
          x: 0,
          duration: reduceMotion ? 0 : 0.38,
          ease: "power3.out",
          stagger: reduceMotion ? 0 : 0.03,
          clearProps: "transform",
        });

        if (window.matchMedia("(max-width: 1023px)").matches) {
          ScrollTrigger.refresh();
        }
      },
    );

    return () => media.revert();
  }, { scope: sectionRef, dependencies: [selected, transitionDirection], revertOnUpdate: true });

  return (
    <section ref={sectionRef} id="product-explorer" aria-labelledby="products-explorer-title" className={styles.explorerSection}>
      <Container width="wide">
        <div data-reveal="group" className={styles.sectionIntro}>
          <p data-reveal-item className={styles.sectionEyebrow}>{explorer.eyebrow}</p>
          <h2 data-reveal-item id="products-explorer-title" className={styles.sectionTitle}><strong>{explorer.title.emphasis}</strong> {explorer.title.rest}</h2>
          <p data-reveal-item className={styles.sectionLead}>{explorer.lead}</p>
        </div>
        <div className={styles.explorerLayout}>
          <div className={styles.productList} aria-label="Listaso products">
            {productGroups.map((group) => (
              <div key={group.id} className={styles.productGroup}>
                <h3 className={styles.groupTitle}>{group.label}</h3>
                <ul>
                  {group.products.map((slug) => {
                    const product = productCatalog[slug];
                    const isSelected = selected === slug;
                    return (
                      <li key={slug} className={styles.productRow} data-product-slug={slug} data-selected={isSelected}>
                        <button type="button" aria-pressed={isSelected} onClick={() => selectProduct(slug)} className={styles.selectProduct}>
                          <span aria-hidden="true" className={styles.rowIcon}><Icon name={product.icon} size={24} /></span>
                          <span className={styles.rowCopy}>
                            <span className={styles.rowName}>{product.name}</span>
                            <span className={styles.rowSummary}>{product.summary}</span>
                          </span>
                        </button>
                        <a href={product.href} aria-label={`Open ${product.name} page`} className={styles.productDirectLink} data-analytics-event="product_card_click" data-analytics-label={product.name}>↗</a>
                        {isSelected ? <div className={styles.mobilePreview}><ProductPreview selected={selected} preview={previews[selected]} previousProduct={previousProduct} previousPreview={previousProduct ? previews[previousProduct] : null} transitionDirection={transitionDirection} /></div> : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.desktopPreview}>
            <ProductPreview selected={selected} preview={previews[selected]} previousProduct={previousProduct} previousPreview={previousProduct ? previews[previousProduct] : null} transitionDirection={transitionDirection} />
          </div>
        </div>
      </Container>
    </section>
  );
}
