import { cx } from "@/lib/utils/cx";
import dossier from "./dossier.module.css";

type KineticWordsProps = {
  items: readonly { title: string; text?: string }[];
  plain?: boolean;
};

/**
 * Pillar rows (ddark.dev's "Core pillars"): an index, the word once in solid
 * type and twice outlined; the outlined copies drift sideways with the
 * scroll (alternating direction per row). Only the solid word is exposed to
 * assistive technology and it never moves; the repeats are decorative and
 * only appear on wide screens. On small screens the word wraps.
 */
export function KineticWords({ items, plain = false }: KineticWordsProps) {
  return (
    <ol className="border-t border-line-subtle">
      {items.map((item, index) => (
        <li key={item.title} data-reveal="group" className={cx("grid gap-4 overflow-hidden border-b border-line-subtle py-8 lg:items-center lg:gap-8", plain ? "lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)]" : "lg:grid-cols-[5rem_1fr_18rem]")}>
          <span data-reveal-item aria-hidden="true" className="text-small font-bold text-fg-accent">
            /{String(index + 1).padStart(2, "0")}
          </span>
          <div data-reveal-item className="min-w-0 overflow-hidden">
            <div className={cx(dossier.displaySmall, "flex gap-8 font-bold", !plain && "lg:whitespace-nowrap")}>
              <h3 className={cx("break-words text-fg-heading", plain && "leading-[1.3]")}>{item.title}</h3>
              {/* Outlined repeats only on wide screens; they drift, the word does not. */}
              {!plain && <span
                aria-hidden="true"
                className={cx(dossier.kinetic, index % 2 === 1 && dossier.kineticReverse, "hidden gap-8 lg:flex")}
              >
                <span className={dossier.outline}>{item.title}</span>
                <span className={dossier.outline}>{item.title}</span>
              </span>}
            </div>
          </div>
          {item.text ? <p data-reveal-item className={cx(plain ? "text-body-lg" : "text-body", "text-fg-muted")}>{item.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}
