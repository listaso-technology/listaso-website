import { readFileSync } from "node:fs";
import path from "node:path";
import { cx } from "@/lib/utils/cx";
import { getSamiLogoAsset, type SamiLogoId } from "@/content/brand/sami";
import styles from "./SamiLogoFormation.module.css";

type FormationId = Extract<SamiLogoId, "sami-horizontal-dark" | "sami-horizontal-light">;

/**
 * Reads the official SVG export at build time and tags its parts for the
 * animation. Geometry, colors and wordmark are the file's own bytes; only the
 * gradient id (unique per page), classes, a wrapper group and the
 * gradient-filled copy of the nine dots (the official no-leaf treatment, used
 * while the S gathers) are added.
 */
function formationMarkup(id: FormationId) {
  const file = getSamiLogoAsset(id).file;
  const gradient = `${id}-formation-gradient`;
  const source = readFileSync(path.join(process.cwd(), "public", file), "utf8");
  const body = source
    .replace(/^<\?xml[^>]*>\s*/, "")
    .replace(/<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replaceAll('id="samiGrad"', `id="${gradient}"`)
    .replaceAll("url(#samiGrad)", `url(#${gradient})`)
    .replace('<path id="hoja"', `<path class="${styles.leaf}"`)
    .replace('<path id="Sami"', `<path class="${styles.wordmark}"`)
    .replace(/ id="(isotipo|puntos_S)"/g, "");

  const dots: string[] = [];
  let index = 0;
  const tagged = body.replace(/<circle ([^>]*?)\/>/g, (_match, attributes: string) => {
    const cxValue = /cx="([^"]+)"/.exec(attributes)?.[1];
    const cyValue = /cy="([^"]+)"/.exec(attributes)?.[1];
    const rValue = /r="([^"]+)"/.exec(attributes)?.[1];
    dots.push(
      `<circle class="${styles.gather}" style="--i:${index}" cx="${cxValue}" cy="${cyValue}" r="${rValue}" fill="url(#${gradient})"/>`,
    );
    const tag = `<circle class="${styles.dot}" ${attributes}/>`;
    index += 1;
    return tag;
  });
  if (index !== 9) throw new Error(`Expected 9 dots in ${file}, found ${index}.`);

  const defsEnd = tagged.indexOf("</defs>") + "</defs>".length;
  const wordmarkStart = tagged.indexOf(`<path class="${styles.wordmark}"`);
  return (
    tagged.slice(0, defsEnd) +
    `<g class="${styles.group}">` +
    tagged.slice(defsEnd, wordmarkStart) +
    dots.join("") +
    tagged.slice(wordmarkStart) +
    "</g>"
  );
}

/**
 * Formation of the horizontal Sami logo, timed on the official animated logo
 * (Sami_Logo_Animado_Sin_Fondo, 18 Nov 2026): the nine dots gather into the S
 * in the Sami gradient, the leaf appears and the dots turn white, then the
 * isotype slides left while "Sami" sweeps in. Once, ~2.2 s, CSS only; it
 * ends exactly on the static artwork. Static with reduced motion. No sound
 * on the web.
 */
export function SamiLogoFormation({
  id = "sami-horizontal-dark",
  alt,
  className,
}: {
  id?: FormationId;
  alt: string;
  className?: string;
}) {
  const asset = getSamiLogoAsset(id);
  return (
    <span className={cx(styles.clearSpace, className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${asset.width} ${asset.height}`}
        role="img"
        aria-label={alt}
        className={styles.art}
        dangerouslySetInnerHTML={{ __html: formationMarkup(id) }}
      />
    </span>
  );
}
