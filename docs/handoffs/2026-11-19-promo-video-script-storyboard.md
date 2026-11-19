# Guion final y storyboard — video del lanzamiento del nuevo sitio

- Fecha: 19 de noviembre de 2026. Preparado por Claude en `dev`.
- Estado: **borrador para revisión de Erick y Marketing**; nada producido.
- Base: [plan del video](2026-11-17-promo-video-plan.md) e
  [instalación de los MCP de Adobe](2026-11-17-adobe-mcp-install-guide.md).
- Skills: `motion-design` (+ `listaso/video-advertising.md`) y `sami-motion`
  para la escena de Sami.
- Regla de copy: todo texto en pantalla sale de `src/content/` (fuente citada).
  Lo que no tiene fuente aprobada se marca **REQUIERE VALIDACIÓN**.

## 1. Ficha

| Campo | Valor |
|---|---|
| Máster | 16:9, 1920×1080, 30 fps, 72 s |
| Idioma | Inglés, sólo texto en pantalla + música (sin voz) |
| Objetivo | Anunciar el nuevo sitio con el cutover a `listaso.com` |
| Mensaje único | "One Platform to Run Your Distribution Business." |
| CTA | Visitar el nuevo sitio (copy final: ver escena 7) |
| Personalidad | Corporate `cubic-bezier(0.2,0,0,1)`; Premium `cubic-bezier(0.4,0,0.2,1)` en logo, hero y cierre; Sami con sus propias curvas |
| Tipografía | Montserrat (OFL, incluida en `sami-motion/assets/fonts/`) |
| Texto mínimo | 48 px en 1080p para titulares; 32 px para apoyo |

## 2. Guion y storyboard del máster

### Escena 1 — Apertura (0:00–0:04)

- **Imagen:** fondo marino de marca; logo Listaso horizontal blanco
  (`public/brand/listaso/horizontal/`).
- **Texto:** ninguno.
- **Movimiento:** primario: el símbolo entra con escala 0,92→1 y opacidad,
  800 ms Premium; secundario: el wordmark barre de izquierda a derecha 450 ms,
  150 ms después. Ambiente: gradiente de marca 10–15 %, deriva lenta.
- **Salida:** el logo se reduce y sube a la esquina superior izquierda (marca
  de agua discreta hasta 1:04) — 450 ms.
- **Herramienta:** After Effects, comp `01_Open`.

### Escena 2 — Promesa (0:04–0:12)

- **Imagen:** grabación del hero de Home del build final, con el mockup de
  pedido/QuickBooks/Sami a la derecha.
- **Texto (`home/en.ts` hero):** "**One Platform** to Run Your Distribution
  Business."
- **Movimiento:** titular por líneas, stagger 80 ms, 450 ms Corporate;
  "One Platform" con el énfasis de color del sitio. La grabación hace un
  push-in lento (100→104 % en 8 s).
- **Transición:** desplazamiento lateral izquierda→derecha, 500 ms.
- **Herramienta:** AE `02_Promise` (titular) sobre captura en Premiere.

### Escena 3 — Flujo conectado (0:12–0:32)

- **Encabezado (`home/en.ts` workflow):** "**From sales to delivery,** keep
  every step connected." (0:12–0:15).
- **Cuatro beats de 4 s,** cada uno: título + captura del producto en un marco
  de dispositivo; un indicador de progreso de 4 pasos avanza de izquierda a
  derecha.

| Tiempo | Título | Captura |
|---|---|---|
| 0:15–0:19 | "Your rep takes the order" | Pre-sales |
| 0:19–0:23 | "Your warehouse prepares it" | Inventory |
| 0:23–0:27 | "Your driver delivers and collects" | Delivery / Direct Store Delivery |
| 0:27–0:31 | "Your office stays informed" | BackOffice |

- **Movimiento:** entrada de título 300 ms, salida 200 ms (65 %); captura con
  deslizamiento de 40 px + opacidad; el conector del progreso se dibuja
  (linear sólo en la barra de progreso).
- **Cierre de escena (0:31–0:32):** los cuatro íconos quedan en fila, unidos.
- **Herramienta:** AE `03_Workflow` (títulos, progreso, íconos); capturas en
  Premiere.

### Escena 4 — Productos e integraciones (0:32–0:48)

- **0:32–0:43 Productos de campo** (`products/index.ts`), mosaico de Products
  y un protagonista a la vez (≈2,5 s cada uno):
  - **Pre-sales** — "Take customer orders in the field"
  - **Direct Store Delivery** — "Sell and create invoices from the truck"
  - **Inventory** — "Manage stock in warehouses and trucks"
  - **Delivery** — "Plan routes, confirm delivery and collect payments"
- **Movimiento:** se reutiliza el mosaico escalonado del sitio (stagger 60 ms,
  total < 500 ms); el protagonista sube a 100 % y el resto queda al 40 %.
- **0:43–0:48 Integraciones** (`integrations/hub.ts`): "**Connected** to the
  accounting system you already use" + nombres QuickBooks · Sage 100 · SAP ·
  NetSuite · Acumatica.
  - Versión por defecto: **nombres como texto**. Logos sólo si Marketing
    confirma permiso de uso — **REQUIERE VALIDACIÓN**.
- **Herramienta:** AE `04_Products` y `04b_Integrations`; grabación del
  explorador de Products en Premiere.

### Escena 5 — Sami (0:48–0:56)

- **Cambio de ambiente:** fondo G1 Noche o G2 Aurora de
  `sami-motion/assets/fondos/`; transición 500 ms.
- **0:48–0:51:** logo animado oficial de Sami, blanco transparente
  (`sami-motion/assets/logo-animado/…blanco_transparente.webm`, 4,5 s,
  recortado tras el reposo). Sin rotar, deformar, recolorear ni añadir glow.
- **0:51–0:56:** titular (`home/en.ts` sami): "**Your business has
  questions.** Sami has the answers." + dos chips aprobados: "Ask questions in
  English or Spanish" · "Generate Excel and PDF reports".
- **Movimiento:** curvas de Sami `cubic-bezier(.2,.8,.2,1)`; chips con pop
  ligero `cubic-bezier(.34,1.56,.64,1)`, stagger 100 ms.
- **Audio:** audiologo corto (~2 s) al aparecer el logo, con la música bajada
  −12 dB — **REQUIERE VALIDACIÓN** (la Skill de Sami pide sin música por
  defecto; aquí convive con la pista general).
- **No mostrar** el chat de Sami como funcionando en producción hasta el QA de
  Development; el ejemplo del sitio va etiquetado como ejemplo.
- **Herramienta:** Premiere (WebM oficial) + AE `05_Sami` (titular y chips).

### Escena 6 — Prueba social (0:56–1:04)

- **Texto (`home/en.ts` stats):**
  - "**500+**" — "Distributors across the US, Puerto Rico and Canada"
  - "**3,000+**" — "Sales reps, drivers and office users"
- **Movimiento:** conteo 0→valor en 900 ms con easing Corporate (sin rebote);
  segunda cifra 300 ms después. Pausa de lectura ≥ 3 s con ambas visibles.
- **Herramienta:** AE `06_Numbers` (Slider + expresión de texto).

### Escena 7 — Cierre y CTA (1:04–1:12)

- **Imagen:** logo Listaso centrado (vuelve desde la esquina, 600 ms Premium).
- **Texto:** titular de marca "One Platform to Run Your Distribution
  Business." + CTA propuesto **"Explore the new listaso.com"** —
  **REQUIERE VALIDACIÓN** de Marketing (no existe copy aprobado para esta
  línea).
- **Movimiento:** CTA entra 450 ms; reposo final quieto ≥ 2 s; la música
  resuelve con el último cuadro.
- **Herramienta:** AE `07_Close`.

## 3. Cortes por formato (derivados del máster)

| Pieza | Duración | Escenas | Notas |
|---|---|---|---|
| 16:9 corte medio | 30 s | 1 (2 s) · 2 (5 s) · 3 compacta (8 s, 2 s por beat) · 5 (6 s) · 6 (4 s) · 7 (5 s) | Sin integraciones |
| 9:16 | 30 s | Igual que el corte medio, recompuesto en vertical | Texto en el 60 % central; libres derecha (120 px) e inferior (380 px) |
| 9:16 | 15 s | 2 (4 s) · 3 sólo títulos (5 s) · 6 (3 s) · 7 (3 s) | Sami opcional según Marketing |
| 1:1 / 4:5 | 15–20 s | Como 9:16 de 15 s + escena 5 corta | Feed |
| Bumper | 6 s | Logo + titular (3 s) · CTA (3 s) | 16:9 y 9:16 |
| Miniatura | PNG | Cuadro final de escena 2 | 1280×720 y 1080×1920 |

## 4. Lista de capturas (cuando la UI esté congelada)

Grabar del build candidato a `.com`, 1920×1080 (y 1080×1920 para vertical),
60 fps, sin cursor visible salvo donde se indique, con datos de demostración:

1. Hero de Home, carga completa y 6 s de reposo.
2. Sección de flujo de Home, scroll lento.
3. Capturas de producto: Pre-sales, Inventory, Delivery/DSD, BackOffice
   (de `public/images/products/` o páginas de producto).
4. Mosaico de `/products/` y explorador con cada producto seleccionado.
5. Hero de `/integrations/`.
6. Sección Sami de Home y hero de `/sami/` (sin chat en vivo).

## 5. Estructura en Adobe

Estado 19 nov 2026: la parte de Premiere ya está creada en
`~/Documents/Listaso.com Deploy/Listaso Deploy.prproj` (bins, 7 secuencias,
marcadores del máster). After Effects 2026: las 8 comps están creadas
(pendiente guardar como `Listaso_Launch_Motion.aep`).


- **After Effects** `Listaso_Launch_Motion.aep`: comps 1920×1080, 30 fps:
  `01_Open` (4 s), `02_Promise` (8 s), `03_Workflow` (20 s), `04_Products`
  (11 s), `04b_Integrations` (5 s), `05_Sami` (8 s), `06_Numbers` (8 s),
  `07_Close` (8 s). Render manual o con Media Encoder a ProRes 4444 con alfa.
- **Premiere** `Listaso_Launch_Edit.prproj`: bins `01_AE_Renders`,
  `02_Screens`, `03_Brand`, `04_Audio`; secuencias `MASTER_16x9_72s`,
  `CUT_16x9_30s`, `VERT_9x16_30s`, `VERT_9x16_15s`, `FEED_4x5_20s`,
  `BUMPER_6s`; marcadores por escena con el tiempo de esta tabla.

## 6. Pendientes antes de producir

1. Ajustes de Adobe por Erick (guía de instalación, pasos 2.2, 3.2, 3.3) y
   prueba de conexión.
2. Aprobación de Marketing del guion, del CTA de cierre y del audio de Sami.
3. Permiso de logos de ERP (si no, se quedan como texto).
4. Pista musical con licencia comercial para redes.
5. UI congelada para grabar capturas; fecha de cutover.

## 7. Recursos de Envato (selección 19 nov 2026)

Selección con `listaso-media-curation`: B-roll contextual, sin interfaz, sin
marcas visibles, ninguno usado ya en el sitio. Erick los descarga con la
licencia del proyecto y los coloca en
`~/Documents/Listaso.com Deploy/Assets/Stock/` y `Assets/Audio/`.

| Escena | Uso | Recurso | Autor | Máster |
|---|---|---|---|---|
| 3 · "Your rep takes the order" | Fondo del beat 1 | [Man in Suit Using Tablet in Grocery Store](https://app.envato.com/stock-video/7762ef07-f667-49fc-9d38-84c23819f453) | LENSLOGIC | 1080p, 23.98 fps, 7 s |
| 3 · "Your warehouse prepares it" | Fondo del beat 2 | [Warehouse Worker Scanning Boxes With Barcode Scanner](https://app.envato.com/stock-video/137caba9-c668-45fa-8b4a-10a2f702b92b) | Wavebreakmedia | 1080p, 23.98 fps, 14 s |
| 3 · "Your driver delivers and collects" | Fondo del beat 3 | [Delivery Man Unloading Boxes From Truck By Building](https://app.envato.com/stock-video/9e74ab44-d563-4024-bcd6-adbafab8a6fe) | kitreel | 4K, 23.98 fps, 12 s |
| 3 · "Your office stays informed" | Fondo del beat 4 | [Man Working on Laptop in Warehouse Office](https://app.envato.com/stock-video/d45be36b-3561-4c46-b7c6-1690f726d055) | Wavebreakmedia | 4K DCI, 23.98 fps, 12 s |
| 6 · Cifras | Fondo con capa marina 70–80 % | [Aerial: Truck Arriving at Distribution Center Loading Dock](https://app.envato.com/stock-video/0b82ed87-ee6b-431e-b5df-7d203a700f25) | Strikernia | 4K, 23.98 fps, 40 s |
| Todo el video | Música (120 BPM: compás = 2 s, cortes de escena en compás) | [Corporate Modern](https://app.envato.com/music/9fbb2db4-a64a-47de-8b96-b0e95a2ba1a0) | DmytroIgnatov | 2:15, sin vocales, Claim Clear, sin P.R.O. |

- Los clips son de 23.98 fps; en las secuencias de 30 fps se usan con
  interpretación de footage, sin cámara lenta forzada.
- Las capturas reales del sitio (escenas 2 y 4) no son stock: se graban del
  build final.
- Después de descargar, registrar ID de licencia por recurso en el WORKLOG.
