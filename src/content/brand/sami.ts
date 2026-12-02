import type { BrandAsset } from "./assets";

const SAMI_DELIVERY = "assets/brand/sami/original-delivery-v1/SVG_editable";

/**
 * SAMI logo artwork from the SAMI manual v1.0 (November 2026), byte-identical
 * to assets/brand/sami/original-delivery-v1/SVG_editable/. Static only. The
 * SVG viewBox already includes a 13-unit margin; components add the rest of
 * the 0.25 H clear space. Minimum digital height of the artwork: horizontal
 * 24 px, vertical 48 px, isotype 16 px (manual p. 5). Kept apart from the
 * full manifest so client components only bundle these entries.
 */
export const samiLogoAssets = [
  {
    id: "sami-horizontal-light",
    label: "Sami — horizontal, light background",
    product: "SAMI",
    file: "/brand/sami/sami-logo-horizontal-fondo-claro.svg",
    variant: "horizontal full-color lockup, navy #0B2540 wordmark “Sami”",
    background: "light",
    status: "active",
    width: 380,
    height: 120,
    source: `${SAMI_DELIVERY}/Sami_logo_horizontal_fondo_claro.svg`,
    sha256: "701997c7b229",
    notes:
      "Preferred lockup on light surfaces. Render at least 31 px tall (artwork 24 px) and keep 0.25 H clear space.",
  },
  {
    id: "sami-horizontal-dark",
    label: "Sami — horizontal, dark background",
    product: "SAMI",
    file: "/brand/sami/sami-logo-horizontal-fondo-oscuro.svg",
    variant: "horizontal full-color lockup, white wordmark “Sami”",
    background: "dark",
    status: "active",
    width: 380,
    height: 120,
    source: `${SAMI_DELIVERY}/Sami_logo_horizontal_fondo_oscuro.svg`,
    sha256: "54f7fffcb0d6",
    notes:
      "Preferred lockup on Sami and other dark surfaces (Home Sami section, /sami/ hero). Render at least 31 px tall.",
  },
  {
    id: "sami-isotype",
    label: "Sami — isotype",
    product: "SAMI",
    file: "/brand/sami/sami-isotipo.svg",
    variant: "full-color isotype (gradient leaf, nine dots)",
    background: "any",
    status: "active",
    width: 120,
    height: 120,
    source: `${SAMI_DELIVERY}/Sami_isotipo.svg`,
    sha256: "ace4b4012652",
    notes:
      "Avatar, app, favicon and compact controls only: conversation avatars, /plans/ switch and add-on card, chat launcher and embed icons. Render at least 21 px (artwork 16 px).",
  },
] as const satisfies readonly BrandAsset[];

export type SamiLogoId = (typeof samiLogoAssets)[number]["id"];

export function getSamiLogoAsset(id: SamiLogoId) {
  const asset = samiLogoAssets.find((entry) => entry.id === id);
  if (!asset) throw new Error(`Unknown SAMI logo: ${id}`);
  return asset;
}
