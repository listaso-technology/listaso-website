# SAMI logo manual

Source: SAMI *Manual de uso de marca*, version 1.0, November 2026, preserved
with its original exports in `assets/brand/sami/original-delivery-v1/`.
The manual applies to SAMI logo artwork. It does not replace Listaso's master
brand rules or the website's semantic UI tokens.

## Lockups and variants

- Horizontal **Sami** is the preferred lockup when there is room.
- Vertical lockup is for square or vertical spaces.
- The isotype is for avatars, apps and favicons.
- Full-color versions are supplied for light and dark backgrounds. Select the
  matching original asset for the background; do not recolor it.
- The no-leaf artwork and monochrome navy, black and white versions are
  secondary variants for their documented contexts. In monochrome, the dots
  become cutouts and take the background color; use the supplied artwork.
- Write the logo wordmark as **Sami** (capital S, lowercase remainder), in
  Montserrat Bold. Use the same casing for the brand in all public-facing site
  copy, headings, labels, accessible names and metadata. Internal identifiers
  may retain `SAMI` where required for compatibility.

## Proportions and protected area

Let `H` be the isotype height:

- Horizontal: wordmark font size `0.8 H`; isotype-to-wordmark gap `0.06 H`.
- Vertical: wordmark font size `0.5 H`, centered beneath the isotype.
- Wordmark typography: Montserrat Bold with `-2%` tracking.
- Clear space: at least `0.25 H` on all four sides of the complete lockup.
- Never redraw, recompose, stretch, compress, rotate, retype, add a shadow, or
  change the artwork's colors or typography.

## Minimum sizes

| Variant | Digital height | Print height |
| --- | ---: | ---: |
| Horizontal | 24 px | 8 mm |
| Vertical | 48 px | 15 mm |
| Isotype | 16 px | 5 mm |

Choose another supplied composition if a space cannot fit the minimum. Do not
shrink below the minimum to preserve a preferred lockup.

## SAMI logo palette

The manual identifies these values for SAMI artwork:

| Name in manual | HEX | RGB |
| --- | --- | --- |
| Rosa Listaso | `#FF1A73` | `255, 26, 115` |
| Azul Listaso | `#2B7FFF` | `43, 127, 255` |
| Turquesa Listaso | `#00BFA9` | `0, 191, 169` |
| Azul marino | `#0B2540` | `11, 37, 64` |
| Fondo claro | `#F7F9FB` | `247, 249, 251` |

The logo gradient uses pink → blue → turquoise at 45°, from lower left toward
upper right. Treat these values and this gradient as properties of the SAMI
logo artwork. In particular, do not silently substitute the near-but-different
Listaso UI palette values, and do not turn this logo palette into UI tokens,
button colors or text colors. Any UI use requires a separate design decision
and contrast review. Existing approved Listaso and SAMI interface tokens remain
in force.

## Source files and website use

- The delivery contains editable SVGs, vector PDFs, 4000 px PNGs, Montserrat
  Regular/SemiBold/Bold and its OFL license, plus the manual.
- Use supplied SVGs for web artwork and keep vector PDFs for print/design
  handoff. The high-resolution PNGs are for presentations and documents as
  stated in the manual. Do not put the archival PDFs, fonts or full-resolution
  exports into `public/` by default.
- The originals are archived in `assets/brand/sami/original-delivery-v1/`.
  They are source material, not automatically the active site asset.
- Active web artwork (18 November 2026): byte-identical copies in
  `public/brand/sami/` — `sami-logo-horizontal-fondo-claro.svg`,
  `sami-logo-horizontal-fondo-oscuro.svg` and `sami-isotipo.svg` — registered
  in `src/content/brand/sami.ts` (spread into `assets.ts`). Render them with
  `SamiLogo` (`src/components/brand/SamiLogo.tsx`), which adds the remaining
  clear space (the SVGs carry a 13/120 margin; the wrapper adds 0.0875 of the
  rendered box height) and rejects heights below 31 px (horizontal) or 21 px
  (isotype) so the artwork stays above 24 px / 16 px. The vertical lockup is
  not copied yet because no square or vertical slot needs it.
- The logo is static: no entrance video, rotation, glow or other motion until
  an approved animated version exists. The previous `sami.svg`,
  `sami-logo.webp`, `sami-poster.png` and `sami-animation.webm` stay in
  `public/brand/sami/` as unused reference files.
- When adding a variant, copy the chosen SVG to `public/brand/sami/`, update
  the manifest and verify light/dark backgrounds, clear space, minimum rendered
  size and contrast without editing the source artwork.

## Conflicts and boundaries

The manual's names “Rosa Listaso”, “Azul Listaso” and “Turquesa Listaso” use
values that differ from some current Listaso-wide palette values. The manual is
the source for SAMI logo exports only. Keep the master brand palette, SAMI
interface theme, accessibility adjustments, and these logo colors as separate
systems. For unclear background or variant cases, inspect the original manual
and matching supplied file instead of inferring a new treatment.

The supplied white monochrome SVGs encode the dot cutouts with `#0A1F44`.
The 16-page manual (18 Nov 2026) makes that value official as **Noche**
(`#0A1F44`, Pantone 2768 C), alongside Marino `#0B2540`; it is not an export
error. Keep both source exports unchanged.

## Brand guidelines v1.0 (18 Nov 2026)

`assets/brand/sami/brand-guidelines-v1/` archives the *Lineamientos de
marca, animación y uso comercial* (MD/PDF), the 16-page manual, the 14
approved backgrounds (SVG and PNG 4:5/16:9) and the approved LinkedIn launch
video. DEC-029 records what the website applies:

- `/sami/` hero: G2 Aurora background and the short logo formation
  (`src/components/brand/SamiLogoFormation.tsx`), once, ~2.6 s, static with
  reduced motion. No pattern or particle behind the logo or text.
- Sami CTA: Sami gradient pill painted from the border box (no solid edge
  bands), white upright text (Erick, 18 Nov 2026). Recorded gap: white on the
  turquoise end is below 3:1; a soft Noche text shadow aids legibility.
- "Thinking" indicator: the nine isotype dots in white (`SamiThinking`) in a
  bubble with a Sami-gradient border; Excel/PDF
  chips in glass with a turquoise dot.
- Copy: trial notice "Free trial for current Listaso customers only.",
  Copilot in integrations, approved support messages, no "in seconds", no
  mobile or field-app promises.
- Website name: "Sami" in visible copy (Erick, 18 Nov 2026). Professional
  stays at $159 although the guidelines cite $129.

Campaign pieces and animation for Marketing live in the self-contained
skills `.agents/skills/sami-brand-pieces/` and `.agents/skills/sami-motion/`
(also packaged as ZIPs for claude.ai).
