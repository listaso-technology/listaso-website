# Auditoría de medios — 18 de noviembre de 2026

Punto de partida para la renovación con Envato (DEC-028), página por página.
Evidencia: export estático en `out/` (build del 17 de noviembre, 16:52),
catálogos de `src/content/media/` y componentes con `<video>`. Los previews de
Explore Listaso en `/products/` se cargan en cliente y no aparecen en el HTML;
revisar en código al llegar a esa página. Las variantes responsive de un mismo
espacio cuentan como un medio.

## Hallazgos

1. **Sólo hay un video de stock real.** `public/videos/home/warehouse-picking-4292299.mp4`
   (Pexels, H.264 960×540, 7 s, 3.8 MB) se usa en Home (workflow: almacén) y
   en Pre-sales (último paso de la visita). Mismo clip en dos páginas.
2. **Los 21 recursos de Magnific no son videos.** Son portadas JPEG de
   740×416 (`usage: static-poster`) tomadas de videos gratuitos. Se ven como
   fotogramas de baja resolución y no reproducen. Repartidos en Pre-sales,
   Direct Sales, Inventory, Delivery, Back Office, B2B, Forms y Custom
   Development.
3. **Monotonía de escena.** 12 de los 21 recursos de Magnific son interiores de
   almacén (equipos, retratos, escaleras, cajas), incluidos los cuatro de
   Custom Development y las piezas de Back Office.
4. **Archivos repetidos entre rutas:**
   - `products/pre-sales/hero-tablet-store.webp`: Pre-sales y Products.
   - `sections/office-charts.webp`: Back Office y NetSuite.
   - `sections/office-el-salvador.webp`: Contact us y Listaso Impact.
   - `sections/tablet-warehouse.webp`: AccountMate y Forms.
   - `sections/truck-mountain.webp`: Acctivate y Direct Sales.
   - `sections/warehouse-racks.webp`: Acumatica y Printers and Scanners.
5. **Licencias mixtas.** Pexels (Home, Pre-sales), Unsplash (secciones),
   Magnific (pendiente de confirmar términos) y Envato (sin recursos
   integrados todavía; `public/videos/home/envato/` vacío).
6. **Mal ajuste mensaje-imagen** ya documentado en
   `docs/handoffs/2026-11-11-premium-media-plan.md` (por ejemplo, cajas detrás
   de “Build the order”, cebollas en la evidencia de entrega).

## Inventario por ruta (medios editoriales)

| Ruta | Medios | Archivos |
| --- | ---: | --- |
| `/` | 13 | hero (warehouse-hero + 4 SVG), workflow: sales, inventory (+video), delivery, office; capacidades: ecommerce, forms, integrations, industries |
| `/products/` | 7 + previews | 6 tiles del mosaico, hero-tablet-store (repetido); previews del explorador en cliente |
| `/pre-sales/` | 6 + video | hero-tablet-store, clipboard-visit, office-team, packing-box, stock-worker, supervisor-tablet; video de Home |
| `/direct-sales/` | 2 | van-driver, truck-mountain (repetido) |
| `/inventory/` | 4 | barcode-scan, tablet-factory, warehouse-inspector, inventory-warehouse-floor |
| `/delivery/` | 3 | onion-unloading, van-boxes, delivery-hand-truck |
| `/back-office/` | 3 | warehouse-team-a, worker-tablet, office-charts (repetido) |
| `/b2b-ecommerce/` | 1 | designer-laptop |
| `/forms/` | 5 | clipboard-warehouse, warehouse-collaboration, warehouse-portrait, forms-produce-shelf, tablet-warehouse (repetido) |
| `/custom-development/` | 5 | supervisor-worker, warehouse-colleagues, warehouse-stairs, warehouse-team-b, code-laptop |
| `/sami/` | 1 | sami/hero-bg (+ animación de logo webm propia) |
| `/industries/` | 7 | dsd-produce-crates, beauty, flowers, housewares, packaging, tires, wine |
| `/about/` | 1 | warehouse-aerial |
| `/contact-us/` | 2 | office-el-salvador (repetido), office-miami |
| `/listaso-impact/` | 1 | office-el-salvador (repetido) |
| `/quickbooks/` | 1 | accounting-desk |
| `/acumatica/` | 1 | warehouse-racks (repetido) |
| `/sap/` | 1 | highway-aerial |
| `/netsuite/` | 1 | office-charts (repetido) |
| `/zoho/` | 1 | store-counter |
| `/acctivate/` | 1 | truck-mountain (repetido) |
| `/accountmate/` | 1 | tablet-warehouse (repetido) |
| `/printers-and-scanners/` | 1 | warehouse-racks (repetido) |
| `/sage/`, `/integrations/`, `/plans/`, `/rating/`, `/support/`, `/join-us/`, legales | 0 | sin fotografía; UI, diagramas o texto |

## Orden de trabajo propuesto

Home → Products → Pre-sales → Direct Sales → Inventory → Delivery → Back
Office → B2B e-Commerce → Forms → Custom Development → SAMI → Integrations y
sistemas → Industries → Company (About, Impact, Join us, Contact) → resto.
Cada página se aprueba antes de pasar a la siguiente. Los candidatos de la
pestaña `MK-Curaduría Envato 18-11` del inventario de Marketing se reutilizan
como punto de partida.
