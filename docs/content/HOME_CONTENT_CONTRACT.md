# Contrato de contenido — Homepage en inglés (`/`)

**Fecha:** 9 de octubre de 2026
**Etapa:** 6.1, auditoría read-only (Claude, `feat/homepage`)
**Estado:** Inventario completo y decisiones cerradas por Erick (DEC-013).
Implementado en `feat/homepage`. La auditoría inicial se conserva abajo como
evidencia. Manda la "Revisión editorial del 19 de octubre de 2026" (DEC-020)
y, para lo que no toca, la sección "Contrato final".

Etiquetas (PROJECT_MASTER): CONFIRMADO, OBSERVACIÓN, HIPÓTESIS,
RECOMENDACIÓN, DESCONOCIDO, REQUIERE VALIDACIÓN DEV.

## Workflow con artes de Marketing y capacidades sin numeración — 18 de noviembre de 2026

Por instrucción de Erick (DEC-028), Home usa los artes de Marketing; Envato
se reserva para las cuatro tarjetas de capacidades.

- Workflow (“One connected distribution workflow”): cuatro composiciones de
  Marketing (foto + tarjetas UI ilustrativas, fondo transparente) en
  `public/images/home/workflow/`, 480/720/962 px, con alt descriptivo en
  `src/content/media/home.ts`. Orden: pedido en tablet en tienda, escaneo de
  pallet en almacén, firma de entrega en tablet, dashboard de ventas en
  oficina. Se retira el video Pexels 4292299 de Home (sigue en Pre-sales hasta
  revisar esa página); también se retiran el scrim y el caption superpuesto.
  En desktop el arte queda sticky y cruza al cambiar de paso; bajo 1024 px
  cada paso muestra su propio arte.
- Capacidades: se elimina el indicador “01 / 04”. Fotografías Envato elegidas
  por Erick y licenciadas el 18 de noviembre, con alt descriptivo y ya no
  ocultas a lectores de pantalla (`public/images/home/capabilities/`, 3:2,
  640/960/1440 px, 20–132 KB):
  B2B e-Commerce — 45e1d67a (LightFieldStudios); Forms — 3e3766e2 (DC_Studio);
  Integrations — 79b48c5a (drazenphoto); Industries — e0958497 (WBMUL).
  Originales en `assets/media/masters/envato/home/capabilities/`.

## Actualización de recursos gráficos — 10 de noviembre de 2026

Erick aprobó continuar desde la vista previa del hero con Pexels y sustituir
los medios restantes de Home, combinando fotografía y video según su relación
con el copy. Esta actualización sólo reemplaza las referencias de medios de
Home descritas abajo; copy, estructura, enlaces y recursos oficiales se conservan.

- Hero: video Pexels 4292903 y poster en `src/content/media/placeholders.ts`.
- Workflow: fotografía de revisión de productos en tablet, video de preparación
  de despacho (Pexels 4292299), fotografía de firma de recepción y revisión de
  documentos en oficina.
- Capacidades: pedido digital de alimentos, fotografía de exhibición con teléfono,
  documentos contables y productos alimenticios en cajas.

## Hero de Home con recursos de Marketing — 16 de noviembre de 2026

Por instrucción de Erick, se sustituye el video Pexels del hero aprobado el 10
de noviembre por la composición proporcionada en `Recursos Web __ MKT/Principal`.
El copy, CTAs, ratings y metadata aprobados permanecen sin cambios.

- Fotografía: `Hero-WebP/hero-v1.webp`, optimizada y publicada como
  `/images/home/hero/warehouse-hero.webp`.
- Interfaces: los cuatro SVG vectorizados (`recurso1` a `recurso4`) y el
  conector se conservan en `/images/home/hero/`; sus miniaturas raster se
  optimizaron dentro de los SVG para mantener el texto vectorial y reducir peso.
- Las tarjetas contienen datos de muestra del diseño. Son decoración visual y
  se ocultan a tecnologías de asistencia; no se presentan como copy ni métricas
  verificadas.
- `hero-v2.webp` y el resto de variantes de la carpeta quedan sin uso hasta
  revisar sus destinos por sección.
- Registro vigente de estos ocho espacios: `src/content/media/home.ts`, con
  fuentes, autores y licencia. Fotos WebP autohospedadas a 640/960/1440 px;
  video de almacén autohospedado a 960×540, siete segundos, sin sonido de reproducción.
- Los registros compartidos `products.ts` y `sections.ts` siguen gobernando
  otras rutas; no se sustituyeron sus archivos ni sus referencias.
- Los recursos son ilustrativos: las personas no son clientes o empleados de
  Listaso y las pantallas de stock no representan interfaces de Listaso.
- Estado: preview local para revisión visual. SAMI, cifras, soporte, clientes,
  precios y cierre conservan sus recursos. Sin publicación ni cambios de copy.

## Fuentes comparadas

| Fuente | Evidencia | Autoridad |
| --- | --- | --- |
| WordPress publicado | Export WXR `listasotechnology.WordPress.2026-10-08.xml`, página ID 11 `home` (Elementor), modificada el 2026-09-17 | Contenido vigente y publicado |
| Sitio en vivo | `GET https://listaso.com/`, 9 de octubre de 2026 (HTTP 200): metadata Yoast, header y footer | Lo que ve hoy el visitante |
| `start-version/` | `website/index.html` y `source/build/home_body.html` | Propuesta de rediseño. Evidencia, no fuente de verdad (PROJECT_MASTER) |
| Matriz | `docs/seo/ROUTE_CONTENT_MATRIX.md`, fila `/`: GA 1921 sesiones, GSC 0 clics / 40 impresiones; "reconstruir misma URL; validar copy, assets y metadata" | Inventario |
| Activos | `public/brand/` y `src/content/brand/assets.ts` | Oficiales (DEC-012) |

**Hallazgo principal (CONFIRMADO).** Las dos fuentes de copy cuentan historias
distintas.
- **WordPress (en vivo).** Mensaje "Revolutionize your Sales and Distribution
  with Smart B2B Technology!". Grid de 7 productos, FIFOX, testimonios y blog.
- **`start-version`.** Otro H1, "Sell more. Deliver on time. Get paid faster.".
  Añade métricas (400+ distribuidores, $1.8B+ procesados, 2M+ órdenes),
  precios (SAMI: $59/$129/$299 por equipo), tiempos de soporte y "1 de cada 3
  clientes lleva más de 5 años". Ninguno de esos datos aparece en el sitio
  publicado ni tiene fuente aprobada.

Usar `start-version` como copy base cambiaría el mensaje comercial, así que
requiere una decisión (D1).

## Metadata

| Campo | Valor | Evidencia | Estado |
| --- | --- | --- | --- |
| URL | `/` | Yoast, matriz | CONFIRMADO |
| Idioma | `en` | WP, en vivo | CONFIRMADO |
| `<title>` | `Home - Listaso Technology` | En vivo (Yoast; sin título SEO propio en WP) | CONFIRMADO. RECOMENDACIÓN: mejorarlo es una decisión SEO (D5) |
| Description | "Revolutionize your Sales and Distribution with Smart B2B Technology! Simplify your Sales, Inventory Management, and Delivery Processes with a seamless solution built and designed for Wholesalers and Manufacturers." | `_yoast_wpseo_metadesc` y en vivo | CONFIRMADO (213 caracteres; Google la truncará) |
| Canonical | `https://listaso.com/` | En vivo | CONFIRMADO |
| `og:title` / `og:site_name` / `og:type` / `og:locale` | `Home - Listaso Technology` / `Listaso Technology` / `website` / `en_US` | En vivo | CONFIRMADO |
| `og:image` | En vivo: `wp-content/uploads/2025/10/Meta-Home.jpg` (1920×1080, no local). En `start-version`: `og-listaso.jpg` (1200×630, wordmark "Listaso" escrito, no oficial) | — | PENDIENTE (D4) |
| robots | `noindex, nofollow` durante la prueba | DEC-006 | CONFIRMADO |
| hreflang | ninguno hasta tener paridad en español | Instrucción de la etapa | CONFIRMADO |

## Inventario por sección (orden del sitio en vivo)

| # | Sección | Propósito | Heading y copy | CTA → destino | Activos | Componente previsto | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Header | Navegación y conversión | Menú principal de WP: Products (Pre-Sales, Direct Sales, Inventory, B2B eCommerce, Back Office, Delivery, Custom Development); Integrations (QuickBooks, Sage, Acumatica, SAP, Zoho, Acctivate, AccountMate, NetSuite, Printers and Scanners); Plans; About Listaso (Join Us, Listaso Impact, Rate Listaso, Contact Us); Blog | "Request a Demo" → Calendly aprobado (DEC-011); "Log In" → `app.listaso.com/BOClassic/...` | Logo horizontal oficial | `SiteHeader` con disclosure nativo | CONFIRMADO (WP). HIPÓTESIS: DEC-011 añade `/support/` en Empresa, pero esa ruta aún no existe y no se enlaza |
| 2 | Hero | Propuesta de valor | H1 "Revolutionize your Sales and Distribution with Smart B2B Technology!"; P "Simplify your Sales, Inventory Management, and Delivery Processes with a seamless solution designed for Wholesalers, Distributors, and Manufacturers." | "Learn more about Listaso Technology" → `/join-us/` | Vídeo `home_video2.mp4` y galería de 5 JPG (medios de WP, no locales) | `HomeHero` | CONFIRMADO en WP. PENDIENTE: D1 (copy), D2 (CTA principal), D3 (medios) |
| 3 | Listaso 360 | Plataforma integral | "Listaso 360 automates your entire B2B Process" / "From Sales and Customer Purchases to Inventory Management and Deliveries, we've got you covered!" | — | Gráfico `flow_gradient1` (WP) | `PlatformIntro` | CONFIRMADO (copy). Activo PENDIENTE (D3) |
| 4 | Productos | Presentar soluciones | Encabezado "Keep your Sales and Logistics Teams perfectly in sync at all times!" (WP lo partía en P + H1: error de jerarquía). 7 tarjetas con H3 y P: Pre-Sales, Direct Sales, B2B eCommerce, Back Office, Inventory, Delivery, Custom Development | "View product" → `/pre-sales/`, `/direct-sales/`, `/b2b-ecommerce/`, `/back-office/`, `/inventory/`, `/delivery/`, `/custom-development/` | WP usa PNG propios (`card_*`, `i_*_gradient`). Logos de producto oficiales disponibles, pero sin mapeo confirmado | `ProductGrid` + `Card` | CONFIRMADO (copy y rutas). HIPÓTESIS: correspondencia producto → logo (D6). RECOMENDACIÓN: iconos semánticos mientras tanto |
| 5 | FIFOX | Otro producto o socio | H2 "FIFOX" y párrafo de WMS | "View product" → `http://www.fifox.com` (externo, http) | `mockup_fifox` (WP) | — | PENDIENTE (D7): DESCONOCIDO si FIFOX es producto de Listaso, socio o marca aparte |
| 6 | Testimonios | Prueba social | H2 "Your Feedback Powers Us: See What Customers Are Saying!" + intro. 6 citas con nombre y empresa (Mark Somwaru; Nazly Rojas, LADI; Emeterio Perez, Perez Distributing Fresno Inc.; Jesús Nuñez, Comercial Mexicana Internacional Inc.; Evelyn Alvarado, Boticas Mexicana; Eduardo Ch., Cecilia Bakery LLC) | — | — | `Testimonials` en carrusel con autoplay controlable, pausa por interacción y fallback de movimiento reducido | Publicado en WP. PENDIENTE (D8): la regla de Skills pide aprobación escrita para nombres y testimonios |
| 7 | Blog | Contenido | H2 "Get the Insights You Need to Succeed" | "Join Our Blog Community!" → `/blog/` (WordPress, DEC-011) | — | `BlogCta` | CONFIRMADO. Lista dinámica de artículos fuera de alcance |
| 8 | Footer | Navegación secundaria y contacto | Solutions (7 productos); About Listaso (Join Us, Listaso Impact, Contact Us, Plans, Blog); legales (Privacy Policy, Subscription Agreement, Terms & Conditions); Social (LinkedIn, YouTube, Instagram, Facebook); Contact (+1 305-912-7770, info@, cs@, sales@, Miami: 5966 S Dixie Hwy, Ste 300, South Miami, FL 33143); "Copyright © 2025 Listaso Technology - All Rights Reserved" | Mismos destinos | Logo | `SiteFooter` | CONFIRMADO. Newsletter (formulario Zoho) DESCARTADO en esta etapa: Zoho está fuera de alcance y no se crea un formulario falso. RECOMENDACIÓN: año del copyright (D9) |

## Secciones sólo en `start-version` (no publicadas)

| Sección | Contenido | Estado |
| --- | --- | --- |
| Franja de métricas | Since 2015; 500+ distributors; 3,000+ users; 2M+ orders/year; $1.8B+ processed in 2025 | Cifras actualizadas por Erick el 17 de noviembre de 2026; sólo Homepage y About us (DEC-016) |
| "From order to payment" | Flujo de 4 pasos (rep, almacén, chofer, oficina) y 4 extras | Copy sin claims numéricos. Reutilizable sólo si se aprueba `start-version` como fuente (D1) |
| SAMI | "Meet Sami", precio desde $59 | Actualizado: precio SAMI aclarado por Erick en DEC-025; activación de SAMI funcional sigue fuera de alcance |
| Soporte | Tiempos de respuesta publicados, `sos@listaso.com` | DESCARTADO hasta aprobación |
| Precios | Planes Growth, Professional y Enterprise 360; precios de SAMI | DESCARTADO: precios no aprobados; `/plans/` sigue siendo el destino |
| Banda final | "See it working with your own products" + demo + teléfono | Reutilizable si D1 lo permite; el teléfono y `sales@` coinciden con el footer de WP |

## Analítica

**IDs observados en el sitio en vivo (OBSERVACIÓN):** GA4 `G-8G2Z9YQZLD` y GTM
`GTM-MSV6WDX6`; el mismo GTM aparece en `start-version`. No están
confirmados para el sitio nuevo, así que no se cargan scripts (DEC-011 y la
instrucción de la etapa).

**Eventos esperados** (documentados, no implementados):

| Evento | Disparador | Parámetros sugeridos |
| --- | --- | --- |
| `cta_demo_click` | Todos los CTA de demo | `location` (header, mobile-menu, hero, pricing-growth, pricing-professional, pricing-enterprise, final) |
| `cta_login_click` | "Log in" | `location` (header, mobile-menu) |
| `cta_secondary_click` | "Learn more about Listaso Technology" (hero) | `location` |
| `sami_cta_click` | "Meet Sami" (sección SAMI) | `location` |
| `product_card_click` | Enlaces de los 4 pasos de "How it works" | `label` |
| `nav_click` | Enlaces del menú | `menu`, `label` |
| `contact_click` | `tel:` y `mailto:` del footer | `channel` |

Los elementos llevarán atributos `data-analytics-*` neutros, para que GTM
pueda leerlos cuando se active, sin emitir eventos.

## Decisiones de Erick (9 de octubre de 2026)

| ID | Decisión |
| --- | --- |
| D1 | **Copy:** el de `start-version` completo. Se aprueban sus métricas, calificaciones, precios, tiempos de soporte, testimonios y logos de clientes |
| D2 | **CTA del hero:** "Book a free demo" (Calendly) como principal; "Learn more about Listaso Technology" → `/join-us/` como secundario |
| D3 | **Medios:** composición con activos oficiales, sin fotos ni vídeo |
| D4 | **OG image:** pendiente; no se publica `og:image` |
| D7 | **FIFOX:** se omite |
| D8 | **Testimonios:** se aprueban los 6, con nombre y empresa |
| Navegación | `start-version` + DEC-011: Support y Rate Listaso en Company; blog en `/blog/` |

**Aplicadas por Claude** (bajo impacto, reversibles):
- **D5:** title y description son los de `start-version`, porque esa es la
  fuente aprobada.
- **D6:** no se usan logos de producto en la Homepage. El copy de
  `start-version` no los necesita.
- **D9:** el copyright es el de `start-version`: "© 2026 Listaso Inc.".

## Revisión editorial del 19 de octubre de 2026 (DEC-020) — vigente

Esta sección manda sobre la tabla "Contrato final" de abajo en todo lo que
toca. Fuente: encargo editorial de Erick del 19 de octubre de 2026.

**Erratas normalizadas** (sin cambiar el sentido): "Distribution Management
Software from Growing Businesses" → "…for Growing Businesses"; "One Platforn…"
→ "One Platform…"; "When your team work…" → "When your team works…".

**Orden:** HomeHero, ProofStrip, HowItWorks (sólo 4 pasos, `id="solutions"`),
SamiSpotlight, SupportSection, HomeCapabilities, CustomerProof, PricingPlans,
FinalCta, HomeMotion.

| Sección | Campo | Copy vigente |
| --- | --- | --- |
| Metadata | title | Listaso \| Distribution Management Software for Growing Businesses |
| Metadata | description | Listaso connects sales, inventory, warehousing and delivery workflows in one distribution management platform. Integrates with QuickBooks, Sage and more. |
| Header | CTA (desktop y móvil) | Book a Demo → Calendly (`cta_demo_click`, `header` / `mobile-menu`) |
| Header/Footer | Logo | Lockup oficial Listaso de trazo grueso (`listaso-stacked-navy` / `-white`); nombre accesible "Listaso home" |
| Hero | Eyebrow | Distribution Management Software for Growing Businesses |
| Hero | H1 | One Platform to Run Your Distribution Business. |
| Hero | Descripción | Listaso connects sales, inventory, warehousing, and delivery workflows in one distribution management platform, helping your team work smarter and stay in control. |
| Hero | CTA principal | Book a Demo → Calendly (`cta_demo_click`, `hero`) |
| Hero | CTA secundario | Explore Our Solutions → `#solutions` (`cta_secondary_click`, `hero`); antes `/join-us/` |
| Workflow | Eyebrow | One connected distribution workflow |
| Workflow | H2 | From sales to delivery, keep every step connected. |
| Workflow | Descripción | When your team works with disconnected information, delays and costly mistakes follow. Listaso brings your distribution workflows together, helping your team manage orders, track inventory, coordinate deliveries, and keep your back office informed. |
| Workflow | CTA paso 1 / paso 3 | Sales → `/pre-sales/`; Delivery and Direct Store Delivery → `/delivery/` (pasos 2 y 4 sin cambios) |
| Capacidades | Tarjetas | B2B online store, Forms, Integrations, Industries: títulos de la navegación aprobada; frase, texto y destinos sin cambios (antes `howItWorks.more`) |
| Capacidades | H2 | "More Listaso capabilities", **provisional** y visualmente oculto; falta título editorial |
| Sami | Badge | NEW · Meet Sami, Your Listaso AI Assistant |
| Sami | H2 | Your business has questions. Sami has the answers. (`text-h2-compact`, ~36 px; Bold + Regular, sin italic) |
| SAMI | Descripción | Sin cambios ("Ask Sami about your sales…") |
| SAMI | Chips | Ask questions in English or Spanish · Generate Excel and PDF reports · Works with Claude and ChatGPT · Get answers from your Listaso data |
| SAMI | CTA | Start Your 14-Day Free Trial → `/sami/#sami-sales-contact` (`sami_cta_click`) |
| SAMI | Precio | From $59 a month per team |
| Support | Eyebrow | Customer Support (H2 sin cambios) |
| Support | Descripción | When your distribution operation depends on technology, reliable support matters. Our bilingual team is here to help you resolve issues, answer questions, and keep your business moving, with clear response times based on your needs. |
| Support | Horario | Monday to Friday: 8:00 a.m. to 8:00 p.m. ET (sólo Homepage; `/support/` conserva su redacción) |
| Support | CTA | Explore our Support Services → `/support/` |
| Customers | Eyebrow | Customer Testimonials (H2 sin cambios) |
| Customers | Descripción | See how distributors use Listaso to streamline daily operations, connect their teams, and improve the way they manage sales, inventory, and deliveries. |

**Sin cambios:** cifras y valores, testimonios, logos y enlaces de clientes,
tiempos de respuesta, precios de Pricing, banda final.

**Inconsistencias abiertas (no resueltas en esta tarea):**
- **Resuelta (19 de octubre de 2026, instrucción de Erick):** todo el copy de
  Erick aclaró el 22 de octubre de 2026 los precios de SAMI ($59/$129/$299
  por equipo/mes) y los términos de onboarding. El 23 de octubre confirmó
  que la prueba es de 14 días. Home y los CTA de prueba de `/sami/` apuntan al
  formulario de Zoho dentro de `/sami/#sami-sales-contact`, compartido por Erick.
  Actualización del 18 de noviembre de 2026: Professional pasó de $129 a $159
  por equipo/mes; Home y `/sami/` muestran el precio vigente. La marca visible
  se escribe “Sami” y H1/H2/títulos principales no usan italic.
- CTA de demo fuera del alcance: Pricing "Book a demo", banda final "Book a free
  demo", Products y Contact "Book a free demo".

## Contrato final (implementado)

### Revisión editorial del 12 de octubre de 2026

Codex revisó todas las cadenas visibles de la Homepage contra DEC-007,
DEC-013, `docs/design/BRAND_ANALYSIS.md` y la referencia de voz y tono de
`listaso-content-seo`.

- Se conservaron sin cambios de fondo los claims, cifras, precios, tiempos de
  soporte, integraciones, testimonios, clientes, destinos y condiciones
  comerciales aprobados por Erick.
- Se redujo el lenguaje absoluto o confrontativo, se acortó el hero y se
  explicaron términos como direct store delivery, variable weight y B2B.
- Se mejoraron metadata, navegación, headings, CTAs secundarios, labels,
  unidades de tiempo y descripciones accesibles de los mockups.
- Los testimonios permanecen textualmente iguales a la fuente aprobada.
- Validación posterior: lint, typecheck y build estático con webpack pasan;
  320 y 1440 px no presentan overflow horizontal en temas claro y oscuro.
  La jerarquía renderizada conserva un H1 y H2/H3 lógicos.

### Redirección visual del 12 de octubre de 2026

La Homepage adopta una composición editorial distinta de `start-version/`
sin cambiar el contenido ni la paleta aprobados:

- El hero combina fotografía operativa a gran escala con los ejemplos ya
  aprobados de pedido y Sami en dos superficies de vidrio como máximo.
- El workflow deja la cuadrícula uniforme de tarjetas y pasa a una secuencia
  numerada junto a un panel fotográfico (sticky en escritorio) durante parte
  del scroll.
- El workflow asigna una fotografía distinta a cada paso: pedido en tablet,
  preparación en almacén, entrega y reportes de oficina. Las cuatro viven sólo
  en el panel visual lateral: en móvil aparece antes de la secuencia de texto y
  en escritorio permanece sticky y cambia con el paso activo. No se insertan
  imágenes en los capítulos de texto. Se reutilizan placeholders autohospedados
  registrados en `src/content/media/products.ts`; son ilustrativos y no
  representan clientes ni operaciones reales de Listaso.
- Los encabezados aparecen desde una máscara de texto; los grupos usan
  entradas cortas y escalonadas con un desenfoque gaussiano transitorio de
  5–8 px, y los medios usan opacidad, traslación y escala. No hay scroll
  hijacking ni `backdrop-filter` animado.
- `HomeMotion` es una mejora progresiva con `IntersectionObserver`: el
  contenido es visible por defecto, se respeta `prefers-reduced-motion` y no
  se añadió GSAP ni otra dependencia.
- La conversación de SAMI reutiliza el patrón y la secuencia del componente
  `components/sami-conversation.tsx` incluido en el ZIP **Guide Sami Listaso
  AI**. La adaptación conserva el copy aprobado de esta Homepage, se ejecuta
  en loop sólo mientras permanece dentro del viewport y la pestaña está
  visible, conserva el punto de la secuencia al detenerse e incluye un control
  de pausa/reanudación. Con `prefers-reduced-motion` muestra directamente el
  estado final y elimina el movimiento.
- El fondo de SAMI suma dos orbes cromáticos de gradiente que se desplazan
  lentamente sólo con `transform`; el panel usa un borde luminoso estático y
  vidrio oscuro acotado. No se incorporaron filtros SVG, desenfoques globales
  ni nuevas dependencias.
- El header, los dropdowns de escritorio y el menú móvil adaptan el lenguaje
  de Neon Glass Context Menu con vidrio estático, borde cromático enmascarado y
  una entrada de 220 ms. Los colores provienen de roles semánticos de Listaso,
  por lo que responden a tema claro/oscuro y conservan fallbacks sólidos para
  transparencia reducida, falta de soporte y colores forzados.
- El logo de SAMI comparte línea con el badge “NEW · AI ASSISTANT”. Su hover
  reutiliza `NoticeLogo` de Guide Sami: rotación progresiva con retorno inercial
  y aura azul/aqua. Sólo responde a puntero no táctil; con movimiento reducido
  permanece estático.
- Las fotografías de Unsplash son placeholders autohospedados y optimizados.
  No representan clientes, empleados ni instalaciones de Listaso.
- El footer reorganiza la navegación, oficinas, contacto, redes y legales en
  una superficie editorial. Una banda final permite abrir una consulta
  precargada sobre Listaso en cuatro asistentes externos; el prompt exige usar
  `/llms.txt`, separar hechos de inferencias y citar las fuentes oficiales.
  Los logotipos identifican destinos externos y no declaran integraciones. El
  lockup oficial de Listaso tiene un parallax CSS progresivo, estático con
  movimiento reducido y sin JavaScript.

| Archivo | Fuente | Autor | Dimensiones | Peso | Estado |
| --- | --- | --- | --- | --- | --- |
| `public/images/home/warehouse-aisle.webp` | `https://unsplash.com/photos/M7G_m5XJ-go` | Russ Murray | 1000×1250 | 201,764 bytes | Placeholder hero; dentro del límite de 200 KiB |
| `public/images/home/operations-shelving.webp` | `https://unsplash.com/photos/rN6zOBGSZjM` | Adrien Olichon | 960×640 | 65,916 bytes | Placeholder de sección; dentro del límite de 80 KiB |

El manifiesto técnico y las instrucciones de reemplazo están en
`src/content/media/placeholders.ts`.

Las fotografías por paso del workflow se mapean en `HowItWorks` a
`productMedia.preSalesTablet`, `inventoryFloor`, `deliveryHandTruck` y
`backOfficeDashboards`; su fuente, atribución, dimensiones y brief están en
`src/content/media/products.ts`.

| # | Sección | Componente | Contenido | CTA → destino | Activos | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| — | Header | `SiteHeader` | Navegación de `start-version` + DEC-011 | Log in → `app.listaso.com/BOClassic/site/login.aspx`; Book a demo → Calendly | Logo horizontal oficial (navy y blanco según tema) | CONFIRMADO |
| 1 | Hero | `HomeHero` | Eyebrow, H1 "Sell more. Deliver on time. Get paid faster.", lead, calificaciones (4.7 Google, 5.0 QuickBooks App Store) | Book a free demo → Calendly; Learn more about Listaso Technology → `/join-us/` | Fotografía Unsplash temporal; ejemplos de pedido y Sami en vidrio; SAMI WebP | CONFIRMADO |
| 2 | Cifras | `ProofStrip` | 5 cifras (Since 2015, 500+, 3,000+, 2M+, $1.8B+) | — | — | CONFIRMADO (D1; conteos actualizados 17 nov 2026) |
| 3 | Cómo funciona | `HowItWorks` | 4 pasos + 4 capacidades | `/pre-sales/`, `/inventory/`, `/delivery/`, `/back-office/`, `/b2b-ecommerce/`, `/forms/`, `/integrations/`, `/industries/` | 4 fotografías Unsplash temporales; iconos Listaso | CONFIRMADO |
| 4 | SAMI | `SamiSpotlight` + `SamiConversation` | Badge, H2 orientado a respuestas desde los datos del negocio, lead, 4 chips, precio "From $59" | Start Your 14-Day Free Trial → `/sami/#sami-sales-contact` | SAMI WebP; conversación animada reutilizada de Guide Sami | Copy/precio actualizado por Erick (22–23 oct 2026) |
| 5 | Soporte | `SupportSection` | Lenguaje no confrontativo, tabla de tiempos de respuesta, horario, cita AH/Quickchoice y puntuaciones | How support works → `/support/` | — | CONFIRMADO (D1) |
| 6 | Clientes | `CustomerProof` | 6 testimonios + 8 logos de clientes; 5 logos enlazan a los destinos entregados con `nofollow` | — | `public/customers/` (los tres recursos nuevos fueron entregados por Erick y optimizados localmente) | CONFIRMADO (D1, D8) |
| 7 | Precios | `PricingPlans` | Growth $59, Professional $69, Enterprise 360 $79 (anual $49.17 / $57.50 / $65.83), notas, add-on de Sami | Book a demo → Calendly; Compare every feature → `/plans/`; Meet Sami → `/sami/` | SAMI WebP | Actualizado por instrucción de Erick (22 oct 2026) |
| 8 | Banda final | `FinalCta` | H2 "See Listaso with your products and workflow", lead, teléfono (opción 2), `sales@` | Book a free demo → Calendly; `tel:+13059127770,2`; `mailto:sales@listaso.com` | — | CONFIRMADO |
| — | Footer | `SiteFooter` | Oficinas Miami y El Salvador; Products, Integrations y Company; contacto; redes; legales; accesos externos de IA basados en `/llms.txt`; "© 2026 Listaso Inc." | Rutas del footer; ChatGPT, Gemini, Perplexity y Claude | Logo oficial de Listaso y marcas identificadoras de los asistentes | CONFIRMADO para contenido Listaso; enlaces de asistentes sujetos a cambios de terceros |

**Excepciones a `start-version`** (todas justificadas):
- Los carruseles de reseñas pasan a una cuadrícula estática: todo el contenido
  queda visible sin JavaScript.
- El selector mensual/anual es un grupo de radios nativo, sin JavaScript.
- El mockup de teléfono se recompone con vidrio y tokens.
- No hay selector de tema ni de idioma (DEC-007; `/es/` sin paridad).

## Estado de los destinos enlazados

| Tipo | Rutas |
| --- | --- |
| Implementada en esta app | `/` |
| Existen en el sitio publicado (WordPress), todavía no en esta app | `/pre-sales/`, `/direct-sales/`, `/inventory/`, `/delivery/`, `/back-office/`, `/b2b-ecommerce/`, `/custom-development/`, `/quickbooks/`, `/sage/`, `/acumatica/`, `/sap/`, `/netsuite/`, `/zoho/`, `/acctivate/`, `/accountmate/`, `/printers-and-scanners/`, `/plans/`, `/join-us/`, `/listaso-impact/`, `/rating/`, `/contact-us/`, `/blog/`, `/privacy-policy/`, `/subscription-agreement/`, `/terms-and-conditions/` |
| Rutas nuevas aprobadas (`start-version`), sin página todavía | `/forms/`, `/sami/`, `/integrations/`, `/about/`, `/industries/`, `/support/` |
| Externos | Calendly (DEC-011), `app.listaso.com` (login), LinkedIn, YouTube, Instagram, Facebook |

En el preview de Cloudflare, los destinos que no son `/` responden 404 hasta
implementarse. No hay ningún `href="#"`.

## Pendientes

- **OG image (D4):** falta una imagen oficial de 1200×630 o la aprobación para
  descargar `Meta-Home.jpg`.
- **FIFOX (D7):** confirmar qué es y si vuelve a la Homepage.
- **JSON-LD `Organization`:** existe en `start-version`, pero se omitió porque
  no se revisó contra datos confirmados (`legalName`, `sameAs`, etc.).
- **Analytics:** confirmar los IDs vigentes y el plan de eventos antes de
  cargar GTM o GA4.
