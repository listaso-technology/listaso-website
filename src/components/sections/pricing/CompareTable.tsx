"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/icons/Icon";
import { Button } from "@/components/ui/Button";
import { SamiBrandText } from "../product/sami/SamiBrandText";
import { Container } from "@/components/layout/Container";
import { board, compare, type Availability, type CompareGroup } from "@/content/pricing/plans";
import { cx } from "@/lib/utils/cx";
import { ProductSection } from "../product/ProductSection";
import { DossierHeader } from "../variants/DossierHeader";
import dossier from "../variants/dossier.module.css";
import styles from "./CompareTable.module.css";

/** Share of a group's rows included in a plan (0–1). */
const groupCoverage = (group: CompareGroup, plan: number) =>
  Number((group.rows.filter((row) => row.plans[plan] === "y").length / group.rows.length).toFixed(3));

function Mark({ value }: { value: Availability }) {
  if (value === "y") {
    return (
      <>
        <Icon name="check" size={20} className="mx-auto text-icon-accent" />
        <span className="sr-only">{compare.included}</span>
      </>
    );
  }
  if (value === "o") {
    return <span className="text-small font-semibold text-fg-accent">{compare.optional}</span>;
  }
  return (
    <>
      <span aria-hidden="true" className="text-body text-fg-muted">
        —
      </span>
      <span className="sr-only">{compare.notIncluded}</span>
    </>
  );
}

/**
 * Plan comparison grouped into native disclosures. Each category keeps its
 * semantic table; on narrow screens the plan columns scroll horizontally.
 * Each app row shows a meter per plan (share of its features included) that
 * fills as it scrolls in; hovering a cell highlights its row and plan column,
 * and the featured plan's column stays tinted.
 */
export function CompareTable() {
  const [selectedPlans, setSelectedPlans] = useState<Record<string, number>>({});
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
  }, []);
  const revealTitle = (details: HTMLDetailsElement) => {
    if (!details.open || !details.contains(document.activeElement)) return;
    if (scrollTimer.current) clearTimeout(scrollTimer.current);
    // Let the previously open category finish collapsing before locating the new title.
    scrollTimer.current = setTimeout(() => {
      if (!details.open) return;
      const summary = details.querySelector("summary");
      if (!summary) return;
      const header = document.querySelector("header");
      const offset = (header?.getBoundingClientRect().height ?? 72) + 8;
      const bounds = summary.getBoundingClientRect();
      if (bounds.top < offset || bounds.bottom > window.innerHeight) {
        window.scrollTo({ top: window.scrollY + bounds.top - offset,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380);
  };
  const titleId = `${compare.id}-title`;


  return (
    <ProductSection labelledBy={titleId} id={compare.id} tone="alt" className="scroll-mt-20">
      <Container width="wide" className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <DossierHeader id={titleId} eyebrow={compare.eyebrow} title={compare.title} />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-small text-fg-muted">
            <li className="flex items-center gap-2">
              <Icon name="check" size={20} className="text-icon-accent" />
              {compare.included}
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true">—</span>
              {compare.notIncluded}
            </li>
            <li className="flex items-center gap-2">
              <span className="font-semibold text-fg-accent">{compare.optional}</span>
            </li>
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {compare.groups.map((group, groupIndex) => (
            <details key={group.group} name="plan-comparison" className={styles.disclosure} open={groupIndex === 0} onToggle={(event) => revealTitle(event.currentTarget)}>
              <summary className={styles.summary}>
                <span className="min-w-0">
                  <span className={cx(dossier.bracket, "block text-h4 font-bold text-fg-heading")}>{group.group}</span>
                  <span className="mt-1 block text-small text-fg-muted">{group.rows.length} features</span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" className={styles.chevron}><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </summary>
              <div role="region" aria-label={group.group} tabIndex={0} className={styles.tableScroll}>
          <table data-selected-plan={selectedPlans[group.group]} className={cx(styles.table, "w-full table-fixed border-collapse text-left")}>
            <caption className="sr-only">
              {group.group} — {compare.title.emphasis} {compare.title.rest}
            </caption>
            <colgroup><col style={{ width: "40%" }} />{compare.columns.map((column) => <col key={column.name} style={{ width: "20%" }} />)}</colgroup>
            <thead>
              <tr>
                <th
                  scope="col"
                  className={cx(
                    "sticky left-0 z-20 border-b border-line-subtle bg-surface-page px-4 py-4 text-small font-bold tracking-widest text-fg-muted uppercase sm:px-6",
                  )}
                >
                  {compare.featureLabel}
                </th>
                {compare.columns.map((column, index) => (
                  <th
                    key={column.name}
                    scope="col"
                    className={cx(
                        "border-b border-line-subtle bg-surface-page px-3 py-2 text-center",
                      board.plans[index]?.featured && "shadow-[inset_0_4px_0_var(--listaso-action-primary)]",
                    )}
                  >
                    <button type="button" aria-pressed={selectedPlans[group.group] === index} onClick={() => setSelectedPlans((current) => ({ ...current, [group.group]: index }))} className={styles.planChoice}>
                    <span className={cx(styles.planName, "font-bold uppercase")}>{column.name}</span>
                    <span className={cx(styles.planPrice, "text-small text-fg-muted")}>{column.price}</span>
                    <span aria-hidden="true" className={cx(styles.groupMeter, "mt-3")}><span className={styles.groupMeterFill} style={{ "--cover": groupCoverage(group, index) } as CSSProperties} /></span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
                {group.rows.map((row) => (
                  <tr key={row.feature} className={cx(styles.row, "border-t border-line-subtle")}>
                    <th
                      scope="row"
                      className={cx(styles.featureCell, "bg-surface-page px-4 py-3 text-body font-normal text-fg-default sm:px-6")}
                    >
                      {row.feature}
                    </th>
                    {row.plans.map((value, index) => (
                      <td key={compare.columns[index].name} className="px-3 py-3 text-center">
                        <span aria-hidden="true" className={styles.cellPlan}>{compare.columns[index].name}</span>
                        <Mark value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
            </tbody>
          </table>
              </div>
            </details>
          ))}
        </div>
        <aside className="flex flex-col gap-6 rounded-md border border-line-subtle bg-surface-page p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <div className="flex max-w-2xl flex-col gap-2">
            <h3 className="text-h4 font-bold text-fg-heading"><SamiBrandText text={board.samiAddon.title} /></h3>
            <p className="text-body text-fg-muted">{board.samiAddon.text}</p>
          </div>
          <Button href={board.samiAddon.cta.href} variant="secondary" icon="arrow-right" className="w-full shrink-0 lg:w-auto" data-analytics-event="cta_sami_click" data-analytics-location="plans-comparison">
            <SamiBrandText text={board.samiAddon.cta.label} />
          </Button>
        </aside>
      </Container>
    </ProductSection>
  );
}
