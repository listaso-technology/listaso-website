# Products hub — contrato editorial y de medios (EN)

**Fecha:** 27 de octubre de 2026  
**Ruta:** `/products/`  
**Estado:** Implementado en `dev`; copy nuevo pendiente de revisión de Erick.

## Propósito y contenido

`/products/` reúne las nueve rutas de producto existentes. El hero, la agrupación
por tarea y el cierre hacia Integrations son copy editorial nuevo para este hub;
las descripciones de cada producto se reutilizan de `src/content/products/shared.ts`.
No se presentan grupos como planes, paquetes ni disponibilidad comercial.

| Elemento | Copy actual | Estado |
| --- | --- | --- |
| H1 | *From the first order* to the final delivery | RECOMENDACIÓN editorial; revisar |
| Lead | Explore the Listaso tools for your sales team, warehouse, drivers, customers and office. | RECOMENDACIÓN editorial; revisar |
| CTA principal | Explore products → ancla local | Implementado |
| CTA secundario | See integrations → `/integrations/` | Implementado |
| Índice | Field sales; Inventory & delivery; Customer ordering; Office & more | Agrupación editorial, no comercial |
| Cierre de conexiones | Your products and your accounting system → `/integrations/` | RECOMENDACIÓN editorial; revisar |

La metadata, canonical y Open Graph se generan con `pageMetadata`. La ruta
mantiene `noindex, nofollow` por la política de foundation; no añadirla al
sitemap ni habilitar indexación hasta la revisión editorial y SEO.

## Apps oficiales

Los destinos de `src/content/products/hub.ts` combinan las fichas públicas y
las asociaciones confirmadas por Erick el 17 de noviembre de 2026. Se muestran
como enlaces externos con el nombre de cada app.

| Página seleccionada | Apps enlazadas |
| --- | --- |
| Pre-sales | Listaso Sales (Apple, Google); Listaso Sales Order & Catalog (Apple, Google); Listaso Advanced (Apple) |
| Direct store delivery | Listaso Van Sales (Apple, Google) |
| Inventory | Listaso Warehouse Inventory (Google); Listaso Advanced Inventory (Google) |
| Delivery | Listaso Delivery (Google) |
| B2B e-Commerce | Listaso eCommerce (Apple, Google); Listaso B2B Sales (Apple, Google) |
| SAMI, BackOffice, Forms and Surveys, Custom Development | Aplicación de escritorio: `https://login.listaso.com/auth/Account/Login` |

La app Listaso Advanced de Apple corresponde a Sales con funcionalidades
adicionales; la app de escritorio compartida cubre SAMI, BackOffice, Forms and
Surveys y Custom Development según la aclaración de Erick. La app histórica
Listaso Customer Order Catalog
permanece fuera del hub porque DEC-012 la marca como descontinuándose, aunque
su ficha siga en Google Play. Las fichas son evidencia de existencia y nombre;
sus ratings, promesas y fechas no se trasladaron al copy.

## Marcos para imágenes de Diseño

El explorador reserva un marco 8:5 (4:3 en móvil) con `data-media-slot` por
producto. Desde el 12 de noviembre de 2026 el marco muestra, como relleno
temporal, la foto hero ya registrada de cada página de producto (B2B usa
`magnificMedia.designerLaptop`; SAMI, sin foto, muestra la primera pregunta de
ejemplo de su página) con el titular hero de esa página, la posición `NN / 09`,
el área y una barra de progreso; debajo, las tres primeras capacidades de la
página. Todo sale de contenido existente (`productPreviews.ts`) y puede
sustituirse por el asset de Diseño sin alterar la jerarquía. Los briefs
completos viven en `src/content/products/hub.ts` (`mediaBriefs`).

| Slot | Imagen solicitada |
| --- | --- |
| `pre-sales` | Representante tomando pedido en tienda con pantalla real |
| `direct-sales` | Venta desde camión con contexto de inventario y factura |
| `inventory` | Escaneo en almacén y flujo reconocible |
| `delivery` | Confirmación de entrega en destino |
| `b2b-ecommerce` | Cliente haciendo pedido en tienda móvil B2B |
| `back-office` | Captura autorizada de Back Office |
| `forms` | Encuesta o captura de foto durante visita |
| `sami` | Conversación con datos ilustrativos aprobados |
| `custom-development` | Ejemplo autorizado sin datos de cliente |

### Selección Envato para el preview de Inventory (17 de noviembre de 2026)

Primera sustitución por instrucción directa de Erick: “Focused Warehouse
Worker Scanning Pallets With Laser Scanner In Distribution Center”, de
eakkachaih (Envato item `5b5281f6-1094-470f-941c-223e01340e80`). Envato indica
“Lifetime Commercial License”. Copia autoalojada en WebP, 1200×800, 80 KB;
fuente, autor, fecha y licencia registrados en `src/content/media/products.ts`.
Es fotografía genérica y no representa a un cliente ni empleado de Listaso.

Se eligió foto fija para esta card: el clip relacionado dura 14 segundos, es
16:9 y no está en loop, mientras el marco mide 8:5 en escritorio y 4:3 en
móvil. La foto 3:2 se adapta con recorte moderado y queda bajo el presupuesto
de 80 KB. Las otras ocho cards conservan sus medios actuales mientras se
seleccionan recursos adecuados para sus briefs respectivos.

### Composición principal de Products (17 de noviembre de 2026)

El diseño usa el copy y CTA del hero actual a la izquierda, y reconstruye el
mosaico original a la derecha. El collage fuente `B2B-ECOMMERCE.webp` se separa
en seis WebP ligeros bajo `public/images/products/hub/tiles/` (aprox. 72 KB en
total). `src/content/products/mosaic.json` mantiene geometría porcentual del
canvas 1196×861, labels y destinos; `mosaic.ts` tipa esos datos. El panel
central "ONE CONNECTED SYSTEMS" es tipografía HTML. Las seis tiles son enlaces
con nombre accesible, foco visible y analítica `product_card_click`, sin
JavaScript.

Destinos: Sales → `/pre-sales/`, Inventory → `/inventory/`, Delivery →
`/delivery/`, B2B Ecommerce → `/b2b-ecommerce/`, Back Office → `/back-office/`
y DSD → `/direct-sales/`. La entrada de tiles es una animación CSS finita y
escalonada; `prefers-reduced-motion` muestra la composición estática.

El diagrama anterior se conserva debajo de ProductsConnection, justo antes
del CTA final. La composición ahora coloca primero la infografía y después el
copy: eyebrow “Products”, H2 “One connected system for distribution” y una
descripción que presenta las áreas de sales, inventory, delivery, customer
ordering y Back Office. El CTA y las cuatro chips de categorías se retiran de
esta sección. Los cuatro logos oficiales crecen y enlazan con sus páginas de
Pre-sales, Inventory, Delivery y Back Office; son enlaces de teclado con foco
visible y conservan el evento `product_card_click`.

Entrega recomendada: WebP/AVIF autohospedado, tamaños responsive y peso de
tarjeta ≤ 80 KB cuando sea viable. No usar marcas o datos de terceros sin
permiso. La sustitución debe revisar alt, recorte, claro/oscuro y 320–1440 px.

## Interacción y movimiento

- El hero usa SVG inline y cuatro nodos HTML. Los nodos entran una vez para
  explicar el recorrido; con `prefers-reduced-motion` quedan estáticos.
- La elección de producto usa botones `aria-pressed`, enlaces directos y
  ScrollTrigger sobre la lista nativa. Click y scroll comparten el producto
  activo y el mismo panel; en escritorio el preview queda sticky junto a la
  lista, y en móvil aparece bajo la fila elegida en el flujo normal. Así la
  tarjeta puede leerse completa y la lista no queda cubierta. No se captura el
  scroll.
- La transición GSAP usa opacity/transform y cleanup local; con
  `prefers-reduced-motion` conserva la selección y elimina el desplazamiento y
  escala animados. Al cambiar producto, la imagen anterior se funde con la
  siguiente en el panel, sin mover el marco ni retener el scroll. El panel queda
  en su posición mientras se recorre la lista de desktop.
- Todas las nueve páginas conservan un enlace directo en el HTML, también si
  JavaScript no inicia. El panel inicial muestra Pre-sales.
- Cada fila reserva un tramo de scroll compacto (desktop: `clamp(9rem, 23svh,
  13rem)`; móvil: `clamp(7rem, 19svh, 9rem)`) y muestra una descripción breve
  bajo un nombre de producto más legible. La transición de la ficha sigue
  lateralmente la dirección del scroll.
- El grupo inicial se titula “AI Assistant”; la ficha y el producto mantienen
  el nombre SAMI. En el pie, nombres y badges de apps se agrupan a la izquierda
  y “Explore product” queda a la derecha; badges y acciones usan una escala de
  texto mayor y se apilan en móvil. Las tiendas ocupan columnas fijas (Apple a
  la izquierda, Google Play a la derecha) para alinear los badges entre apps;
  a menos de 30rem, el nombre sube sobre los badges para preservar el espacio.
- Las apps se abren en otra pestaña y llevan `external_appstore_click`; los
  enlaces de producto llevan `product_card_click`. Los atributos no activan
  analytics por sí solos. Los badges SVG oficiales se sirven localmente y sólo
  aparecen en las plataformas con URL aprobada en `hub.ts`; las asociaciones
  `hub.ts`; SAMI, BackOffice, Forms and Surveys y Custom Development abren la
  URL de la aplicación de escritorio confirmada por Erick.

## Comprobaciones

`pnpm lint`, `pnpm typecheck`, `pnpm build --webpack` y `git diff --check`
pasaron. El export incluye `/products/` con un H1, canonical y noindex.
Revisión local en navegador: 390 px claro y 1440 px oscuro, selección de
Inventory, 320 y 768 px sin overflow horizontal, cero errores de consola.
Quedan pendientes revisión editorial de Erick, confirmación de asociaciones
app-producto, medios finales y QA con movimiento reducido en dispositivo real.

## Orden de navegación aprobado (17 de noviembre de 2026)

Por solicitud de Erick, los índices completos siguen SAMI, Pre-sales, Direct Store Delivery, B2B e-Commerce, Inventory, Delivery, BackOffice, Forms and Surveys, Custom Development. El orden y las descripciones del menú están en `src/content/products/index.ts`; SAMI usa “Get answers from your business data with AI”.

Header de escritorio/móvil, footer y navegación al final de las nueve páginas consumen ese orden. All Products permanece como acceso general y Pricing en el footer. El explorador deriva su orden de la misma fuente; SAMI tiene grupo propio al principio, seguido de Field sales, Customer ordering, Inventory & delivery y Office & more. Numeración del explorador y del índice de página se actualiza automáticamente. La selección inicial Pre-sales y los cambios de animación en curso permanecen intactos. Rutas, medios, apps, descripciones de las fichas y datos comerciales se conservan.

## Fotos de Explore Listaso con Envato — 18 de noviembre de 2026

DEC-028. Cada producto del explorador usa una foto propia del hub, que no se
repite en otras rutas: `productsExplorerMedia` en
`src/content/media/products.ts`, archivos 1200×750 (8:5) en
`public/images/products/hub/explorer/`, 37–48 KB, alt descriptivo. Pre-sales
9bc2dc46 (YuriArcursPeopleimages), Delivery b9383716 (prathanchorruangsak),
BackOffice 738dea87 (bernardbodo), B2B e-Commerce f8338cbc (Iakobchuk), Forms
cf23add0 (DragonImages), Custom Development 90966297 (Pressmaster). Inventory
conserva la foto Envato 5b5281f6; SAMI conserva la escena de chat. Direct
Store Delivery 547e505d (YuriArcursPeopleimages). Se eliminan del hub las
repeticiones con Pre-sales y Back Office/NetSuite y la portada Magnific.

Ajustes de lista del explorador (18 de noviembre, Erick): iconos de 44×44 px
(40×40 bajo 40rem, glifo 24/20 px); se eliminan los números 01–09 de la lista
y el “NN / 09” del chip del preview, que ahora muestra el nombre del producto;
la línea de acento lateral ocupa toda la altura del renglón resaltado, tanto en
hover como en el seleccionado.
