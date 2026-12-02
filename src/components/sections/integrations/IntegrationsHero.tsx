import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/sections/product/Breadcrumbs";
import { Signature } from "@/components/sections/Signature";
import { HeroCtas, HeroEyebrow } from "@/components/sections/variants/HeroParts";
import type { ProductHeroContent } from "@/content/products/types";
import { IntegrationsOrbit } from "./IntegrationsOrbit";
import styles from "./IntegrationsHero.module.css";

export function IntegrationsHero({ content }: { content: ProductHeroContent }) {
  return (
    <section aria-labelledby="hero-title" data-surface="band" data-story-section className={styles.hero}>
      <Container width="wide" className={styles.layout}>
        <div className={styles.copy}>
          <Breadcrumbs current={content.breadcrumb} />
          <HeroEyebrow icon="sync">{content.eyebrow}</HeroEyebrow>
          <h1 id="hero-title" className={styles.title}>
            <Signature text={content.title} />
          </h1>
          <p className={styles.lead}>{content.lead}</p>
          <HeroCtas location="integrations-hero" />
        </div>
        <IntegrationsOrbit />
      </Container>
    </section>
  );
}
