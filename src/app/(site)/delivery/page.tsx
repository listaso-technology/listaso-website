import { FinalCta } from "@/components/sections/home/FinalCta";
import { HomeMotion } from "@/components/sections/home/HomeMotion";
import { DeliveryHeroArtwork } from "@/components/sections/product/delivery/DeliveryHeroArtwork";
import { WhyItMatters } from "@/components/sections/product/delivery/WhyItMatters";
import { IntegrationsBand } from "@/components/sections/product/IntegrationsBand";
import { RelatedProducts } from "@/components/sections/product/RelatedProducts";
import { FeatureIndex } from "@/components/sections/variants/FeatureIndex";
import { HeroEditorial } from "@/components/sections/variants/HeroEditorial";
import { NextPage } from "@/components/sections/variants/NextPage";
import { deliveryFeaturesClip } from "@/content/media/delivery";
import { features, hero, metadata as content, related } from "@/content/products/delivery";
import { pageMetadata } from "@/lib/page-metadata";

// Content: docs/content/PRODUCT_CONTENT_CONTRACT.md. Layout variants: docs/design/SECTION_VARIANTS.md.
export const metadata = pageMetadata(content);

export default function DeliveryPage() {
  return (
    <>
      <HeroEditorial
        content={hero}
        icon="delivery"
        location="delivery-hero"
        media={<DeliveryHeroArtwork />}
      />
      <FeatureIndex id="features-title" section={features} photo={deliveryFeaturesClip} />
      <WhyItMatters />
      <RelatedProducts products={related} />
      <IntegrationsBand />
      <NextPage group="Products" current={content.path} />
      <FinalCta />
      <HomeMotion />
    </>
  );
}
