import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import type { SectionCopy } from "@/content/products/types";
import { cx } from "@/lib/utils/cx";
import backdrops from "../backdrops.module.css";
import { SectionHeader } from "../SectionHeader";

type ColorBandProps = {
  id: string;
  copy: SectionCopy;
  /** Copy-side extras under the header (checks, links). */
  aside?: ReactNode;
  /** Visual composition on the right (e.g. a clip with an example panel). */
  visual: ReactNode;
};

/**
 * Full-bleed brand band: copy on the left with generous breathing room and
 * one visual composition on the right. Same navy band and mesh as the
 * Homepage, so it reads the same in light and dark themes.
 */
export function ColorBand({ id, copy, aside, visual }: ColorBandProps) {
  return (
    <section aria-labelledby={id} data-surface="band" data-story-section className={cx(backdrops.brandMesh, "py-20 lg:py-28")}>
      <Container width="wide" className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="flex max-w-xl flex-col gap-10 lg:col-span-5">
          <SectionHeader id={id} eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} />
          {aside}
        </div>
        <div data-reveal="media" className="lg:col-span-7">
          {visual}
        </div>
      </Container>
    </section>
  );
}
