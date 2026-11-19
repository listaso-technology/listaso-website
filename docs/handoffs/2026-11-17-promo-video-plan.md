# Plan y alcance — video promocional del lanzamiento del nuevo sitio

**Estado:** planeación con decisiones confirmadas; sin producción, render ni publicación.
**Fecha:** 17 de noviembre de 2026.
**Solicitado por:** Erick.
**Preparado por:** Claude, rama `dev`.
**Skill aplicada:** `motion-design` (LottieFiles, MIT), con guía local
`.agents/skills/motion-design/listaso/video-advertising.md`.

## 1. Objetivo

Anunciar el nuevo website de Listaso cuando se publique, mostrar en poco tiempo
que Listaso es una sola plataforma para operar un negocio de distribución, y
llevar a la audiencia al sitio o a una demo.

Mensaje principal (copy aprobado de Home):
**"One Platform to Run Your Distribution Business."**

## 2. Contexto y restricciones

- `listaso.net` es hoy una demo temporal `noindex`; el cutover a `listaso.com`
  no está aprobado ni fechado. **CONFIRMADO.**
- El video se publica con el cutover a `listaso.com` (decisión de Erick, 17 de
  noviembre de 2026). No se anuncia `listaso.net`. La fecha depende del
  cutover, que sigue sin aprobación. **CONFIRMADO.**
- Hay trabajo de Products y Home sin commit en `dev`; las capturas deben
  hacerse sobre el build que se vaya a publicar, no sobre estados intermedios.
- Sólo se usa copy, cifras y medios aprobados. Cifras vigentes (DEC-016):
  500+ distribuidores y 3,000+ usuarios.
- El sitio en español todavía no existe; una versión ES del video depende
  de copy ES aprobado.

## 3. Alcance

### Incluido

- Brief creativo, guion, storyboard y shot list.
- Especificación de movimiento (personalidad, easing, duraciones, transiciones).
- Lista de capturas de pantalla y medios a usar.
- Plan de cortes por formato y checklist de revisión.

### Excluido de esta fase

- Grabación, edición, render o exportación de archivos.
- Instalar herramientas, dependencias, Remotion, runtime Lottie o Creator MCP.
- Contratar voz, música o stock; comprar licencias.
- Publicar, programar campañas, gastar presupuesto o subir a redes.
- Cambios al código del sitio.

## 4. Entregables propuestos

| Pieza | Formato | Duración | Canal |
|-------|---------|----------|-------|
| Máster | 16:9, 1920×1080 | 60–75 s | Web, YouTube, LinkedIn, presentaciones |
| Corte medio | 16:9 | 30 s | LinkedIn, email |
| Vertical | 9:16, 1080×1920 | 15 s y 30 s | TikTok, Reels, Stories, Shorts |
| Feed | 1:1 o 4:5 | 15–20 s | Feed de Instagram / Facebook / LinkedIn |
| Bumper | 16:9 y 9:16 | 6 s | Anuncio corto |
| Extras | PNG | — | Miniatura y poster frame |

Todas en inglés, sólo música y texto (sin voz en off), con textos en pantalla
legibles sin audio. Se derivan del máster. En 9:16, dejar libres las zonas que
cubre la interfaz de TikTok/Reels (laterales derecho e inferior).

## 5. Narrativa del máster (borrador)

Estructura Setup → Action → Resolution (ver
`director/narrative-structure.md`). Textos entre comillas vienen del sitio;
lo demás es indicación de imagen, no copy.

| # | Tiempo | Escena | Texto en pantalla | Movimiento |
|---|--------|--------|-------------------|------------|
| 1 | 0–5 s | Apertura: logo Listaso | — | Revelación de logo 800 ms, easing Premium |
| 2 | 5–12 s | Hero de Home | "One Platform to Run Your Distribution Business." | Entrada del titular por líneas, stagger corto |
| 3 | 12–32 s | Flujo conectado | "Your rep takes the order" → "Your warehouse prepares it" → "Your driver delivers and collects" → "Your office stays informed" | Un beat por paso; transición lateral (progreso) |
| 4 | 32–48 s | Productos | Nombres y descripciones de `productIndex` (p. ej., Pre-sales, Direct Store Delivery, Inventory, Delivery) | Mosaico de Products; un producto protagonista a la vez |
| 5 | 48–56 s | SAMI | "Get answers from your business data with AI" | Identidad SAMI propia; cambio de personalidad suave |
| 6 | 56–64 s | Prueba social | "500+" distribuidores, "3,000+" usuarios | Conteo o aparición firme, sin rebote |
| 7 | 64–72 s | Cierre y CTA | Invitación a visitar el nuevo sitio + `listaso.com` (copy final por aprobar) | Resolución con pausa final de 1–2 s |

Contenido confirmado: SAMI, productos de campo (Pre-sales, Direct Store
Delivery, Delivery, Inventory), integraciones ERP y cifras de clientes. Las
integraciones entran como sub-beat de la escena 4 (≈4 s); validar el uso de
logos de terceros antes de producir.

## 6. Especificación de movimiento

- **Personalidad:** Corporate como base; Premium en logo, hero y cierre.
- **Easing firma:** `cubic-bezier(0.2, 0, 0, 1)`; Premium
  `cubic-bezier(0.4, 0, 0.2, 1)`. Sin overshoot.
- **Paleta de duraciones (UI dentro del video):** 200 / 300 / 450 ms.
- **Transiciones entre escenas:** 300–600 ms; dirección izquierda→derecha.
- **Capas:** primaria (UI o titular), secundaria (sombras, tarjetas que
  acompañan), ambiente (gradientes de marca, 10–20 % de intensidad).
- **Reglas:** un protagonista por momento; nada recorre más de 1/3 de la
  pantalla sin keyframe intermedio; sin destellos (>3 por segundo).
- **Coherencia con el sitio:** reutilizar los movimientos ya aprobados (mosaico
  escalonado de Products, transición del explorador) en lugar de inventar otros.

## 7. Enfoque de producción (confirmado)

Erick eligió producir con **Adobe Premiere Pro / After Effects mediante el MCP
de Adobe, con Claude** preparando y operando el trabajo.

- Claude: guion, storyboard, especificación de movimiento, lista de capturas,
  estructura de secuencias y cortes; operación de Adobe vía MCP en lo que el
  conector permita.
- Adobe: edición, animación de textos y tarjetas, música y exportación.
- No hay MCP oficial de Adobe para la cuenta individual. Erick eligió dos
  servidores comunitarios (MIT), analizados el 17 de noviembre de 2026:

| | `hetpatel-11/Adobe_Premiere_Pro_MCP` | `Dakkshin/after-effects-mcp` |
|---|---|---|
| Madurez | 283 herramientas, tests, releases; último cambio 24 oct 2026 | ~20 comandos; último cambio 1 abr 2026 |
| Cubre | Importar medios, secuencias, cortes, transiciones, efectos, keyframes, captions, markers, audio, exportación | Composiciones, capas de texto/forma/sólido, keyframes, expresiones, efectos, máscaras, cámara |
| No cubre | Títulos pulidos sin MOGRT; `import_ae_comps` deshabilitado; cola de render depende de Media Encoder | Importar footage, render/exportación |
| Puente | Panel CEP + archivos en `/tmp/premiere-mcp-bridge` | Panel ScriptUI + archivos en `~/Documents/ae-mcp-bridge` |
| Requiere | CEP `PlayerDebugMode` (permite extensiones sin firmar) | “Allow Scripts to Write Files and Access Network” en AE |
| Red | Telemetría anónima activa por defecto y update check | Sin llamadas de red |

- Reparto: After Effects para títulos animados, logo, cifras y tarjetas;
  Premiere para ensamblar capturas, música, cortes por formato y exportar.
  Los renders de After Effects se hacen a mano (o vía Media Encoder) y se
  importan en Premiere.
- Condiciones: instalar fuera del repositorio y fijado a un commit revisado;
  desactivar telemetría y update check (`PREMIERE_MCP_TELEMETRY=0`,
  `PREMIERE_MCP_UPDATE_CHECK=0`); Erick aplica personalmente los ajustes de
  seguridad de Adobe; trabajar en proyectos y secuencias nuevas, nunca sobre
  archivos importantes.
- Instalación: [guía paso a paso](2026-11-17-adobe-mcp-install-guide.md),
  fijada a Premiere `b866e64` y AE `88d5fbf`.
- Opciones descartadas por ahora: Remotion (dependencia nueva) y Creator MCP
  de LottieFiles (servicio externo).

## 8. Decisiones confirmadas (17 de noviembre de 2026)

| Tema | Decisión |
|------|----------|
| Dominio y momento | Con el cutover a `listaso.com`; fecha por definir |
| Canales | TikTok, LinkedIn, Instagram/Facebook, YouTube y web |
| Pauta pagada | No confirmada; se está estimando recursos |
| CTA | Visitar el nuevo sitio |
| Audio e idioma | Música + texto en inglés, sin voz en off |
| Producción | Adobe Premiere/After Effects vía MCP de Adobe + Claude |
| Contenido destacado | SAMI, productos de campo, integraciones ERP, cifras |
| Aprobación final | Marketing |

### Pendiente

1. Fecha del cutover (bloquea la fecha de publicación).
2. Conexión y alcance real del MCP de Adobe.
3. Música: pista con licencia (p. ej., Adobe Stock si la licencia lo incluye).
4. Permiso para mostrar logos de ERP de terceros.
5. UTM por canal (con `listaso-analytics-continuity`).
6. Si habrá pauta pagada y en qué canales.

## 9. Estimación de recursos

Estimación inicial (**HIPÓTESIS**): se ajusta cuando se conozca el alcance
del MCP de Adobe y el ritmo de revisión de Marketing.

### Personas

| Rol | Responsable | Dedicación estimada |
|-----|-------------|---------------------|
| Dirección del proyecto y capturas del build | Erick | 4–6 h |
| Guion, storyboard, specs, operación Adobe | Claude | Sesiones de trabajo guiadas por Erick |
| Edición/ajuste manual en Adobe (lo que el MCP no cubra) | Erick o Marketing | 6–12 h |
| Revisión y aprobación | Marketing | 2 rondas, 1–2 h cada una |
| Validación de SAMI e integraciones mostradas | Development | 1 h |

### Herramientas y licencias

- Adobe Premiere Pro y After Effects: disponibles (confirmado).
- MCP de Adobe: por conectar y validar.
- Música con licencia comercial para redes: por definir.
- Fuente Montserrat en Adobe: verificar disponibilidad y licencia.

### Medios a preparar

| Escena | Insumo | Fuente |
|--------|--------|--------|
| 1, 7 | Logo Listaso (SVG claro/oscuro) | `public/brand/listaso/` |
| 2 | Hero de Home en 16:9 y 9:16 | Build final, grabación de pantalla |
| 3 | Sección de flujo conectado | Build final |
| 4 | Mosaico y explorador de Products; 4 productos de campo | Build final, `public/images/products/` |
| 4 | Logos de ERP | Página `/integrations/`, con permiso |
| 5 | Identidad y hero de SAMI | `public/brand/sami/`, página `/sami/` |
| 6 | Cifras 500+ y 3,000+ | `src/content/home/en.ts` (DEC-016) |

Las capturas se graban del build publicado o candidato a publicar, en 1080p o
superior, con datos de demostración (sin datos de clientes).

### Tiempo calendario (HIPÓTESIS)

| Fase | Duración |
|------|----------|
| Preproducción (guion, storyboard, conexión MCP) | 2–3 días |
| Captura de medios (tras congelar la UI) | 1 día |
| Producción del máster | 3–5 días |
| Revisión de Marketing (2 rondas) | 2–4 días |
| Cortes por formato y entrega | 1–2 días |
| **Total** | **≈ 2 a 3 semanas** antes del cutover |

## 10. Riesgos

- Que la UI cambie después de grabar: congelar el alcance visual antes de capturar.
- Que el cutover se retrase: el video queda listo pero sin publicar.
- Que el MCP de Adobe no cubra edición de timeline: más horas manuales.
- Claims o cifras no aprobadas; logos de terceros sin permiso.
- Datos reales de clientes en capturas.
- El chat SAMI aún requiere QA con Development; no mostrarlo como integración
  funcionando en producción hasta validarlo.

## 11. Fases y criterios de aceptación

1. **Planeación** (este documento): aprobada por Erick.
2. **Preproducción:** guion final, storyboard, lista de capturas y MCP de Adobe
   conectado y probado.
3. **Producción:** máster en baja resolución para revisión.
4. **Revisión:** checklist de `reference/quality-checklist.md`, marca,
   accesibilidad (textos legibles sin audio, contraste, sin destellos) y legal;
   aprobación de Marketing.
5. **Cortes y entrega:** todos los formatos de la sección 4.
6. **Publicación:** sólo con el cutover a `.com` y autorización explícita.

Siguiente acción (19 nov 2026): MCP registrados en Claude Code; faltan los
ajustes de Adobe de Erick. Guion final y storyboard en
[2026-11-19-promo-video-script-storyboard.md](2026-11-19-promo-video-script-storyboard.md),
pendientes de revisión de Marketing.
