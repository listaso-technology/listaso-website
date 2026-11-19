import { Icon, type IconName } from "@/components/icons/Icon";
import { Container } from "@/components/layout/Container";
import type { featureCategories } from "@/content/products/direct-sales";
import type { FeatureSection } from "@/content/products/types";
import { SectionHeader } from "../../SectionHeader";
import { ProductSection } from "../ProductSection";

/** One marker per category, in category order (inventory, stops, sales and payments). */
const CATEGORY_ICONS: readonly IconName[] = ["warehouse", "delivery", "orders"];

/**
 * DSD features grouped by the outcome they deliver. Every category and every
 * feature stays visible (no disclosure), so the page reads as “what you get”
 * at a glance: the category title states the result, its three features
 * explain how. Approved copy only (PRODUCT_CONTENT_CONTRACT).
 */
export function FeatureCategories({ section, categories }: { section: FeatureSection; categories: typeof featureCategories }) {
  return (
    <ProductSection labelledBy="features-title" tone="alt">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader id="features-title" eyebrow={section.eyebrow} title={section.title} lead={section.lead} />
        <div data-reveal="group" className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {categories.map((category, index) => (
            <article
              data-reveal-item
              key={category.title}
              aria-labelledby={`dsd-category-${index}`}
              className="relative flex flex-col overflow-clip rounded-xl border border-line-subtle bg-surface-page shadow-e1"
            >
              <span aria-hidden="true" className="h-1 w-full bg-linear-to-r from-[var(--listaso-aqua)] to-[var(--listaso-magenta)]" />
              <header className="flex items-center gap-4 px-6 pt-6 pb-5">
                <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-lg bg-surface-band text-[var(--listaso-link-on-band)]">
                  <Icon name={CATEGORY_ICONS[index] ?? "check"} size={24} />
                </span>
                <h3 id={`dsd-category-${index}`} className="text-h4 font-semibold text-balance text-fg-heading">
                  {category.title}
                </h3>
              </header>
              <ul className="flex flex-1 flex-col divide-y divide-line-subtle border-t border-line-subtle">
                {category.items.map((item) => (
                  <li key={item.title} className="flex gap-4 px-6 py-5">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md bg-surface-soft text-icon-accent">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h4 className="text-body font-bold text-fg-heading">{item.title}</h4>
                      <p className="text-small text-fg-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </ProductSection>
  );
}
