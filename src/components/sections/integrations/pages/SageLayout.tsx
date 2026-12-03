import { systemPageCopy } from "@/content/integrations/systems";
import { ProductHero } from "../../product/ProductHero";
import { QuickBooksConnection } from "../quickbooks/QuickBooksConnection";
import { FeatureStack } from "../sage/FeatureStack";
import { SyncLanes } from "../sage/SyncLanes";
import { SystemQuoteBlock } from "../SystemExtras";
import { SystemHeroMedia } from "../SystemHeroMedia";
import type { SystemLayoutProps } from "../SystemPage";

/**
 * Sage 100, "your whole operation in sync": statement hero with the photo
 * and the sync panel, the switchboard of lanes by direction, the features as a
 * stack of sticky cards and the customer review.
 */
export function SageLayout({ system }: SystemLayoutProps) {
  return (
    <>
      <ProductHero
        content={system.hero}
        icon="sync"
        location={`${system.slug}-hero`}
        trail={systemPageCopy.trail}
        media={<div className="mx-auto grid w-full max-w-xl gap-8"><QuickBooksConnection variant="sage" label={systemPageCopy.exampleLabel(system.name)} systemName={system.name} logoSrc="/brand/integrations/sage-icon.svg" /><SystemHeroMedia system={system} /></div>}
      />
      <SyncLanes system={system} />
      <FeatureStack id="features-title" section={{ ...systemPageCopy.features(system.name), items: system.features }} />
      {system.quote ? <SystemQuoteBlock quote={system.quote} highlight={system.name} /> : null}
    </>
  );
}
