# Catálogo de Skills

**Inventario:** 8 de octubre de 2026

## Externas aprobadas

| Skill | Fuente | Commit | Licencia | Límite Listaso |
| --- | --- | --- | --- | --- |
| handoff | `mattpocock/skills` | `5863806dd4e15c63174bee4e7515a4256792ecfa` | MIT | Sólo relevo solicitado; resumen temporal fuera del repo; no duplica handoffs del proyecto |
| impeccable | `pbakaus/impeccable` | `778c8a7` | Apache-2.0 | No redefine marca; launcher no se ejecuta automáticamente |
| brandkit | `leonxlnx/taste-skill` | `b482f7a` | MIT | Sólo recursos reales; no inventa identidad |
| prototype | `mattpocock/skills` | `b0618bc` | MIT | Resultado descartable, no producción |
| animate | `emilkowalski/skills` | `e8a175d` | MIT | Obedece `listaso-gsap-motion` |
| review-animations | `emilkowalski/skills` | `e8a175d` | MIT | Auditoría de movimiento; no amplía alcance |
| find-animation-opportunities | `emilkowalski/skills` | `e8a175d` | MIT | Read-only y movimiento con propósito |
| ui-ux-pro-max | `nextlevelbuilder/ui-ux-pro-max-skill` | `1a2c459` | MIT | No elige estética del catálogo |
| ui-styling | mismo repositorio | `1a2c459` | MIT en manifiesto; LICENSE incluido Apache-2.0 | No instala shadcn ni dependencias |
| web-design-guidelines | `vercel-labs/agent-skills` | `063bee9` | MIT | Auditoría, no dirección visual |
| web-artifacts-builder | `anthropics/skills` | `683bc88` | Apache-2.0 | Sólo artefactos aislados, no arquitectura Next.js |
| frontend-ui-engineering | `addyosmani/agent-skills` | `1401c8b` | MIT | Decisiones Listaso prevalecen |
| motion-design | `LottieFiles/motion-design-skill` | `2e1f3c052dd70c60b598413e2fc5d7704d9e9896` | MIT | Original con límites Listaso; UI sigue `listaso-gsap-motion`; video/publicidad sin publicar ni Creator MCP sin aprobación |

Se retiraron dos campos de frontmatter específicos de Claude
(`disable-model-invocation` y `argument-hint`) porque el validador Agent Skills de
Codex no los admite. El contenido funcional permanece intacto.

## Operativas oficiales

Fuente: `openai/skills`, commit `49f948f`, licencia Apache-2.0.

- `playwright`
- `playwright-interactive`
- `screenshot`
- `gh-fix-ci`
- `gh-address-comments`
- `cloudflare-deploy`
- `security-best-practices`
- `security-threat-model`

## Capacidades Figma ya activas

No duplicadas: implementación design-to-code, reglas/librería de diseño, Code
Connect, motion y escritura/lectura programática de Figma.

## Skills propias

- `listaso-design-system`: tokens, componentes, Tailwind/CSS Modules y Figma.
- `listaso-accessibility-qa`: accesibilidad automática y manual antes de merge.
- `listaso-onboarding-cro`: claridad, narrativa, CTA y hipótesis medibles.
- `listaso-gsap-motion`: lifecycle, cleanup, responsive, reduced motion y CWV.
- `listaso-content-seo`: copy/metadata EN-ES sin inventar hechos.
- `listaso-technical-seo-migration`: rutas, redirects, indexación y WordPress.
- `listaso-migration-parity`: matriz de paridad para las 89 URLs e integraciones.
- `listaso-web-performance`: CWV, mobile, bundles y terceros.
- `listaso-analytics-continuity`: GA4/GTM/Clarity, eventos y UTM.
- `listaso-media-curation`: curaduría Envato por página y espacio, criterios de
  marca, licencia, registro y exportación de fotos/videos (DEC-028).
- `motion-design`: principios de movimiento de LottieFiles para UI y para video
  promocional y publicidad; ve `.agents/skills/motion-design/`.
- `sami-brand-pieces`: piezas de campaña de Sami (posts 4:5, correos,
  banners, BackOffice): fondos aprobados, logo, mensajes, CTA y checklist.
  Autosuficiente para Marketing (DEC-029).
- `sami-motion`: formación del logo, "pensando", chat, datos, audiologo,
  voz y plantillas HTML de animación de Sami (DEC-029).

## Referencias de marca (8 de octubre de 2026)

Las Skills propias cargan contexto de marca desde `references/`. Hay una sola
fuente por tema, y las demás Skills la enlazan en lugar de copiarla.

| Archivo | Contenido |
| --- | --- |
| `listaso-design-system/references/brand-foundations.md` | Paleta, roles AA, tema SAMI, tipografía, logo, íconos de producto, conflictos |
| `listaso-design-system/references/layout-and-surfaces.md` | 8 puntos, breakpoints, contenedores, radios, elevación, vidrio |
| `listaso-design-system/references/imagery-and-icons.md` | Fotos temporales de Unsplash, manifiesto, Material Symbols |
| `listaso-gsap-motion/references/motion-patterns.md` | Tiempos, patrones de Guide Sami y alternativas sin movimiento |
| `listaso-content-seo/references/voice-and-tone.md` | Posicionamiento, tono, convenciones de copy |

Evidencia: `docs/design/BRAND_ANALYSIS.md`. Decisiones: DEC-007 a DEC-010.

## Instalación de handoff — 12 de noviembre de 2026

Instalada en `.agents/skills/handoff/`, accesible también por el enlace
`.claude/skills`. `SOURCE.md` conserva origen, commit y hash original; `LICENSE`
conserva la licencia MIT. El cuerpo original está intacto, con límites Listaso
separados. Se retiraron los dos campos incompatibles de frontmatter ya descritos
en este catálogo; `agents/openai.yaml` mantiene la invocación implícita desactivada.
Disponible para sesiones posteriores; no ejecuta scripts ni añade dependencias.

## Adaptación de motion-design — 17 de noviembre de 2026

Se añadió `.agents/skills/motion-design/` como adaptación local del recurso
MIT de LottieFiles fijado a `f9a8a041b85185ee4881b3471d3415e939aac772`.
Define criterios compactos para intención, secuencia, scroll nativo, reduced
motion y limpieza de GSAP. El instalador oficial no pudo resolver `github.com`;
la procedencia y limitación están documentadas en `SOURCE.md`. La Skill no
agrega runtime Lottie ni reemplaza las reglas locales.

## Instalación completa de motion-design — 17 de noviembre de 2026

Por solicitud de Erick, la Skill se instaló desde el repositorio original,
commit `2e1f3c052dd70c60b598413e2fc5d7704d9e9896`, como Skill relacionada con
edición de video y piezas publicitarias. Los 19 archivos coinciden con los
hashes Git del árbol remoto. `SKILL.md` conserva el cuerpo original bajo
"Instrucciones del autor", con "Uso en Listaso" antes. La adaptación previa
quedó en `listaso/web-interaction.md` y se añadió
`listaso/video-advertising.md`. Sin scripts, paquetes ni Creator MCP. Primer
uso: [plan del video promocional](../handoffs/2026-11-17-promo-video-plan.md).
