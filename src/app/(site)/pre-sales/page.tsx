import { FinalCta } from "@/components/sections/home/FinalCta";
import { HomeMotion } from "@/components/sections/home/HomeMotion";
import { IntegrationsBand } from "@/components/sections/product/IntegrationsBand";
import { PreSalesHeroArtwork } from "@/components/sections/product/pre-sales/PreSalesHeroArtwork";
import { StoreVisit } from "@/components/sections/product/pre-sales/StoreVisit";
import { RelatedRail } from "@/components/sections/product/RelatedRail";
import { BentoFeatures } from "@/components/sections/variants/BentoFeatures";
import { HeroEditorial } from "@/components/sections/variants/HeroEditorial";
import { NextPage } from "@/components/sections/variants/NextPage";
import { preSalesFeatureClips } from "@/content/media/pre-sales";
import { features, hero, metadata as content, related } from "@/content/products/pre-sales";
import { pageMetadata } from "@/lib/page-metadata";

// Content: docs/content/PRODUCT_CONTENT_CONTRACT.md. Layout variants: docs/design/SECTION_VARIANTS.md.
export const metadata = pageMetadata(content);

export default function PreSalesPage() {
  return (
    <>
      <HeroEditorial
        content={hero}
        icon="orders"
        location="pre-sales-hero"
        media={<PreSalesHeroArtwork />}
      />
      <BentoFeatures
        id="features-title"
        section={features}
        photos={preSalesFeatureClips}
      />
      <StoreVisit />
      <RelatedRail products={related} />
      <IntegrationsBand tone="alt" />
      <NextPage group="Products" current={content.path} />
      <FinalCta />
      <HomeMotion />
    </>
  );
}
