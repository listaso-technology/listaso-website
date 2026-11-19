# Contrato de contenido — Páginas de producto en inglés

**Fecha:** 13 de octubre de 2026
**Agente:** Claude, `feat/homepage` (en paralelo con Codex; sin tocar sus
archivos reservados)
**Estado:** Implementado, pendiente de revisión de Erick.

Etiquetas (PROJECT_MASTER): CONFIRMADO, OBSERVACIÓN, HIPÓTESIS,
RECOMENDACIÓN, DESCONOCIDO, REQUIERE VALIDACIÓN DEV.

## Instrucción de origen

Erick pidió el 12 de octubre de 2026 implementar las nueve páginas de
Products con el copy de referencia existente y fotografías de Unsplash como
relleno temporal, en tema claro y oscuro, sin modificar el trabajo de Codex.
Se registra como DEC-014 (propuesta en `docs/DECISIONS.md`).

**Fuente de copy (CONFIRMADO):** `start-version/source/build/pages.py`
(`product_page`, `R`, `related`, `int_section`), `pages_more.py`
(`sami_body`, `SAMI_FAQ`, `forms_body`) y `lsbuild.py` (`phero`,
`cta_band`). Se usó el texto en inglés tal cual, con dos ajustes de forma:

- etiquetas alineadas con la navegación ya revisada ("Forms and surveys",
  "Excel and PDF reports", "Works with Claude and ChatGPT" — orden
  actualizado por Erick el 26 de octubre de 2026);
- "pick &amp; pack" pasa a "pick and pack".

No se añadieron claims, cifras, precios, integraciones ni compromisos.

## Rutas implementadas

| Ruta | Title | Hero (eyebrow / H1) | Plan | Secciones | Relacionados |
| --- | --- | --- | --- | --- | --- |
| `/pre-sales/` | Mobile Order Taking App for Sales Reps \| Listaso | Pre-sales app / *Take orders faster* with every customer's prices in hand | Included in every plan, from Growth at $59 per user a month | Features (9), A store visit (4 pasos) | DSD, Forms, Sami |
| `/direct-sales/` | Direct Store Delivery (DSD) & Van Sales App \| Listaso | Direct store delivery (DSD) / *Sell, invoice and collect* right from the truck | Included from Professional, $69 per user a month | Features (9, 3 categorías), Built for your drivers (4 beneficios + factura impresa), Printers and Scanners | Inventory, Delivery, Sales |
| `/inventory/` | Warehouse & Inventory App for Distributors \| Listaso | Inventory app / *Know what you have* in every warehouse and every truck | Included from Professional. Lot tracking, multi-bin and truck loading in Enterprise 360. | Features (9), Fresh product (6 checks + lotes FIFO + Which plan?) | Delivery, DSD, Back Office |
| `/delivery/` | Delivery App with Routes & Proof of Delivery \| Listaso | Delivery app / *Deliver on time* and prove every delivery | Included from Professional. Delivery route planner in Enterprise 360. | Features (6), Why it matters (4 checks + ruta del día) | Inventory, DSD, Back Office |
| `/back-office/` | BackOffice for Sales, Inventory & Routes \| Listaso | BackOffice / *One system* for all your operations | Included in every plan | Features (9), Better decisions (4 checks + Meet Sami + flujo de pedidos) | Forms, Sami, Custom |
| `/b2b-ecommerce/` | B2B Online Store for Distributors \| Listaso | B2B online store / *Take orders* even while you sleep | Professional includes 40 customer logins. Enterprise 360: unlimited. | Features (3 destacadas + 6) | Pre-sales, Back Office, DSD |
| `/forms/` | Retail Execution: Forms & Surveys for Store Visits \| Listaso | New · Forms and Surveys / *Know what happens* at every store visit | Included in Enterprise 360 package | How it works (4), Question types (12), Use cases (3) | Pre-sales, Back Office, Sami |
| `/sami/` | Sami AI Assistant for Distributors \| Listaso | Ask your business anything. Sami has the answers (Bold + Regular, sin italic); lead y aviso de prueba según DEC-029 | Starter $59, Professional $159, Business $299 per team/month · 14-day trial · onboarding fees waived through Dec 31, 2026 or with annual billing | Interactive examples (5), Features (4), pricing (3 plans + $10 Sami Credit), formulario Zoho, exclusive rotating FAQ (6) | — (copy y precios revisados por Erick, 22–23 oct 2026; Professional actualizado 18 nov 2026) |
| `/custom-development/` | Custom Development & Reports for Distributors \| Listaso | Custom Development / *Made for the way* your business works | — (la fuente no tiene) | What we build (3), How it works (4) | Back Office, Sami, Forms |

Todas las páginas de producto, salvo Forms y Sami, incluyen la franja de
integraciones (como `product_page` en la fuente). Todas cierran con el
`FinalCta` de la Homepage.

**CTAs.** Hero de producto: "Book a free demo" (Calendly, DEC-011) y
"See pricing" → `/plans/`. SAMI: hero "Start Your 14-Day Free Trial"
→ `#sami-sales-contact` y "See Pricing" → `#sami-pricing`; los tres botones
de los planes dicen exactamente "Start your 14-day free trial" y llevan al
formulario Zoho. Erick confirmó el 23 de octubre de 2026 que la promoción
de SAMI es de 14 días (DEC-025).

**Metadata.** Title y description de la fuente; canonical
`https://listaso.com/<ruta>/`; Open Graph básico (`type`, `url`,
`site_name`, `title`, `description`, `locale`). Siguen `noindex, nofollow`
por el layout raíz (DEC-006). Sin hreflang, sin `og:image` y sin JSON-LD.

**Analytics.** Atributos `data-analytics-*` neutros, sin scripts:
`cta_demo_click` (`<ruta>-hero`, `sami-pricing-<plan>`), `cta_secondary_click`,
`product_card_click` (tarjetas relacionadas) y `sami_cta_click`
(`back-office`).

## Ejemplos ilustrativos

Los mocks (pedido, inventario del camión, lista de picking, lotes FIFO,
parada entregada, dashboard, flujo de pedidos, tienda B2B, encuesta, plan de
proyecto) son composiciones ilustrativas, igual que en la Homepage:

- reutilizan los nombres y productos de ejemplo ya aprobados en
  `src/content/home/en.ts` (cliente genérico “Customer Name 001”; tortillas,
  queso fresco, horchata, jalapeños). Desde el 18 de noviembre de 2026 no se
  muestran nombres de empresas, ni siquiera ficticios (Erick);
- se exponen como una sola imagen accesible (`role="img"` + descripción) con
  el detalle interno `aria-hidden`;
- las cantidades de stock, lotes, fechas y barras del dashboard son
  ilustrativas y no representan métricas de Listaso.

En `/sami/`, las cinco conversaciones muestran ejemplos ilustrativos de saldos
de clientes, clientes inactivos, facturas vencidas, margen bruto por producto y
tendencias de compra. Sus nombres genéricos, importes, porcentajes, periodos e
identificadores de factura no representan datos de clientes reales. Las tarjetas
XLSX/PDF son vistas ilustrativas; no enlazan ni descargan archivos. La capacidad
de generar reportes Excel y PDF ya figura en el copy aprobado de la página.

**Ajustes de copy de SAMI (26 de octubre de 2026, Erick).** El hero muestra
“From $59 a month” y presenta a “SAMI, your Listaso AI Assistant”.
La revisión posterior del mismo día cambia el cierre del párrafo a
“Available in +30 languages”, coloca el precio en un chip blanco y da mayor
jerarquía a “SAMI has the answers” frente a “Ask your business anything.”.
La introducción de ejemplos se eliminó. En Features y en las referencias de
SAMI, Claude aparece antes que ChatGPT. Pricing simplifica el texto de
conexión y dice “Try any plan for a 14-day free trial”. Sales abre con
“Let's talk about SAMI” y usa “Contact form”; el enlace alternativo del
formulario se refiere a completarlo. La oferta sigue siendo de 14 días.

La encuesta de Forms reemplaza el cliente de ejemplo de la fuente
("&Alaska, Inc.") por el de la Homepage, para no mostrar una empresa real.

## Fotografía temporal (DEC-009)

Nueve imágenes de Unsplash, licencia gratuita (ninguna Unsplash+, verificado
con el endpoint de descarga de cada foto), autohospedadas y optimizadas en
WebP. Recortes elegidos para no mostrar marcas de terceros. Manifiesto con
autor, URL y brief de reemplazo: `src/content/media/products.ts`.

| Archivo | Uso | Autor | Tamaño | Peso |
| --- | --- | --- | --- | --- |
| `presales-tablet-order.webp` | Hero Pre-sales | Björn Antonissen | 1000×1250 | 97.6 KB |
| `dsd-produce-crates.webp` | Hero DSD | Ali Nuredini | 1000×1250 | 148.8 KB |
| `inventory-warehouse-floor.webp` | Hero Inventory | Adrian Sulyok | 1000×1250 | 173.5 KB |
| `inventory-forklift.webp` | Planes de Inventory | Homa Appliances | 640×800 | 66.0 KB |
| `delivery-hand-truck.webp` | Hero Delivery | Richard Stachmann | 1000×1250 | 145.0 KB |
| `delivery-driver-van.webp` | Why it matters | Polina Kuzovkova | 880×660 | 66.5 KB |
| `backoffice-dashboards.webp` | Hero Back Office | Apex Virtual Education | 1000×1250 | 81.1 KB |
| `forms-produce-shelf.webp` | Encuesta e Ideas de Forms | Hanz Dela Cruz | 640×800 | 74.7 KB |
| `custom-whiteboard.webp` | Hero Custom development | Kaleidico | 1200×900 | 59.8 KB |

Todos dentro del presupuesto (hero ≤ 200 KB, tarjeta ≤ 80 KB). Se
descartaron candidatas con marcas visibles (Renault, Square, SpotOn, Cova,
Columbia, Hyster, Apple, cajas con marca). B2B online store no usa foto: su
hero es la tienda ilustrada.

## Excepciones a `start-version`

- Grids de 3 columnas de la fuente pasan a listas tipo ficha técnica con
  icono Listaso por función.
- B2B: tres funciones destacadas (Made for each customer, Quick reorders,
  Invoice payments) y las otras seis en lista; mismo copy.
- "A store visit", "From the office to the store and back" y "How it works"
  se presentan como recorridos numerados.
- FAQ de Sami con `<details>` nativos; no hay JSON-LD `FAQPage`.
- Breadcrumb visible (Home / página); el JSON-LD `BreadcrumbList` de la
  fuente se omite, igual que el resto de structured data.
- La tira de ERPs omite la etiqueta "Certified" de QuickBooks hasta
  confirmarla.

## Decisiones abiertas (para Erick)

| ID | Pregunta | Estado actual |
| --- | --- | --- |
| P1 | ¿Se aprueban los precios y planes de Listaso (Growth $59, Professional $69, Enterprise 360 $79, 40 customer logins)? | Nuevos precios globales instruidos por Erick el 22 oct 2026; precios SAMI aclarados en la imagen aportada el mismo día |
| P2 | ¿Se aprueba el SAMI Credit ($10)? | Aclarado por Erick el 22 oct 2026; implementado |
| P3 | ¿Se aprueban los modelos de hardware nombrados (Zebra, Bixolon, Woosim, Star Micronics, Socket Mobile, Brother)? | De la fuente. Implementado como texto, sin logos |
| P4 | ¿QuickBooks "Certified"? | Omitido |
| P5 | Producto → logo (D6 de la Homepage): ¿usar los logos oficiales de Delivery, Back Office, eCommerce, Van Sales y Warehouse/Advanced Inventory en sus páginas? | Sin logos de producto; se usan iconos Listaso |
| P6 | JSON-LD (`BreadcrumbList`, `SoftwareApplication`, `FAQPage`) | Omitido hasta validar datos |
| P7 | `og:image` por página | Pendiente (igual que la Homepage) |
| P8 | Versión en español (`/es/...`) | Fuera de alcance |

## BackOffice — brief aplicado (11 de noviembre de 2026)

Fuente aprobada: adjunto de Erick «Actualizar la página web de BackOffice de Listaso». Alcance exclusivo de `/back-office/`: nombre BackOffice (incluido footer sólo en esta ruta), hero y descripción exactos del brief, CTA Book a Demo / Pricing conservando Calendly y `/plans/`, ocho títulos capitalizados y descripción de Customers, products and prices. PDF conserva Available from Professional Package; Custom Templates y Forms Builder conservan Available from Enterprise 360 una sola vez. Reportes usa el texto aprobado con SAMI, the Listaso AI Assistant; se preservan checks y visuales. El siguiente producto muestra B2B eCommerce en sus dos etiquetas mediante configuración local, sin modificar navegación global ni destinos. Incluido en todos los planes sigue referido al producto base.

## Custom Development — brief aplicado (11 de noviembre de 2026)

Fuente aprobada: adjunto de Erick «Actualizar la página web de Custom Development de Listaso». Breadcrumb y etiqueta Custom Development; titular preservado. Hero y proceso usan las descripciones exactas del brief; Book a Demo / Pricing conservan Calendly y `/plans/`. Se retira exclusivamente SpecSheet (resumen duplicado bajo la imagen) con sus componentes y estilos locales sin consumidores. Se conservan las secciones principales, imágenes y comportamiento. Custom Reports, Custom Integrations y New Features mantienen orden; sólo la descripción de Reports cambia. StickyStory omite los cuatro indicadores pequeños únicamente aquí, conserva marcadores principales, captions e interacción. Relacionados, integraciones, siguiente producto, CTA final y footer sin cambios.

## Forms and Surveys — brief aplicado (11 de noviembre de 2026)

Fuente: adjunto aprobado por Erick «Actualizar la página de Forms and Surveys de Listaso». Nombre local de producto y navegación Forms and Surveys; hero, dos descripciones del proceso, disponibilidad Enterprise 360 package, encabezado de tipos y sección USE CASES actualizados con copy exacto. Titular, imagen, CTA, doce tipos y demás casos sin cambios. Carrusel horizontal local con lista única, desplazamiento lineal lento con reversa en extremos, scroll táctil y controles anterior/siguiente/pausa; pausa por hover, foco e interacción, sin autoplay con movimiento reducido. Sustituye la marquesina únicamente en Forms, sin alterar la decisión de movimiento de otras marquesinas. Rediseño visual (12 de noviembre de 2026, instrucción de Henry): tarjetas numeradas con miniatura decorativa de cada campo, barra de progreso en lugar de la barra de desplazamiento nativa y controles redondos bajo el carril; mismos doce tipos, orden y comportamiento. Después, por instrucción de Henry, bucle infinito sin botón de pausa (ver DEC-022, ampliación del 12 de noviembre).

La instrucción global de retirar indicadores pequeños duplicados elimina los current/total de StickyStory en todos sus procesos. Se conservan números principales y captions. Se revisaron FeatureStack, FeatureTabs, HomeCapabilities y NextPage: sus contadores no duplican un número principal o sirven de orientación/navegación, por lo que se preservan, al igual que pasos del ejemplo de encuesta, precios, cantidades y datos.

## Pre-sales: hero con motion graphic de Marketing — 18 de noviembre de 2026

El hero de `/pre-sales/` sustituye la foto Pexels y el panel `OrderPanel` por
`PreSalesHeroArtwork`, armado con la composición de Marketing (`Recursos Web
__ MKT/Sales`): foto de tablet (520/780/1041 px, 36–94 KB, alt descriptivo,
carga prioritaria), tarjeta de producto (WebP 320/640) y tarjeta Catalog
(SVG). Movimiento sólo CSS (opacity/transform): entrada escalonada, flotación
suave de tarjetas y ciclo de 7.2 s en el que un toque sobre el jugo en la
tablet hace pulsar el “+” de la tarjeta de producto. Estático con
`prefers-reduced-motion`. Copy, CTAs, breadcrumbs, ratings y metadata sin
cambios. `HeroEditorial` acepta `media` para composiciones propias.
Originales en `assets/media/masters/marketing/pre-sales/hero/`.

## Pre-sales: bento con video y visita a tienda con fotos Envato — 18 de noviembre de 2026

Para controlar peso, se intercala: video en el bento, fotos en la visita.

- Bento (“Everything a rep needs”): “Photo catalog” y “Payment collection”
  usan clips Envato (1ba15304 SSTKPresents; d9a8eedd Tonefotografia) en
  `public/videos/pre-sales/`, MP4 H.264 1280×720 sin audio de 8 s y 7 s
  (655/747 KB) con poster WebP. `EditorialVideo` (cliente) carga el archivo
  sólo con un tercio visible, pausa fuera de pantalla o en pestaña oculta,
  mantiene el poster con movimiento reducido. Sin control visible de
  pausa por decisión de Erick (18 de noviembre). `BentoFeatures` acepta fotos o clips.
- “A store visit”: cuatro fotos 4:3 (1400×1050, 54–95 KB) con alt por paso:
  cb9a3b7e, c403bb74, 41ddc6bb, 3ca1254a. Se eliminan de la página las cinco
  portadas Magnific, el video Pexels compartido con Home y la foto del hero
  anterior repetida en el primer paso.

## Direct Store Delivery: hero con motion graphic de Marketing — 18 de noviembre de 2026

`DsdHeroArtwork` sustituye la foto `truck-mountain` y el panel
`TruckStockPanel` en `HeroStatement` (nueva prop `media`). Recursos de
`Recursos Web __ MKT/DSD`: foto del conductor con impresora de cinturón
(520/780/1041 px, 40–104 KB, alt descriptivo, carga prioritaria) y tarjeta
de cliente “Customer Name 003” (SVG). Ciclo CSS de 7.2 s que cuenta la venta:
toque en el teléfono → brillo en la etiqueta “Tax 15%” → brillo que recorre
el recibo impreso → confirmación en la tarjeta de cliente; entrada
escalonada y flotación suave. Estático con movimiento reducido. Copy, CTAs y
metadata sin cambios. Originales en `assets/media/masters/marketing/direct-sales/hero/`.

## Direct Store Delivery: sección Features — 18 de noviembre de 2026

La sección deja de usar acordeones (dos de tres categorías aparecían vacías).
Las tres categorías y sus nueve funcionalidades quedan visibles: cada tarjeta
abre con el resultado (título de categoría con icono) y debajo las tres
funcionalidades que lo hacen posible, con icono, título y descripción
aprobados. Agrupación ajustada por afinidad (sin copy nuevo):
- Truck Inventory Under Control: Live Truck Inventory, Inventory Transfers,
  Print and Scan.
- More Productive Stops: Route Planner, Proof of Delivery, Work Offline.
- Move Sales and Payments: Purchase History, Promotions, Payment Collection.

## Direct Store Delivery: “Built for your drivers” — 18 de noviembre de 2026

La portada Magnific `vanDriver` se sustituye por el clip Envato b41635f5
(YuriArcursPeopleimages, entrega de pedido en tienda), recorte vertical 4:5,
720×900, 6.2 s, 419 KB, con poster; usa `EditorialVideo`. El clip y la
factura impresa forman una sola composición (la factura se superpone al
borde del video); el copy ocupa 5 de 12 columnas con más aire. `ColorBand`
pasa de dos piezas (`pair`) a una composición (`visual`). La factura y todos
los mocks usan el cliente genérico “Customer Name 001” en lugar de un nombre
de empresa.

## B2B e-Commerce: Features con video — 18 de noviembre de 2026

El escenario de las tres funcionalidades destacadas (`StoreShowcase`) cambia
la portada Magnific `designerLaptop` por el clip Envato fe0a79a1
(Evgeny_Gonchar): una empleada muestra el catálogo en tablet a un cliente en
el pasillo. MP4 1280×720, 8 s (3–11 s del original), 641 KB, poster WebP;
`EditorialVideo` conserva el paneo por funcionalidad de la clase `.photo`.
Copy y mocks sin cambios.

## Delivery: hero con motion graphic de Marketing — 18 de noviembre de 2026

`DeliveryHeroArtwork` (vía `HeroEditorial` `media`) sustituye la foto
`delivery-hand-truck` y el panel `StopPanel`. Recursos de `Recursos Web __
MKT/Delivery`: foto con panel de firma (520/780/1041 px, 56–133 KB, alt
descriptivo, carga prioritaria) y tarjeta de seguimiento “[1006] WAREHOUSE
MIAMI / MIAMI, FL” (SVG; ubicación genérica, sin nombre de empresa). Ciclo
CSS de 7.2 s: se llena “Started Driving”, corre la línea, se llena “Stop
Arrived”, toque en la tablet y captura de la firma (barrido aqua y contorno).
Estático con movimiento reducido (puntos visibles). Originales en
`assets/media/masters/marketing/delivery/hero/`.

## Delivery: Features con video — 18 de noviembre de 2026

La sección usa un solo medio para todo el recorrido de seis funcionalidades
(fondo del panel destacado que se desplaza con el scroll). La portada
Magnific `vanBoxes` se sustituye por el clip Envato 2deeb3ae (kitreel): el
repartidor descarga el pedido de la camioneta a la carretilla frente al
cliente. MP4 1280×720, 8 s (2–10 s), 677 KB, poster WebP. `FeatureIndex`
acepta foto o clip (cambio aditivo; Custom Development y QuickBooks sin
cambios).

## Delivery: “Why it matters” — 18 de noviembre de 2026

- Fondo: la portada Magnific `onionUnloading` se sustituye por el clip
  Envato cebcebdd (Wavebreakmedia): repartidor y encargado revisan la entrega
  en una tablet junto a la camioneta. Sólo el tramo de la tablet (0.5–5.8 s,
  se corta el apretón de manos), 1280×720, 559 KB, poster WebP.
- Ruta animada (`RouteStory`): el camión rojo va al frente de los marcadores
  (la pista ya no crea un contexto de apilamiento), se detiene centrado en
  cada parada (posiciones medidas, sin depender del alto del texto), espera
  1.7 s por parada y 2.2 s en la última, y repite en bucle mientras la
  sección está visible; se pausa fuera de pantalla o en pestaña oculta.
  Movimiento reducido: estado final sin bucle. Ajuste posterior: cada parada
  y su beneficio se marcan al llegar el camión (no al salir), y los
  beneficios se listan en el orden de la ruta (firma, devoluciones, pagos,
  rutas) para que se iluminen de arriba abajo; mismo copy aprobado.

## Inventory: hero con motion graphic de Marketing — 18 de noviembre de 2026

`InventoryHeroArtwork` (vía `ProductHero` `media`) sustituye
`InventoryHeroMedia`. Recursos de `Recursos Web __ MKT/Inventory`: foto del
almacén con insignias Receive, Pick & Pack y carga de camión (520/780/1041 px,
54–130 KB, alt descriptivo, carga prioritaria) y tarjeta “Warehouse: WH Texas
/ Ref Number” (WebP 520/820 px, decorativa). Ciclo CSS de 7.2 s que recorre una
recepción: campo Warehouse → Ref Number con cursor → pulso de escaneo →
Receive → Pick & Pack → camión. Estático con movimiento reducido; superposiciones
ocultas en `forced-colors`. Tamaño: hasta 36rem en desktop, 27rem en
tablet y ancho completo en móvil. Originales y maqueta de referencia en
`assets/media/masters/marketing/inventory/hero/`.

**Ajustes de Sami según lineamientos v1.0 (18 de noviembre de 2026, DEC-029).**
El lead del hero deja de repetir “your Listaso AI Assistant” (ya está en el
tagline) y usa mensajes aprobados: “Ask about your sales, customers,
inventory and orders in everyday language, in English or Spanish. Right
from your Listaso BackOffice.” Se retira “Available in +30 languages”, que
contradecía la FAQ y los lineamientos. La nota bajo el CTA es “Free trial
available to current Listaso customers.” y el CTA del hero pasa a “Start
your 14-day free trial”. La tarjeta de integraciones dice “Works with Claude,
ChatGPT and Copilot”. Las frases de tarifa (“Connecting Claude or ChatGPT
doesn't have an extra fee”) y la FAQ no se extienden a Copilot hasta que
Erick confirme ese costo.

**Aviso de prueba (19 de noviembre de 2026, Erick).** La nota bajo el CTA del
hero de `/sami/` pasa a “Free trial for current Listaso customers only.” para
dejar claro que la promoción es sólo para clientes actuales.

## Inventory: Features y “Built for food distribution” con video — 19 de noviembre de 2026

Bento de Features: las dos celdas con foto llevan clips Envato decorativos
(sin controles; sólo se reproducen visibles y nunca con movimiento reducido):
“Receive from vendors” con un trabajador que revisa cajas en una tablet junto a
la camioneta (40573c00, YuriArcursPeopleimages) y “Catch-weight Products” con
una repartidora que revisa el pedido en la tablet (3a1ef37d, africaimages).
`FreshProduct`: el clip de un repartidor que revisa la lista de carga en la
tablet dentro de la camioneta (658af247, YuriArcursPeopleimages) sustituye la
foto `barcodeScan`. Registro en `src/content/media/inventory.ts`; originales en
`assets/media/masters/envato/inventory/`.
