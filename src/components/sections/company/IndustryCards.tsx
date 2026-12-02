import { Icon, type IconName } from "@/components/icons/Icon";
import { Container } from "@/components/layout/Container";
import type { IndustryId } from "@/content/company/industries";
import { ProductSection } from "../product/ProductSection";
import { FillPhoto, type AnyPhoto } from "../variants/HeroParts";

const icons: Record<IndustryId, IconName> = {
  food: "industry-food",
  beauty: "industry-beauty",
  housewares: "industry-home",
  packaging: "industry-packaging",
  wine: "industry-drinks",
  flowers: "industry-flowers",
  auto: "industry-auto",
};

type IndustryCard = { id: IndustryId; title: string; text: string; photo: AnyPhoto };

export function IndustryCards({ items, label }: { items: readonly IndustryCard[]; label: string }) {
  return (
    <ProductSection labelledBy="industries-list-title">
      <Container width="wide">
        <h2 id="industries-list-title" className="sr-only">{label}</h2>
        <ul data-reveal="group" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} data-reveal-item className="overflow-hidden rounded-lg border border-line-subtle bg-surface-raised">
              <article className="flex h-full flex-col">
                <div aria-hidden="true" className="relative aspect-[16/9] overflow-hidden bg-surface-soft">
                  <FillPhoto photo={item.photo} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <span className="flex size-12 items-center justify-center rounded-md bg-surface-soft text-icon-accent">
                    <Icon name={icons[item.id]} size={24} />
                  </span>
                  <h3 className="text-h4 font-bold text-fg-heading">{item.title}</h3>
                  <p className="text-body text-fg-muted">{item.text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </ProductSection>
  );
}
