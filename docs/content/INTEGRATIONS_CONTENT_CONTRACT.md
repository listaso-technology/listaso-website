# Contrato de contenido y viabilidad — Integrations (EN)

**Fecha:** 13 de octubre de 2026
**Agente:** Claude, `feat/homepage` (en paralelo con Codex; sin editar sus
archivos reservados)
**Estado:** Implementado, pendiente de revisión de Erick y de validación Dev.

Etiquetas (PROJECT_MASTER): CONFIRMADO, OBSERVACIÓN, HIPÓTESIS,
RECOMENDACIÓN, DESCONOCIDO, REQUIERE VALIDACIÓN DEV.

## 1. Alcance

Diez rutas: el hub nuevo, ocho integraciones contables y la página de
hardware. Las nueve últimas **ya están publicadas en WordPress** y tienen
impresiones en Search Console.

| Ruta | Estado actual | GA / GSC (68 días) | Title nuevo (fuente: `start-version`) | Title publicado (Yoast) |
| --- | --- | --- | --- | --- |
| `/integrations/` | Nueva (DEC-013) | — | Integrations: QuickBooks, Sage, SAP, NetSuite & More \| Listaso | — |
| `/quickbooks/` | WP publicada | 15 s · 4 c / 607 i | QuickBooks Integration for Distributors \| Listaso | Integrations - QuickBooks |
| `/sage/` | WP publicada | 6 s · 1 c / 53 i | Sage 100 Integration for Distributors \| Listaso | Integrations - Sage |
| `/acumatica/` | WP publicada | 7 s · 0 c / 435 i | Acumatica Integration for Distributors \| Listaso | Integrations - Acumatica |
| `/sap/` | WP publicada | 5 s · 0 c / 54 i | SAP Integration: Sales & Inventory App \| Listaso | Integrations - SAP |
| `/netsuite/` | WP publicada | 3 s · 0 c / 39 i | NetSuite Integration for Field Sales & Inventory \| Listaso | Integrations - NetSuite |
| `/zoho/` | WP publicada | 8 s · 0 c / 79 i | Zoho Books & Zoho Inventory Integration \| Listaso | Integrations - Zoho |
| `/acctivate/` | WP publicada | 7 s · 0 c / 176 i | Acctivate Integration for Mobile & DSD Sales \| Listaso | Integrations - Acctivate |
| `/accountmate/` | WP publicada | 5 s · 1 c / 76 i | AccountMate Integration for Distributors \| Listaso | Integrations - AccountMate |
| `/printers-and-scanners/` | WP publicada | 11 s · 5 c / 76 i | Compatible Printers & Scanners \| Listaso | Integrations - Printers and Scanners |

Fuentes: `start-version/source/build/pages_more.py` (`integrations_body`,
`erp_page`, `QB_EXTRA`, `SAGE_EXTRA`, `printers_body`), export WXR de
WordPress del 8 de octubre de 2026 (sólo lectura) y
`docs/seo/ROUTE_CONTENT_MATRIX.md`.

## 2. Estructura implementada

**Hub `/integrations/`.** Hero → "Two directions, zero double entry"
(qué entra y qué sale) → "Pick your system" (8 tarjetas) → "Hardware and
custom work" → banda final de demo.

**Cada sistema contable.** Hero con breadcrumb Home / Integrations / Sistema,
panel ilustrativo de sincronización (primeras filas de la tabla) y línea de
compatibilidad cuando la fuente la tiene → "What you get with Listaso and X" → tabla "How the X sync works" (tabla de datos real, con
la dirección escrita) → prueba social cuando existe → "Other systems we
connect to" (excluye el sistema actual) → banda final.

- QuickBooks añade "Find us in the QuickBooks App Store": enlaces a los
  listados Desktop y Online, calificación 5.0 y reseña de AH (Quickchoice).
- Sage 100 añade la reseña de Mark Somwaru (ya aprobada en la Homepage).

**Printers and scanners.** Hero sin CTAs (como la fuente) con la factura
impresa → "Three ways to print" → tabla de 13 modelos compatibles →
requisitos de teléfonos y tabletas.

## 3. Qué se reutilizó

| Recurso | Origen | Uso |
| --- | --- | --- |
| Cifras de marca (Since 2015, 500+, 3,000+, 2M+, $1.8B+) | `ProofStrip` de la Homepage, aprobado en DEC-013 | **Retiradas** el 13 de octubre de 2026 por decisión de Erick: sólo Homepage y About us |
| Calificación 5.0 en QuickBooks App Store y `Stars` | Homepage (DEC-013) | Hero y sección certificada de QuickBooks |
| Reseña de Mark Somwaru | `customers.testimonials` (DEC-013 D8) | Sage 100 |
| `FinalCta`, `HomeMotion`, `SectionHeader`, `Signature`, `brandMesh` | Homepage | Todas |
| `ProductHero`, `FeatureGrid`, `CheckList`, `IntegrationsBand`, `LinkCard`, `PrintedReceipt`, `ProductSection` | Páginas de producto | Todas |

Sin fotos nuevas, sin iconos nuevos, sin Client Components nuevos y sin
dependencias.

## 4. Viabilidad: lo que se debe tomar en cuenta

### A. Claims técnicos (REQUIERE VALIDACIÓN DEV / Producto)

WordPress ya publica estos mismos claims en esas URLs ("certified",
"4+ years", "two-way", "real-time", "GPS", "Zoho CRM"), así que el copy no
introduce promesas nuevas. Aun así son hechos técnicos que deben confirmarse
antes del cutover:

1. **Tablas de sincronización.** Dirección de cada dato en los ocho sistemas.
   Llamativos:
   - en QuickBooks todo es "Both ways", incluidos "Custom developments";
   - en SAP "Warehouse transfers" entra a Listaso, mientras que en los demás
     sistemas sale.
2. **"Certified for 4+ years".** Es un dato que envejece. RECOMENDACIÓN: usar
   el año de certificación ("certified since 20XX").
3. **Zoho.** La línea de compatibilidad dice "Zoho Books and Zoho Inventory",
   pero la primera función es "Zoho CRM contacts". Confirmar si CRM está
   soportado.
4. **"Real time"** (SAP, AccountMate, Sage, Acumatica). Confirmar la
   frecuencia real de sincronización.
5. **Producto exacto de cada fabricante.** Sage 100 (¿y Sage 50 o Intacct?)
   y SAP (¿Business One, S/4HANA?). La URL `/sage/` es genérica y la página
   habla sólo de Sage 100.
6. **QuickBooks Desktop.** OBSERVACIÓN externa: Intuit dejó de vender
   suscripciones nuevas de Desktop Pro, Premier y Mac en EE. UU. desde 2024 y
   mantiene Enterprise. Confirmar si el mensaje "Desktop and Online" sigue
   siendo correcto para clientes nuevos.
7. **Hardware y dispositivos.** Los 13 modelos y los mínimos (iPhone 13 con
   iOS 16, Android 8.1, 3 GB de RAM) deben estar vigentes en 2026.
8. **GPS tracking** ("ride along" con cada vendedor). Confirmar su
   disponibilidad por plan y el aviso de privacidad correspondiente.

### B. Prueba social

- La reseña de AH (Quickchoice) en QuickBooks **no es la misma** que la
  aprobada para la Homepage (allí habla del soporte). Verificar el texto en
  el App Store y aprobarla.
- Mark Somwaru ya estaba aprobado (DEC-013).

### C. Marcas de terceros

- Los nombres aparecen sólo como texto; no hay logos. RECOMENDACIÓN: no
  usar logos ni badges ("Certified", "App Partner") sin las guías y el
  permiso de cada fabricante (Intuit, Sage, SAP, Oracle NetSuite, Zoho,
  Acumatica, Acctivate, AccountMate) y la revisión legal.
- Usar el nombre oficial: "Oracle NetSuite", "QuickBooks Online",
  "QuickBooks Desktop", "Sage 100".
- RECOMENDACIÓN: una nota de marcas registradas en el pie legal (el footer
  es de Codex).
- Los dos enlaces al App Store se abren en otra pestaña. QuickBooks Desktop
  respondió 200; QuickBooks Online no respondió a la comprobación
  automática (posible protección anti-bot). Verificarlo manualmente.

### D. SEO y migración

- Se conservan los slugs exactos de las nueve URLs públicas. Los titles
  nuevos describen mejor la página que "Integrations - X" de Yoast; las
  descriptions también cambian. Riesgo bajo, pero conviene medir
  impresiones tras el cutover (`listaso-technical-seo-migration`).
- **Redirects pendientes** (el export estático no los sirve; requieren
  Cloudflare):
  - `/integrations/quickbooks` (y las otras siete variantes de
    `docs/SITE_ROUTE_MAP.md`) → `/quickbooks/` y equivalentes;
  - `/listaso-printers-and-scanners-compatibility/` (histórica, 5 sesiones
    en GA) → `/printers-and-scanners/`.
- `/integrations/` es nueva: sigue `noindex` y entra al sitemap sólo con el
  cutover.
- Enlazado interno: los tres artículos del blog sobre QuickBooks deberían
  enlazar a `/quickbooks/` (WordPress).
- Pendientes generales: JSON-LD `BreadcrumbList`, `og:image` y hreflang.

### E. Analytics

Atributos neutros, sin scripts: `cta_demo_click` (`<ruta>-hero`, `final`),
`cta_secondary_click`, `integration_card_click` (tarjetas del hub) y
`external_appstore_click` (listados de QuickBooks). Definir qué cuenta como
conversión antes de activar GTM o GA4.

### F. Técnica y coordinación

- Las cifras de marca ya no se usan en Integrations (sólo Homepage y About
  us), así que estas páginas no dependen de `ProofStrip`, que sigue reservado
  por Codex.
- `next dev` en `:3000` respondía 404 en `/acumatica/` porque esa ruta quedó
  en caché antes de existir la carpeta. El build y el export estático la
  generan bien. Basta con reiniciar `pnpm dev`.

### G. Comercial

- La comparación de planes de `start-version` incluye "Accounting system
  integration" en los tres planes; no se publicó como claim en estas páginas
  hasta aprobar `/plans/`.
- Las integraciones no listadas llevan a `/custom-development/` ("Using
  another system?"). Confirmar si ese es el flujo comercial deseado.

### H. Fuera de alcance

Versión en español, logos de terceros, JSON-LD, `og:image` y los redirects
de Cloudflare.

## 5. Decisiones abiertas (para Erick)

| ID | Pregunta |
| --- | --- |
| I1 | ¿Se aprueban las tablas de sincronización tal como están, o Dev las revisa primero? |
| I2 | ¿"Certified for 4+ years" o "certified since 20XX"? |
| I3 | ¿Zoho CRM está soportado? |
| I4 | ¿Qué productos exactos de Sage y SAP se soportan? |
| I5 | ¿Sigue siendo correcto "Works with QuickBooks Desktop and QuickBooks Online" para clientes nuevos? |
| I6 | ¿Se aprueba la reseña de AH (Quickchoice) específica de QuickBooks? |
| I7 | ¿Se gestionan permisos para logos de los ERP o se mantienen sólo nombres? |
| I8 | ¿Vigencia de los modelos de impresoras y requisitos de dispositivos? |
| I9 | ¿Se añade una nota de marcas registradas al pie legal? |

## Hub Integrations — brief editorial (11 de noviembre de 2026)

Fuente: solicitud directa de Erick en el chat. Sólo `/integrations/`: hero usa “Listaso works with your accounting system, not instead of it. Keep your data connected, reduce manual entry, and avoid duplicate work.” La aclaración usa “Available data and sync directions vary by system. Explore each integration below for details.” Se sustituyen Also por MORE OPTIONS y el título del bloque de hardware por Printers and Scanners. No se cambian enlaces, descripción de hardware, diseño, imágenes, orden, tablas ni afirmaciones en otras secciones o páginas.

## Hub Integrations — constelación animada del hero (17 de noviembre de 2026)

Instrucción de Erick con referencia visual y archivos SVG proporcionados. El
hero sitúa Listaso en el centro y los ocho sistemas contables a su alrededor;
cada logo enlaza a su ruta existente. Los SVG se copian sin modificar desde
`Recursos Web __ MKT/LOGOS Integrations/` a `public/brand/integrations/`.
La animación GSAP usa un vaivén sutil y flujo en los conectores, pausa al salir
del viewport, al ocultarse la pestaña, al hover/foco o mediante un control
visible, y se mantiene estática con movimiento reducido. Los logos conservan
sus colores recibidos. El permiso/cumplimiento de marcas de terceros y su
revisión legal siguen siendo una comprobación previa a publicación según la
nota de la sección C; la entrega de archivos del usuario autoriza la adaptación
en este prototipo local.

## QuickBooks — brief editorial (11 de noviembre de 2026)

Fuente: solicitud directa de Erick. Sólo `/quickbooks/`: encabezado “QuickBooks in every part of your operation”; nueve nombres de funcionalidades capitalizados según brief; Product History, Mobile Printing y GPS Tracking con sus nuevas descripciones exactas. Impresión conserva compatible Bluetooth printers y GPS conserva during working hours. El párrafo de certificación usa certified integration, customer reviews y years of experience sin valoración numérica; Desktop y Online se identifican en la disponibilidad del hero y en los enlaces contiguos del bloque. Se conservan las insignias/reseñas y su valoración independiente, datos/direcciones de sincronización, disponibilidad, enlaces, medios y demás sistemas.

## Sage 100 — brief editorial (12 de noviembre de 2026)

Fuente: solicitud directa de Erick. Sólo `/sage/`: descripción del hero y títulos de las seis funcionalidades actualizados; descripciones sustituidas únicamente para Two-way Sync, Orders from the Field y GPS Tracking. Se conservan título, etiquetas y destinos de los CTA ya existentes, descripciones no indicadas, medios, estructura, datos y direcciones de sincronización y demás sistemas.

## Acumatica — actualización editorial (12 de noviembre de 2026)

- Descripción principal y seis títulos de funcionalidades actualizados por instrucción de Erick; nuevas descripciones para Products and Pricing, Inventory levels y Warehouse Transfers and Adjustments. Las otras tres descripciones y el orden se conservan.
- Los CTA existentes ya muestran Book a Demo y Pricing, conservando sus destinos.
- Revisión de referencias del logo en `src`: encabezado y pie usan los lockups vigentes registrados; los diagramas usan el símbolo activo. No se encontraron referencias activas a las variantes de marca principal catalogadas como legacy, por lo que no se sustituyeron archivos. La identificación del recurso se basa en el manifiesto `src/content/brand/assets.ts`.

## SAP — actualización editorial (12 de noviembre de 2026)

- Descripción principal y nueve títulos de funcionalidades actualizados; descripciones sustituidas únicamente en Two-way Sync, Purchase Orders and Transfers, Warehouses and Bins y Your Workflows. Orden y demás descripciones conservados; CTA ya tenían las etiquetas y destinos solicitados.
- Erick confirmó sustituir «stock» por «inventory» en el título principal; cambio aplicado.

## NetSuite y encabezados de tablas — actualización editorial (12 de noviembre de 2026)

- Descripción principal, Automatic Sync, Products and Pricing, Warehouse Transfers e Invoices and Billing actualizados según el brief; Sales orders e Inventory y las descripciones sin reemplazo se conservan. Los CTA ya tenían las etiquetas y destinos indicados.
- NetSuite usa pestañas y un diagrama de sincronización, no tarjetas y tabla convencionales. Sus encabezados What syncs y Direction pasan de 12 a 16 px y mantienen negrita 700. Los encabezados de las tablas existentes de Acumatica y Printers and Scanners pasan de 12 a 14 px y conservan negrita 700. Datos, direcciones, orden y contenidos de celdas conservados.

## Zoho y Acctivate — actualización editorial (12 de noviembre de 2026)

- Zoho: descripción principal, ocho títulos y cuatro descripciones solicitadas actualizados; el resto de descripciones, CTA, orden y sincronización se conservan.
- Acctivate: título principal y descripción actualizados; se preserva el énfasis en Listaso + Acctivate. Actualizados cinco títulos y tres descripciones de funcionalidades; Bundles y las descripciones sin reemplazo se conservan. Los CTA ya tenían los textos y destinos solicitados. La página usa una lista interactiva y un teléfono ilustrativo; se preservan su orden y composición.

## AccountMate — actualización editorial (12 de noviembre de 2026)

- Descripción principal, seis títulos y cuatro descripciones solicitadas actualizados; el título principal, otras descripciones, orden, medios y sincronización se conservan. Los CTA ya tenían los textos y destinos indicados. La página usa una línea de tiempo para funcionalidades, que mantiene su composición.

## Impresoras y escáneres — actualización editorial (12 de noviembre de 2026)

- Descripción principal y textos de Android Printing y Bluetooth Thermal Printers actualizados. Erick confirmó mantener la expresión “Android services”. AirPrint, modelos de compatibilidad, orden y demás contenido se conservan.

## Hub — iconos y continuidad de la red (17 de noviembre de 2026)

Erick reemplazó los ocho SVG por versiones actualizadas. Los recursos finales
usan sufijo `-icon.svg`; los nombres siguen visibles debajo y cada elemento
es un enlace con `integration_card_click`. El hero adopta el fondo navy, grilla
suave y red abierta de la referencia entregada, preservando el copy aprobado.
Las posiciones y las líneas comparten coordenadas para desktop y móvil.
Los iconos permanecen anclados; tres partículas recorren rutas cerradas en un
ciclo de 24 segundos con velocidad periódica y continuidad en la unión.
No hay lecturas de layout ni actualizaciones de React durante el loop: la
geometría se muestrea al configurar el breakpoint y sólo se escriben transforms.
GSAP revierte al desmontar y reconfigura con `matchMedia`; hover, foco, pausa
manual, viewport y visibilidad controlan la reproducción. Con movimiento
reducido se muestra la red estática con todas sus acciones disponibles.

## Hub — Listaso como único centro de comunicación (18 de noviembre de 2026)

Erick aclara el mensaje visual: cada ERP se conecta directamente con Listaso.
Se retiran el perímetro y todos los segmentos entre fabricantes. Los ocho
trayectos parten de Listaso y terminan en su ERP; el punto sale del centro y
vuelve por la misma línea con easing sinusoidal. La secuencia dura 32s y deja
como máximo dos puntos activos al solapar el final y el comienzo de trayectos.
No comunica intercambio entre ERPs ni modifica las tablas de sincronización:
los tipos de datos y direcciones disponibles siguen dependiendo del sistema.
Se mantienen pausas, estado estático con movimiento reducido, enlaces,
nombres, composición y analítica.

## Hub — ritmo y alineación tecnológica (18 de noviembre de 2026)

Erick solicita más actividad simultánea y nodos mejor alineados. Los ocho
logos comparten tamaño y ejes simétricos alrededor de Listaso. Cada viaje de
ida/vuelta dura 3.6s y las ocho rutas tienen fases distribuidas para mantener
varios puntos visibles entre los logos. El ciclo global de 3.6s conserva continuidad y las conexiones exclusivas
ERP/Listaso. Los bordes aqua, una línea de respaldo translúcida y marcas
estáticas en el centro refuerzan la apariencia técnica. Se conservan las
etiquetas, enlaces, pausas y movimiento reducido; no se anima layout ni blur.

## Hub — legibilidad del hero móvil (18 de noviembre de 2026)

Por solicitud de Erick, la red a menos de 640px utiliza proporción 4:5 para
separar las filas. Los iconos tienen un mínimo de 52px; cada etiqueta ocupa
92px y usa texto de 12px, con los nombres completos. La fila inferior reserva
espacio para etiquetas y pausa. Título/lead ajustan su escala móvil y el glow
de partículas se elimina en ese breakpoint. La geometría SVG comparte las
coordenadas compactas de los logos y conserva los viajes de 3.6s, enlaces y
pausas. Desktop mantiene la composición anterior.

## QuickBooks — logos conectados y credencial (18 de noviembre de 2026)

Erick solicita animar la comunicación Listaso/QuickBooks y destacar el badge
que entrega en el chat y en `Recursos Web __ MKT/LOGOS Integrations/`.
`QuickBooksConnection` aísla GSAP: dos canales curvos con puntos de ida/vuelta,
ciclo de 4.8s, geometría muestreada al montar, sin lecturas de layout por frame.
El componente revierte con useGSAP/matchMedia y pausa por usuario, hover, foco,
viewport y pestaña oculta. Movimiento reducido deja los logos y trazos estáticos.
Se usa el icono SVG recibido de QuickBooks y el símbolo oficial de Listaso.

La insignia original se copia sin modificar a
`public/brand/integrations/quickbooks-certified-proadvisor.webp` (68KB), con
texto exacto “Certified ProAdvisor” y “QuickBooks Online”. Es una credencial
separada de los listados de integración Desktop/Online, cuyos destinos y
analytics permanecen. No se añade fecha, duración ni alcance a la certificación.
El hero conserva título, lead, plan, CTA, cinco filas cortas de sincronización,
rating y la sección de certificación/reseña existente. En móvil la credencial
se sitúa antes del preview, sin ocultar sus filas.

## Sage 100 — hero conectado (18 de noviembre de 2026)

Por solicitud de Erick, el hero usa ambos logos y el puente animado compartido
con QuickBooks, parametrizado con Sage 100 y su SVG. Conserva pausa, fallback
estático, cleanup y escala móvil. Se sustituye la foto del hero por el diagrama;
se mantienen copy, CTA y preview de sincronización y las secciones inferiores.

## QuickBooks y Sage — identidades de movimiento (18 de noviembre de 2026)

Por solicitud de Erick, el puente compartido ofrece variantes explícitas.
QuickBooks usa arcos continuos con círculos, ida por arriba y vuelta por abajo,
en ciclo de 3.8s. Sage utiliza circuitos con esquinas redondeadas, paquetes
cuadrados, puertos y tiles rectangulares, con ciclo de 5.8s. El recorrido de
cada canal tiene dirección fija y modulación periódica de velocidad, con
reinicio cubierto por los logos. Sólo cambia la representación visual; no
implica distintas velocidades reales de integración ni capacidades nuevas.
Las variantes comparten pausas, cleanup, movimiento reducido y geometría
responsive. Certificación y contenido de QuickBooks permanecen intactos.

## Acumatica — doble hélice vertical (18 de noviembre de 2026)

Erick solicita identidad propia para este hero. Los logos se disponen en
vertical y dos canales sinuosos transportan paquetes romboidales que convergen
en un nodo central; ciclo de 6.2s con pausas y movimiento reducido. En móvil
el marco es cuadrado, con etiquetas fuera de los logos. El hero conserva copy
aprobado y CTA; la información completa de sincronización permanece en el
SpecSheet y la tabla, sin repetir el preview encima. La foto original sigue
utilizándose en las funcionalidades. No se cambian claims ni direcciones reales.

## Acumatica — composición horizontal continua (18 de noviembre de 2026)

Por instrucción posterior de Erick, la doble hélice y los logos se orientan
horizontalmente. Se retiran el botón de pausa y la pausa por hover/foco sólo
en esta variante. Se mantienen reduced motion, visibilidad y cleanup. Esta
petición explícita sustituye la pauta de pausa manual de la Skill para Acumatica;
no cambia los controles de QuickBooks ni de Sage.

## SAP — bus horizontal segmentado (18 de noviembre de 2026)

Por solicitud explícita de Erick, SAP reutiliza HeroDossier, DossierBox y el
puente de logos mediante una variante propia: dos canales segmentados y cuatro
cápsulas escalonadas en ciclo de 4.2s, con sentido fijo por canal y marcos
rectangulares. Usa el SVG entregado de SAP y el símbolo oficial de Listaso.
No pausa por hover ni muestra botón manual, siguiendo la preferencia solicitada
para esta secuencia de heroes. Conserva movimiento reducido, cleanup y pausa
fuera de viewport o al ocultarse la pestaña. La ilustración ocupa una banda navy
local para conservar contraste en ambos temas; el dossier mantiene todos sus
datos y direcciones. Sus filas permiten wrap para el ancho móvil. No se añaden
claims, dependencias ni cambios de copy.

### Alineación y ritmo local de SAP

El hero usa la variante compacta optativa de HeroDossier: columnas iguales y
alineadas al centro para título y animación. El dossier completo queda entre el hero y características, alineado a la
izquierda, con 32/48px de separación superior. Ocupa media columna en desktop
y todo el ancho en móvil, con filas que permiten wrap. Se reducen los espacios
del hero y SapFeatureGrid sin cambiar los defaults de otras páginas, contenido,
CTA, datos ni direcciones de sincronización.

### Sección visual de sincronización SAP

La fotografía editorial permanece en SapFeatureGrid. Después de características,
el dossier acompaña una ilustración SVG propia de almacén y reparto y siete
canales animados según system.sync. SAP a la izquierda y Listaso a la derecha:
`in` avanza hacia Listaso, `out` vuelve a SAP y `both` tiene ambos sentidos.
No repite el gráfico del hero. GSAP está aislado, con reduced motion estático,
cleanup y suspensión por visibilidad. Dos columnas en desktop y apilado móvil.

El gráfico sincroniza una fila de la tabla con su canal cada 2.8s. Los vehículos
SVG siguen el sentido de cada dato; inventario usa dos camiones opuestos. El
resaltado es decorativo, sin anuncios live ni cambios en las direcciones.

### Hero NetSuite — documentos en tránsito

NetSuite reutiliza el motor de conexiones con variante propia: tres canales
curvos horizontales y documentos SVG que convergen en un nodo central, ciclo
de 4.8s. Logos oficiales locales Listaso y Oracle NetSuite, nombres debajo;
se conservan los datos direccionales y CTA actuales. Sin pausa hover/manual,
con reduced motion estático y suspensión por visibilidad. Móvil conserva
ambos logos en horizontal y apila las listas; desktop usa hero a dos columnas.

### Hero Zoho — registros y bloques de flujo

Zoho sustituye los tiles fotográficos del hero por una composición horizontal
con logos oficiales locales y nombres visibles. Dos canales opuestos rodean
cuatro bloques centrales; registros SVG con check recorren la conexión, ciclo
4.4s. Reutiliza el motor GSAP con variante zoho, sin pausa hover/manual y con
reduced motion estático y suspensión por visibilidad. HeroMosaic incorpora un
slot media optativo, conservando su layout original para otros consumidores.
Copy, CTA, tabla con filtros y features se conservan.
