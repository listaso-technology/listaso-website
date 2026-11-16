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
| Cifras de marca (Since 2015, 400+, 2,000+, 2M+, $1.8B+) | `ProofStrip` de la Homepage, aprobado en DEC-013 | **Retiradas** el 13 de octubre de 2026 por decisión de Erick: sólo Homepage y About us |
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
