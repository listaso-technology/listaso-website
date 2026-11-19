# Contrato de contenido — Company y Pricing (EN)

**Fecha:** 16 de octubre de 2026
**Agentes:** Claude y Codex, `feat/homepage`
**Estado:** Implementado, pendiente de revisión de Erick y de validación de
Development, Ventas y RR. HH. donde se indica.

Etiquetas (PROJECT_MASTER): CONFIRMADO, OBSERVACIÓN, HIPÓTESIS,
RECOMENDACIÓN, DESCONOCIDO, REQUIERE VALIDACIÓN DEV.

## 1. Alcance

| Ruta | Fuente (`start-version/source/build/`) | Contenido (`src/content/`) | Cierre |
| --- | --- | --- | --- |
| `/about/` | `pages_company.py`, `about_body()` | `company/about.ts` | `FinalCta` |
| `/industries/` | `pages.py`, `industries_body()` + bloque `ind` de `home_extras.html` | `company/industries.ts` | `FinalCta` |
| `/support/` | `pages_company.py`, `support_body()` | `company/support.ts` | `FinalCta` |
| `/listaso-impact/` | `pages_company.py`, `impact_body()` | `company/impact.ts` | Sin banda CTA (igual que la fuente) |
| `/join-us/` | `pages_company.py`, `careers_body()` | `company/careers.ts` | Sin banda CTA (igual que la fuente) |
| `/contact-us/` | `pages_company.py`, `contact_body()` | `company/contact.ts` | `FinalCta` |
| `/plans/` | `pages_more.py`, `plans_body`, `COMPARE`, `PLANS_FAQ` | `pricing/plans.ts` | `FinalCta` |
| `/rating/` | Página pública de WordPress capturada el 15 de octubre de 2026 | `company/rating.ts` | `FinalCta` |

El blog sigue en WordPress (DEC-011). `/rating/` ya tiene vista en la aplicación
nueva y forma parte de `NextPage`; su publicación sigue dependiendo de validar
la continuidad del endpoint de Site Reviews antes del cutover (DEC-019).

Titles y meta descriptions: los de la fuente indicada en la tabla, en cada
archivo de contenido (`metadata`).

## 2. Reutilización de datos aprobados (DEC-013)

CONFIRMADO. Estos datos se importan de `src/content/home/en.ts` y no se
duplican, para que la Homepage y las páginas internas digan siempre lo mismo:

- **Pricing:** planes, precios mensuales y anuales, total anual, etiquetas de
  facturación, notas, CTA de demo y el add-on de Sami (`board = pricing`).
- **Support:** tabla de tiempos de respuesta, horario, calificaciones (4.7
  Google · 42 reseñas, 5.0 QuickBooks App Store) y testimonios de clientes.
- **About:** cifras de marca vía `ProofStrip`, el mismo componente de la
  Homepage (Homepage y About us únicamente, DEC-016). `MetricOdometer` se
  retiró el 20 de octubre de 2026.

## 3. Preguntas abiertas

| # | Tema | Estado | Responsable |
| --- | --- | --- | --- |
| C1 | Tabla comparativa de `/plans/` (qué incluye cada plan, fila por fila) viene de `COMPARE` en `start-version` | REQUIERE VALIDACIÓN | Ventas / Producto |
| C2 | FAQ de precios: tarifa de onboarding, requisitos de dispositivos (iPhone 13+, iOS 16+, Android 8.1+ con 3 GB) y horario de soporte | REQUIERE VALIDACIÓN | Ventas / Development |
| C3 | "Send us a message" enlaza al formulario de Zoho `https://zfrmz.com/h6RkbByHQKx7RtjV0sUn` de la fuente. Confirmar que sigue activo y quién recibe los envíos. La integración API de Zoho sigue fuera de alcance (DEC-011) | REQUIERE VALIDACIÓN DEV | Development |
| C4 | Aliados de Impact (USAID, FUSALMO, UCA, Albergue Misericordia, UDB, Manos Amigas): confirmar relación vigente y permiso para nombrarlos. Se muestran sólo como texto, sin logos | DESCONOCIDO | Marketing |
| C5 | Cinco publicaciones de LinkedIn en Impact: confirmar que siguen públicas | DESCONOCIDO | Marketing |
| C6 | `info@listaso.com` aparece sólo en la fuente de Contact, no en `navigation.ts`. Confirmar que el buzón se atiende | DESCONOCIDO | Operaciones |
| C7 | Direcciones de Miami y El Salvador | REQUIERE VALIDACIÓN | Operaciones |
| C8 | Beneficios de Careers (8) y enlace de vacantes en LinkedIn | REQUIERE VALIDACIÓN | RR. HH. |
| C9 | Selector de facturación con el logo de SAMI: es una interpretación, porque el enlace de CodePen mencionado por Erick no llegó en el mensaje (ver DEC-017) | HIPÓTESIS | Erick |
| C10 | El formulario de `/rating/` envía al endpoint público actual `https://listaso.com/wp-json/site-reviews/v1/submissions`. Validar CORS, antispam, moderación y continuidad del endpoint desde el dominio final antes del cutover; no se creó una reseña de prueba pública | REQUIERE VALIDACIÓN DEV | Development |

## 4. Fotografía (DEC-009)

Todas las fotos son temporales (Unsplash, licencia libre), autohospedadas en
`public/images/sections/` con `srcset` 768/1280/1920 y registradas en
`src/content/media/sections.ts` con autor, enlace y brief para Diseño.

- Ninguna foto de archivo representa al equipo, a clientes, oficinas reales
  ni eventos de Impact.
- **About:** se descartó `storeCounter` (dos personas con delantal junto a
  "About us" podían leerse como el equipo). Se usa `warehouseAerial`, sin
  personas.
- **Contact e Impact:** las fotos de oficina son contexto de ciudad (skyline
  de Miami, San Salvador). Deben reemplazarse por fotos reales aprobadas.
- **Industries:** una foto por industria (6 nuevas, sin marcas legibles);
  alimentos y bebidas reutiliza `productMedia.dsdCrates`.
- El logo de SAMI (`/brand/sami/sami-logo.webp`) se usa como perilla
  decorativa (`alt=""`) del selector y en la franja del add-on.

## 5. Accesibilidad del contenido

- Precios: el valor visual que "rueda" es `aria-hidden`; el precio activo se
  lee en `sr-only` (el inactivo usa `display: none`).
- Tabla comparativa: `<table>` con `caption`, encabezados de columna, un
  encabezado `rowgroup` por app y texto `sr-only` "Included" / "Not
  included". "Optional" es texto visible.
- Enlaces externos de LinkedIn: aviso `sr-only` de pestaña nueva.
- Rating: grupo de radios requerido en orden 1–5, foco visible, campos con
  labels, estado de envío anunciado con `aria-live` y distribución expuesta
  como barras de progreso con nombre y valor.

## About — actualización editorial (12 de noviembre de 2026)

- Erick confirmó 2015 para la descripción principal. Indicadores de trayectoria y distribuidores, dos párrafos de historia, descripciones de Excellence y New challenges y texto del enlace Contact us actualizados según brief; otras cifras, fechas y contenido conservados.
- En About se retiraron las repeticiones decorativas de valores y las descripciones usan 18 px; Home y Listaso Impact conservan sus variantes anteriores.

## Industries — tarjetas y contenido (12 de noviembre de 2026)

- Actualizados descripción principal, textos de Food & beverage y Tires, auto parts & more y título Solutions for your daily operations. Cinco descripciones restantes, especialidad y tres soluciones con sus enlaces se conservan.
- Las siete industrias se presentan en el mismo orden en tarjetas con iconos redondeados y sus fotografías existentes; sin nuevos claims ni cambios en otras secciones.

## Support — actualización editorial y fotografía pendiente (12 de noviembre de 2026)

- Actualizados descripción principal, título y descripción del paso 02, y título de testimonios. Datos de contacto, horarios, otros pasos, calificaciones y testimonios conservados.
- Pendiente fotografía real oficial y aprobada del equipo de Customer Success. No se encontró una identificada como tal en el proyecto; incorporar y revisar encuadre y bloque de contacto cuando sea entregada.

## Listaso Impact — actualización editorial (13 de noviembre de 2026)

- Hero con el párrafo aprobado “Through community initiatives…” y hashtag #ListasoImpact. Environmental Action reemplaza el cuarto pilar; KineticWords deriva también sus repeticiones de la misma fuente. Posición /04 y los otros cuatro pilares se conservan.
- Iniciativas: título MAKING AN / IMPACT BEYOND / TECHNOLOGY en tres renglones mediante encabezado local bold; responsive con Tailwind y tokens existentes. Riomar Community Visit sólo cambia capitalización. Partners: THE ORGANIZATIONS BEHIND OUR INITIATIVES. Cinco actividades, descripciones, URLs LinkedIn, seis nombres de organizaciones, orden, fotografías y siguiente página Careers conservados.

## Join us — actualización editorial (13 de noviembre de 2026)

- Hero: BUILD YOUR CAREER WITH LISTASO y párrafo aprobado sobre ideas y habilidades. Cultura mantiene Forward-thinking and collaborative y reemplaza su descripción según brief. Crecimiento: ALWAYS KEEP LEARNING y nuevo párrafo de aprendizaje continuo. Ambos títulos nuevos conservan énfasis bold italic existente, sin asteriscos.
- Descripciones de beneficios y Open positions actualizadas literalmente. Ocho beneficios, título de beneficios, CTA LinkedIn, URL, analytics, contacto y shell conservados. Sin cambios de estilos ni componentes compartidos.

## Contact us — actualización editorial (13 de noviembre de 2026)

- Hero: Let's talk, in English or Spanish, con Let's talk, en el énfasis bold italic existente, y descripción aprobada Whether you're looking for a demo… Ambos CTA ya coinciden con Book a Demo y Send Us a Message, conservando destinos y comportamiento.
- Tercer canal: GENERAL INQUIRIES; General information, teléfonos, opciones, correos y enlaces intactos. Oficinas, direcciones y fotos sin cambios. Sin ajustes de estructura, estilos, metadata, analytics ni shell.

## Plans — actualización editorial (13 de noviembre de 2026)

- Hero: Simple per-user pricing with a two-user minimum. Pay monthly with no long-term commitment, or choose annual billing and get two months free. Setup: A one-time setup fee covers integration with your accounting system and team training. You'll receive an exact quote during your demo.
- Párrafo SAMI: Get answers from your Listaso data with flexible team plans. All plans include AI usage and a 14-day free trial. Se conservan por separado las tres tarifas SAMI existentes y se exponen como lista accesible; sin primer mes gratis. Meet SAMI y CTA Growth Book a Demo ya coinciden.
- FAQ Can I try it before I pay?: Book a free demo to see how Listaso fits your operation. SAMI plans also include a 14-day free trial. Otras seis respuestas intactas. Overrides locales a /plans/ para setup y promoción; Home, precios principales, selector, funcionalidades y comparación sin cambios.

## Rating — actualización editorial (13 de noviembre de 2026)

- Sólo hero: Share your experience y We'd love to hear about your experience! Your review helps other businesses get to know Listaso. Breadcrumb, etiquetas Rate Listaso e introducción/formulario conservados.
- Encabezado sobre reseñas: una sola puntuación derivada de ratingSummary.score y una estrella visible, con etiqueta stars para lector de pantalla. Se retiran el texto largo y la puntuación duplicada de ese bloque; snapshot superior, distribución, datos, nombres, fechas y testimonios intactos. Formulario y endpoint sin cambios.

## Plans — comparación en desplegables (18 de noviembre de 2026)

Cada categoría usa details/summary nativos, con título y cantidad de funciones.
Primera categoría abierta por defecto; apertura independiente y sin JS. Cada
una contiene tabla semántica, columnas fijas 40/20/20/20, precios y medidores
en su encabezado. Scroll horizontal local en móvil con primera columna fija.
No se modifican disponibilidades ni precios.

### Interacción de comparación (19 de noviembre de 2026)

Apertura/cierre progresivos de 360ms mediante details-content donde hay
soporte; reduced motion sin transición. La tabla es ahora Client Component
para guardar selección de columna por categoría. Cada encabezado de plan es
un botón con aria-pressed; resalta su columna para guiar la lectura.

### Apartado activo visible (19 de noviembre de 2026)

Los details comparten name para mantener un solo apartado abierto. Summary
permanece sticky bajo el header dentro de su apartado. Al cambiar de categoría
se espera el cierre previo y se revela su título si queda fuera del viewport,
con desplazamiento inmediato bajo reduced motion. Selección de plan conservada.

### Encabezados persistentes (19 de noviembre de 2026)

Cada tabla tiene scroll interno vertical limitado por svh. Las celdas del
encabezado permanecen sticky en el área de scroll y la primera columna fija
al desplazar horizontalmente. Encabezados compactos conservan selección,
precios y medidores, tanto en móvil como desktop.

### Conexión de comparación con Sami (19 de noviembre de 2026)

Tras los acordeones se presenta un CTA a /sami/ con título, descripción y
label de board.samiAddon. Evento cta_sami_click en plans-comparison.

### Comparación móvil compacta (19 de noviembre de 2026)

Bajo 640px cada función se presenta sobre sus tres resultados, con etiquetas
visuales de plan y encabezado fijo compacto. Precios y medidores permanecen
en desktop. CTA Sami después de los acordeones, apilado hasta 1024px.
