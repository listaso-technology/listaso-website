---
name: sami-brand-pieces
description: Crea y revisa piezas de marca de Sami (asistente de IA de Listaso) para la campaña de lanzamiento - posts 4:5 para LinkedIn/WhatsApp/Instagram, correos, banners, popup y carrusel del login del BackOffice, slides de demo y firmas. Úsala para elegir fondo aprobado, versión de logo, mensajes, CTA y medidas, y para validar una pieza antes de entregarla.
---

# Piezas de marca de Sami

Fuente: *SAMI · Lineamientos de marca, animación y uso comercial* v1.0
(18 nov 2026) y *Manual de uso de marca* Sami v1.0 (16 pp). Esta skill es
autosuficiente: trae logos oficiales, los 14 fondos aprobados, Montserrat y
una plantilla 4:5. Para animación, video y sonido usa la skill
`sami-motion`.

## Flujo

1. **Canal y formato.** Ubica la pieza en la tabla de canales de
   `references/messages-and-channels.md` (medida, estático/animado, CTA).
   Si el canal no está, pregunta antes de inventar medidas.
2. **Fondo.** Elige uno de los 14 fondos aprobados con
   `references/brand-rules.md` (§ Fondos). Oscuros (L3, L4, G1, G2, G5, D1,
   D3, D4) para lanzamiento, redes y video; claros (L1, L2, G4, D2) para
   documentos, web y presentaciones. G2 Aurora sólo para las piezas más
   llamativas. L5 y G3 sólo con logo a una tinta blanco.
3. **Logo.** Horizontal a color es la versión preferente; vertical en
   formatos cuadrados o verticales; isotipo sólo para avatar, app, favicon o
   controles pequeños. Texto marino en fondos claros, blanco en oscuros. Usa
   siempre los SVG de `assets/logo/` sin modificarlos.
4. **Mensaje.** Un mensaje principal por pieza. Orden: **marca → mensaje →
   apoyo → acción**. Frase fija junto al logo: *Ask your business
   anything.* Titulares y apoyos sólo de la lista aprobada.
5. **CTA.** Uno solo. Clicable: **Start your 14-day free trial**. No
   clicable: **Log in to start your 14-day free trial →**. Siempre el aviso
   *Free trial for current Listaso customers only.* y la URL
   **listaso.com/sami**.
6. **Construye.** Parte de `assets/templates/post-4x5.html` (1080 × 1350) o
   replica su estructura en Figma/Canva/Illustrator. Al generar HTML o un
   artefacto, incrusta el SVG del logo tal cual (sólo cambia el `id` del
   degradado si hay dos logos en la misma página) y carga Montserrat desde
   `assets/fonts/`.
7. **Revisa** con la lista de `references/design-standard.md` antes de
   entregar y reporta qué fondo, logo y mensajes usaste.

## Reglas que no se negocian

- Todo el texto de las piezas en **inglés**.
- Sami vive **sólo en el BackOffice**: nunca prometerlo en celular ni en las
  apps de venta o reparto. Público actual: dueños, gerentes, administración y
  contabilidad.
- Integraciones: **Claude, ChatGPT and Copilot**.
- Evitar *in seconds*; usar *the moment you need them*.
- No usar *Beat your competition.*
- Logo: no deformar, rotar, reacomodar, recolorear, cambiar tipografía,
  poner sombra, glow, cristal, 3D o neón, ni invadir su área de protección
  (0,25 H). Nada de partículas o diseños encima o detrás del logo; como mucho
  una profundidad azul sutil.
- Fotos siempre con capa Noche al 70 % o capa clara.
- Cifras de ejemplo: ilustrativas, nunca datos reales de clientes.
- Tamaños mínimos del logo: horizontal 24 px / 8 mm, vertical 48 px / 15 mm,
  isotipo 16 px / 5 mm.

## Decisiones vigentes y conflictos conocidos

- **Nombre.** El logo dice **Sami**. Desde el 18 nov 2026 el sitio web
  también escribe **Sami** en textos (decisión de Erick). Úsalo igual en las
  piezas salvo nueva indicación; nunca "SAMI" dentro del logo. Pronunciación
  "SAH-mee". Revisión legal del nombre pendiente; se sugiere "Sami by
  Listaso".
- **Precios.** Los lineamientos citan Professional a $129; el precio
  publicado vigente es **$159/mes**. Verifica siempre en listaso.com/sami
  antes de publicar un precio.
- **Noche #0A1F44** es color oficial (manual 16 pp); no es un error de los
  SVG monocromos.
- **Texto del CTA.** Blanco y sin cursiva sobre la píldora con el degradado
  de Sami, como en el video aprobado y en la web. El degradado cubre también
  el borde (nada de franjas de color sólido en los extremos). El blanco
  pierde contraste en el extremo turquesa: texto en Bold, tamaño generoso y,
  si hace falta, una sombra Noche muy suave.

## Archivos

- `references/brand-rules.md` — logo, color, Pantone, tipografía, fondos.
- `references/messages-and-channels.md` — mensajes, CTA, canales, precios.
- `references/design-standard.md` — estándar móvil, gráficas, checklist.
- `assets/logo/` — SVG oficiales (horizontal claro/oscuro, vertical
  claro/oscuro, isotipo, una tinta blanco).
- `assets/fondos/svg/` y `assets/fondos/png-4x5/` — los 14 fondos.
- `assets/fonts/` — Montserrat Regular, SemiBold, Bold (OFL).
- `assets/templates/post-4x5.html` — post final 1080 × 1350 sobre G2 Aurora.
- `assets/reference/fondos-con-logo.png` — los 14 fondos con el logo
  correcto aplicado.
