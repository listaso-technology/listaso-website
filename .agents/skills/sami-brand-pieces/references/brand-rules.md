# Reglas de marca de Sami

Fuentes: Manual de uso de marca Sami v1.0 (16 pp, nov 2026) y Lineamientos
v1.0 (18 nov 2026).

## Concepto

- **La hoja**: nace de las barras del isotipo de Listaso y de una burbuja de
  chat sin pico; un asistente cercano que no interrumpe.
- **Los 9 puntos**: forman una S oculta; crecen en tamaño y opacidad, como
  datos que se ordenan hasta volverse respuesta.
- **El degradado** rosa → azul → turquesa usa los colores de Listaso.
- **Movimiento**: los puntos permiten animar el logo (formarse, latir,
  "pensar"). Ver la skill `sami-motion`.

## Construcción (no redibujar: usar los SVG de `assets/logo/`)

| Elemento | Especificación |
| --- | --- |
| Isotipo | Hoja `leaf(13,13,94,94,42)` en caja de 120 unidades |
| Puntos | 9 puntos; radio `3 + 0.5·i`, opacidad `0.45 + 0.07·i` (i = 0…8) |
| Degradado | Lineal 45°, de (13,107) abajo-izq. a (107,13) arriba-der.: #FF1A73 → #2B7FFF → #00BFA9 |
| Logotipo | "Sami" en Montserrat Bold, en trazos, tracking −2 % |
| Horizontal | Fuente 0,8 H · separación 0,06 H (H = altura del isotipo) |
| Vertical | Fuente 0,5 H, centrado bajo el isotipo |
| Área de protección | 0,25 H en los cuatro lados |
| Tamaño mínimo | Horizontal 24 px / 8 mm · Vertical 48 px / 15 mm · Isotipo 16 px / 5 mm |

## Versiones

- **A color**: fondo claro → texto marino #0B2540; fondo oscuro → texto
  blanco. Archivos `Sami_logo_horizontal_fondo_claro.svg`,
  `..._fondo_oscuro.svg`, `Sami_logo_vertical_*`, `Sami_isotipo.svg`.
- **Sin hoja**: sólo los puntos con el degradado; uso secundario.
- **Una tinta** (marino, negro, blanco): sellos, grabados, fax, fondos
  complejos y Pantone. Los puntos se calan y toman el color del fondo.
  Incluido `Sami_logo_una_tinta_blanco.svg` para L5 y G3.

| Archivo | Uso |
| --- | --- |
| SVG | Diseño, web, impresión y edición (Illustrator, Figma, Canva) |
| PNG 4000 px | Presentaciones, redes y documentos (fondo transparente) |
| Una tinta | Grabados, bordados, sellos y fondos fotográficos complejos |

## Usos incorrectos

- Forma: no deformar, no rotar, no reacomodar, no escribir "SAMI" en
  mayúsculas dentro del logo.
- Color: no cambiar colores ni degradado; no usar en bajo contraste.
- Efectos: sin sombras, glow, cristal, 3D ni neón sobre el logo.
- Tipografía: no cambiarla.
- Espacio: no invadir el área de protección (ej. etiqueta NEW pegada).
- Fondo: sin glow ni reflejo blanco o de colores que manche el contorno del
  isotipo.
- Una hoja de cristal u otro recurso gráfico puede ser **ilustración**
  aparte, nunca en lugar del logo, y siempre con el logo oficial presente.

## Color

| Color | HEX | RGB | CMYK aprox. | Pantone C aprox. |
| --- | --- | --- | --- | --- |
| Rosa Listaso | #FF1A73 | 255 · 26 · 115 | 0 · 90 · 25 · 0 | 213 C |
| Azul Listaso | #2B7FFF | 43 · 127 · 255 | 80 · 45 · 0 · 0 | 2727 C |
| Turquesa Listaso | #00BFA9 | 0 · 191 · 169 | 80 · 0 · 45 · 0 | 3265 C |
| Marino | #0B2540 | 11 · 37 · 64 | 95 · 75 · 40 · 50 | 289 C |
| Noche | #0A1F44 | 10 · 31 · 68 | 100 · 85 · 35 · 40 | 2768 C |
| Claro | #F7F9FB | 247 · 249 · 251 | 2 · 1 · 0 · 0 | Blanco papel |

- Pantone y CMYK son aproximados: validar con la guía física y prueba de
  color. En papel bond, versión U. El degradado se imprime en CMYK; en
  Pantone el logo va a una tinta.
- Texto secundario sobre fondo oscuro: #A9BCCB, #B4C4D2 o #C9D6E2.
- No crear degradados con colores fuera de la paleta.

## Tipografía

Montserrat en todo: Bold para titulares y logotipo; SemiBold y Medium para
apoyo; Regular para textos. Alternativa web: Arial, sólo si Montserrat no
carga. Archivos en `assets/fonts/` (licencia OFL).

## Fondos aprobados (`assets/fondos/`)

| Código | Fondo | Logo |
| --- | --- | --- |
| L1 · L2 | Blanco · Claro | A color, texto marino |
| L3 · L4 | Marino · Noche | A color, texto blanco |
| L5 | Azul Listaso | Una tinta blanco |
| G1 | Noche con brillo | A color, texto blanco |
| G2 | Aurora (rosa, azul, turquesa difuminados sobre noche) | A color, texto blanco |
| G3 | Degradado Sami completo | Sólo una tinta blanco |
| G4 | Claro iridiscente | A color, texto marino |
| G5 | Marino a azul | A color, texto blanco |
| D1 | Constelación (puntos) | A color, texto blanco |
| D2 | Trama de puntos | A color, texto marino |
| D3 | S gigante | A color, texto blanco |
| D4 | Hoja de línea | A color, texto blanco |

Reglas:

- Misma familia, distinto fondo según la pieza: lo fijo es el logo, los
  colores, Montserrat y el audiologo.
- G2 Aurora se reserva para las piezas más llamativas (videos de LinkedIn,
  página listaso.com/sami).
- D1–D4: el diseño va a los lados o detrás, con el logo centrado en zona
  limpia; nunca bajo el texto ni sobre el logo, ni el logo en la zona más
  cargada.
- No usar fondo rosa o turquesa liso detrás del logo a color.
- Partículas: colores de marca, sólo a los lados del logo.
- Fotos: siempre con capa Noche al 70 % o capa clara.
- SVG en 1920 × 1080 (16:9); PNG listos en 4:5 (2160 × 2700). Para 16:9 4K
  o versiones con logo, pedir los PNG del kit original a Diseño.
