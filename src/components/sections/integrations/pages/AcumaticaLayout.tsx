import { systemPageCopy } from "@/content/integrations/systems";
import { BentoFeatures } from "../../variants/BentoFeatures";
import { ProductHero } from "../../product/ProductHero";
import { QuickBooksConnection } from "../quickbooks/QuickBooksConnection";
import { SpecSheet, type SpecItem } from "../../variants/SpecSheet";
import { SyncList, SyncSummary } from "../SyncFacts";
import { SyncTable } from "../SyncTable";
import { syncGroups } from "../syncData";
import type { SystemLayoutProps } from "../SystemPage";

/**
 * Acumatica, "one connected workflow": case-study hero with the sync panel
 * on the photo, the fact sheet (summary + one list per direction), the bento
 * of features and the lane table.
 */
export function AcumaticaLayout({ system, photo }: SystemLayoutProps) {
  const facts: SpecItem[] = syncGroups(system).map((group) => ({
    label: group.label,
    value: <SyncList items={group.rows.map((row) => row.item)} both={group.direction === "both"} />,
  }));

  return (
    <>
      <ProductHero
        content={system.hero}
        icon="sync"
        location={`${system.slug}-hero`}
        trail={systemPageCopy.trail}
        media={<div className="mx-auto w-full max-w-xl"><QuickBooksConnection variant="acumatica" label={systemPageCopy.exampleLabel(system.name)} systemName={system.name} logoSrc="/brand/integrations/acumatica-icon.svg" /></div>}
      />
      <SpecSheet label={systemPageCopy.sync(system.name).eyebrow} intro={<SyncSummary system={system} />} items={facts} overlap={false} />
      <BentoFeatures
        id="features-title"
        section={{ ...systemPageCopy.features(system.name), items: system.features }}
        photos={[photo]}
      />
      <SyncTable system={system} />
    </>
  );
}
