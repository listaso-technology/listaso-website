# Arquitectura actual

## Actualización: chat global de SAMI (16 de noviembre de 2026)

El shell público (`src/components/layout/SiteShell.tsx`) monta
`SamiChatIntegration`, un componente cliente que carga AnythingLLM y Zoho
SalesIQ en el navegador. Preserva la apertura inicial y el handoff de la
referencia estática; no añade servidor, API ni dependencias. El launcher y los
diálogos propios usan la identidad de SAMI y CSS aislado. El embed recibe los
colores documentados de las burbujas del visitante/asistente; el panel entero y
Zoho conservan el tema administrado por sus proveedores. Las llamadas reales,
allowlists por dominio, CSP, apariencia efectiva del widget y transferencia del
transcript requieren QA con Development antes de publicar. Detalle y criterios en
[`2026-11-16-sami-chat-next-plan.md`](handoffs/2026-11-16-sami-chat-next-plan.md).

## Actualización: parche de seguridad Next.js (12 de noviembre de 2026)

Next.js y eslint-config-next quedan fijados en 16.4.6, con lockfile actualizado,
Node 24.22.3 y pnpm 12.10.1. Se conserva React/React DOM 19.3.0 y el export
estático; sin cambios de aplicación o configuración de servidor. Validación,
avisos corregidos y límites de la auditoría: `docs/quality/SECURITY_UPDATE_2026-11-12.md`.
Las versiones en la descripción histórica posterior no reflejan este parche.

## Actualización: aislamiento de referencias (11 de noviembre de 2026)

Erick trasladó `_legacy_archive/` fuera del repositorio. La copia local
verificada está en `/Users/Erick/Downloads/_legacy_archive/`; contiene
`start-version/` y `wordpress-widget/`, con 120 archivos originales registrados
en `manifest.json`. Su README explica restauración y límites. Esta ubicación
es un respaldo local de Erick, no una dependencia requerida por el proyecto.
Los originales permanecen además en el historial Git anterior a la limpieza.

`.playwright-cli/` y `.DS_Store` permanecen en la raíz por instrucción de Erick.
ESLint y TypeScript excluyen `_legacy_archive/` si vuelve a colocarse dentro
del checkout; Tailwind continúa limitado a `src/`. Las menciones históricas
a `start-version/` o `wordpress-widget/` corresponden al archivo externo;
no son rutas del proyecto activo.

`docs/` permanece como documentación activa y contiene `legal-review/`, cuyos
tres borradores bilingües se leen durante el build. `assets/icons/` y
`scripts/` son entradas del generador de iconos. `.agents/`, `.claude/` y
`.github/` conservan instrucciones, Skills y CI. `src/` y `public/` permanecen
intactos, incluidos recursos de IA/SAMI, medios generados y sus manifiestos.

## Actualización: hubs Products e Integrations (27 de octubre de 2026)

`/products/` es un nuevo índice EN de las nueve páginas de producto. Su copy
está separado en `src/content/products/hub.ts`; el explorador interactivo vive
en `src/components/sections/products/` y reserva marcos 8:5 para los medios
definitivos de Diseño. La ruta es estática y sólo el explorador es Client
Component. El hub existente `/integrations/` enlaza ahora al índice de
Products. Menú y footer incluyen `All Products`. Ambas rutas siguen `noindex`.
Ver `docs/content/PRODUCTS_HUB_CONTENT_CONTRACT.md` para copy, apps y pendientes.

Actualización 17 de noviembre de 2026: `ProductsMosaicHero` usa el layout
copy-left/mosaico-right aprobado por Diseño. Las seis imágenes WebP se separan
del collage fuente; `src/content/products/mosaic.json` conserva los encuadres y
badges como datos tipados desde `mosaic.ts`; cada tile enlaza a su página con
entrada animada escalonada en CSS. El explorador y conexiones siguen después;
`ProductsHero` anterior va antes del CTA final como H2.

Actualización 17 de noviembre de 2026: el diagrama de `ProductsHero` aparece
antes del copy, que ahora usa el eyebrow “Products”, un H2 de overview y una
descripción. Se eliminaron sus CTA y chips; los cuatro logos enlazan a las
páginas de producto y mantienen analítica, accesibilidad de teclado y foco.

`ProductExplorer` sigue siendo un Client Component acotado al estado de
selección. GSAP/ScrollTrigger sincronizan el producto activo con el scroll
nativo de la lista; click y teclado conservan la selección manual y los enlaces
directos. En desktop, un preview único queda sticky junto a la lista; en móvil,
el preview aparece debajo de la fila seleccionada dentro del flujo, para mantener
visibles las opciones y leer el contenido sin una tarjeta superpuesta. El scroll
no se captura; GSAP limpia los triggers al desmontar/cambiar breakpoint y reduce
las transiciones con `prefers-reduced-motion`. Al cambiar producto, la imagen
anterior y la nueva se cruzan con opacity; el marco de la tarjeta permanece
estable.

Actualización 17 de noviembre de 2026: el panel sigue fijo durante el recorrido
desktop y cada producto recibe un tramo de lectura. La tarjeta y su texto entran
lateralmente según la dirección del scroll. En móvil, la tarjeta seleccionada
queda inline. La lista combina nombres más legibles y descripciones cortas; los
espacios entre filas se reducen. Las fichas muestran badges SVG locales de App
Store y Google Play sólo para enlaces oficiales disponibles; SAMI, BackOffice,
Forms and Surveys y Custom Development enlazan a la aplicación de escritorio.

Actualización de composición: “AI Assistant” etiqueta el grupo inicial de
SAMI, sin cambiar el nombre propio del producto. En el pie de la tarjeta, las
apps y sus nombres quedan a la izquierda; “Explore product” queda a la derecha.
Los badges de tienda y enlaces de acción aumentan de tamaño, manteniendo el
apilado responsive en móvil.

## Aplicación actual — 12 de noviembre de 2026

El inventario por carpeta y los archivos de configuración se mantienen en
[REPOSITORY_STRUCTURE.md](REPOSITORY_STRUCTURE.md); el catálogo completo de
documentos está en [README.md](README.md).

- Next.js 16.4.6, React/React DOM 19.3.0, TypeScript 5.9.3 y Tailwind 4.3.3.
- Node 24.22.3 y pnpm 12.10.1 como referencia aprobada de desarrollo/CI.
  `.node-version` y `.nvmrc` coinciden. El Node instalado globalmente en la
  máquina se comprueba por separado; no determina la versión fijada del proyecto.
- App Router con shell `(site)`, Homepage, Products, nueve páginas de producto,
  Integrations y sus sistemas, Company, Pricing y páginas legales. El build
  actual genera 44 rutas, incluidas páginas internas, metadata y errores.
- Server Components por defecto; componentes cliente locales para navegación,
  carruseles, medios, formularios y movimiento que requieren navegador.
- Contenido tipado separado por dominio en `src/content/`; componentes en
  `src/components/sections/` por página o familia.
- Tokens claros/oscuros y contextos de banda/SAMI en `src/styles/tokens.css`;
  Tailwind principal, CSS Modules para los casos aislados existentes.
- Montserrat continúa sin autohospedaje; se conserva la pila de respaldo.
- Export estático en `out/`, `trailingSlash: true`, imágenes sin optimizador de
  servidor y bloqueo de indexación. No hay runtime Node en el origen previsto.
- Los borradores de Privacy Policy, Website Terms y Subscription Agreement se
  leen en build desde `docs/legal-review/`, mediante `src/lib/legal-documents.tsx`.
- Formularios/embeds conservados: validar el funcionamiento de Zoho/SAMI y el
  backend de rating con Development antes de publicar. La presencia de una UI
  no equivale a una prueba de envío o una integración productiva aprobada.
- `pnpm docs:check` verifica referencias locales de documentación y que cada
  documento aparezca en el índice. Sin paquetes nuevos para esta comprobación.

## Referencia heredada

El `start-version/` del archivo externo contiene el generador Python, HTML estático bilingüe, CSS, JS,
assets, metadata, redirects e integraciones heredadas. Es read-only, no participa
en lint, tipos o build, y no es source of truth automático para contenido.

## Deployment

**Actualización — 12 de noviembre de 2026.** Node 24.22.3 y pnpm 12.10.1
son la referencia de build. La primera prueba en `listaso.net` se prepara
fuera del servidor: `out/` empaquetado por commit y SHA-256 se transfiere a
`/srv/listaso/releases/<versión>/`; Nginx sirve `/srv/listaso/current`.
No hay runtime Node en el origen ni despliegue SSH automatizado en CI.
La guía `docs/deployment/DEPLOY_LISTASO_NET.md` define preparación, activación y reversión;
su documentación no equivale a un deploy ejecutado. Pages sigue independiente.

**Ramas.** Sólo `dev`, `qa` y `main` (DEC-021). `dev` integra el trabajo
activo, `qa` valida y `main` conserva la propuesta estable para las
validaciones presenciales.
`main` no implica todavía un cutover productivo: el dominio y DNS no se
modifican hasta una autorización posterior de Erick.

**GitHub Actions.** El check `CI / Quality` valida cada push y PR a `dev`,
`qa` y `main`. Después empaqueta `out/` mediante
`scripts/package-static-export.mjs` y conserva el artefacto 14 días, con SHA
completo, información de ejecución y SHA-256. No transfiere ni activa releases.

**Cloudflare Pages.** Publica previews por rama en `*.listaso-website.pages.dev`
(ver `docs/deployment/CI_CLOUDFLARE.md`).
