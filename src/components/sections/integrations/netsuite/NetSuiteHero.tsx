import { QuickBooksConnection } from "../quickbooks/QuickBooksConnection";
import { Icon } from "@/components/icons/Icon";
import { Container } from "@/components/layout/Container";
import { systemPageCopy, type IntegrationSystem } from "@/content/integrations/systems";
import { cx } from "@/lib/utils/cx";
import backdrops from "../../backdrops.module.css";
import { Breadcrumbs } from "../../product/Breadcrumbs";
import { Signature } from "../../Signature";
import { HeroCtas, HeroEyebrow, HeroPlan } from "../../variants/HeroParts";
import styles from "./NetSuiteHero.module.css";

/** Rows per side keep the halves balanced; the full list is in the sync bridge. */
const SIDE_LIMIT = 3;

/** Horizontal document exchange; static data remains readable without motion. */
export function NetSuiteHero({ system }: { system: IntegrationSystem }) {
  const toSystem = system.sync.filter((row) => row.direction === "out").slice(0, SIDE_LIMIT);
  const toListaso = system.sync.filter((row) => row.direction === "in").slice(0, SIDE_LIMIT);
  const shared = system.sync.find((row) => row.direction === "both");
  const { hero } = system;

  return (
    <section aria-labelledby="hero-title" data-surface="band" data-story-section className={cx(backdrops.brandMesh, styles.hero)}>
      <span aria-hidden="true" className={styles.grid} />
      <Container width="wide" className={styles.layout}>
        <div data-reveal="group" className={styles.copy}>
          <Breadcrumbs data-reveal-item current={hero.breadcrumb} trail={systemPageCopy.trail} />
          <HeroEyebrow icon="sync">{hero.eyebrow}</HeroEyebrow>
          <h1 id="hero-title" data-reveal="mask" className="overflow-hidden text-display text-balance text-fg-heading">
            <span data-reveal-content className="block">
              <Signature text={hero.title} />
            </span>
          </h1>
          <p data-reveal-item className="max-w-xl text-lead text-fg-muted">
            {hero.lead}
          </p>
          <HeroPlan>{hero.plan}</HeroPlan>
          <HeroCtas location={`${system.slug}-hero`} secondary={hero.secondaryCta} />
        </div>

        <div data-reveal="media" className={styles.stage}>
          <QuickBooksConnection variant="netsuite" systemName={system.name} logoSrc="/brand/integrations/oracle-netsuite-icon.svg" label={systemPageCopy.exampleLabel(system.name)} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-line-subtle p-4">
              <p className="mb-3 text-small font-bold text-fg-heading">Listaso → NetSuite</p>
              <ul className="flex flex-col gap-2 text-small text-fg-muted">
                {toSystem.map((row) => <li key={row.item}>{row.item}</li>)}
              </ul>
            </div>
            <div className="rounded-lg border border-line-subtle p-4">
              <p className="mb-3 text-small font-bold text-fg-heading">NetSuite → Listaso</p>
              <ul className="flex flex-col gap-2 text-small text-fg-muted">
                {toListaso.map((row) => <li key={row.item}>{row.item}</li>)}
              </ul>
            </div>
          </div>
          {shared ? <p className="mt-4 flex items-center justify-center gap-2 text-small text-fg-muted"><Icon name="sync" size={16} />{shared.item}</p> : null}
        </div>
      </Container>
    </section>
  );
}
