import { FinalCta } from "@/components/sections/home/FinalCta";
import { HomeMotion } from "@/components/sections/home/HomeMotion";
import { AlsoSection, SyncDirections, SystemIndex } from "@/components/sections/integrations/HubSections";
import { IntegrationsHero } from "@/components/sections/integrations/IntegrationsHero";
import { Marquee } from "@/components/sections/variants/Marquee";
import { hero, metadata as content, systemsSection } from "@/content/integrations/hub";
import { accountingSystems } from "@/content/products/shared";
import { productsBridge } from "@/content/integrations/hub";
import { Container } from "@/components/layout/Container";
import { Signature } from "@/components/sections/Signature";
import { pageMetadata } from "@/lib/page-metadata";

// Content, sources and viability notes: docs/content/INTEGRATIONS_CONTENT_CONTRACT.md.
export const metadata = pageMetadata(content);

export default function IntegrationsPage() {
  return (
    <>
      <IntegrationsHero content={hero} />
      <SyncDirections />
      <Marquee
        items={accountingSystems.map((system) => ({ label: system.label }))}
        label={systemsSection.eyebrow}
        variant="display"
      />
      <SystemIndex />
      <AlsoSection />
      <section aria-labelledby="integrations-products-title" className="bg-surface-alt py-16 lg:py-24">
        <Container data-reveal="group" className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-reveal-item className="max-w-2xl">
            <p className="text-small font-extrabold uppercase tracking-[0.14em] text-fg-accent">{productsBridge.eyebrow}</p>
            <h2 id="integrations-products-title" className="mt-3 text-h2 text-fg-heading"><Signature text={productsBridge.title} /></h2>
            <p className="mt-4 text-lead text-fg-muted">{productsBridge.lead}</p>
          </div>
          <a data-reveal-item href="/products/" className="inline-flex min-h-12 items-center font-bold text-link underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus-ring" data-analytics-event="cta_secondary_click" data-analytics-location="integrations-products">
            {productsBridge.cta} <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </Container>
      </section>
      <FinalCta />
      <HomeMotion />
    </>
  );
}
