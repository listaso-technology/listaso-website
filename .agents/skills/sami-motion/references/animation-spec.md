# Especificación de animación

Curvas: ease-out `cubic-bezier(.2,.8,.2,1)`; pops con rebote ligero
`cubic-bezier(.34,1.56,.64,1)`. Cuadro final quieto 6–10 s.

## 1. Formación completa del logo (presentaciones y lanzamiento)

Secuencia de los lineamientos (§8) con los tiempos medidos en el video
aprobado (`assets/reference/linkedin-aurora-video-storyboard.png`, 30 fps):

| Tiempo | Paso | Detalle |
| --- | --- | --- |
| 0,0–0,5 s | Listaso aparece | Tile blanco con las barras (pop) |
| 1,0 s | Palabra "Listaso" | Entra a la derecha del tile |
| 1,5 s | "INTRODUCING" | Eyebrow turquesa arriba. Esta parte va **sin audio** |
| 2,5–3,0 s | La palabra se va | "Listaso" sale y el isotipo se centra |
| 3,5–4,0 s | Barras salen volando | Marino y turquesa salen; queda la barra rosa |
| 4,0–4,5 s | Barra rosa → hoja | Es la misma forma; crece y toma el degradado de Sami |
| 4,9–6,0 s | Los 9 puntos | Llegan desde direcciones distintas y forman la S, uno tras otro (~0,09 s entre cada uno), del más chico al más grande |
| 6,2–7,0 s | Logotipo | El isotipo se desplaza a la izquierda y "Sami" entra con barrido de izquierda a derecha |
| 7,0 s | Tagline | *Listaso AI Assistant* bajo el logo |
| 8,0–8,5 s | Reacomodo | El logo sube y se reduce; "INTRODUCING" cambia a "NEW FROM LISTASO" |
| 9,0 s | Frase fija | *Ask your business anything.* |
| 10,0 s | Apoyo | Sales · Customers · Inventory · Orders |
| 10,5 s | Integraciones | WORKS WITH · Claude · ChatGPT · Copilot |
| 11,0 s | CTA | Píldora con degradado: *Start your 14-day free trial* + listaso.com/sami |
| 11,5 s | Aviso | *Free trial for current Listaso customers only.* |
| 11,5–21,5 s | Cierre | Cuadro final quieto (~10 s) |

Audio: silencio durante Listaso; audiologo completo desde la hoja (~4,0 s):
destellos por cada punto, dos campanas Mi5 → Sol5 en la hoja, tres campanas
Do5–Sol5–Mi6 con el logotipo. La voz calla mientras suena.

`assets/templates/launch-4x5.html` implementa esta secuencia con la
geometría oficial (tiempos ±0,2 s del video).

## 2. Logo animado oficial / formación corta (banners, login, popup, hero web)

Archivos oficiales sin fondo (18 nov 2026) en `assets/logo-animado/`:
blanco (fondos oscuros) y marino (fondos claros), WebM con transparencia y
GIF; versiones `_CON_AUDIO` llevan el audiologo completo. 4,5 s, 1516 × 552.
Para Safari o edición usa los .mov ProRes 4444 y las secuencias PNG del kit
original (pídelos a Diseño; no van en la skill por peso).

Secuencia oficial (medida a 10 fps), una sola vez:

| Tiempo | Elemento | Animación |
| --- | --- | --- |
| 0,2–0,9 s | Los 9 puntos | Aparecen uno tras otro (~80 ms), del más chico al más grande, con el degradado de Sami (aspecto sin hoja), isotipo centrado |
| 0,95–1,15 s | Hoja | Aparece detrás (pop ligero) y los puntos pasan a blanco |
| 1,4–2,15 s | Desplazamiento + "Sami" | El isotipo se desliza a la izquierda mientras "Sami" entra con barrido de izquierda a derecha |
| 2,1–2,6 s | Tagline (si hay) | Aparece debajo |
| 2,2–4,5 s | Cierre | Quieto |

Plantilla en código: `assets/templates/logo-formation-short.html` (misma
animación del hero de listaso.com/sami).

## 3. "Pensando"

Los 9 puntos aparecen en secuencia y laten; indica que Sami procesa. Sobre
burbujas oscuras de chat, puntos **blancos** con las opacidades del isotipo
(mejor contraste) y borde de la burbuja en el degradado de Sami (45°, rosa →
azul → turquesa). La versión sin hoja con degradado queda para fondos donde
contraste bien. En la web entran cada 45 ms (los nueve
visibles en ~0,6 s) y laten en onda (opacidad 0,55, escala 0,82, 0,6 s
alternado). Mínimo y sin sonido en el BackOffice. Plantilla:
`assets/templates/thinking-dots.html`.

## 4. Chat

La pregunta se escribe letra por letra → enviar → los puntos piensan →
llega la tarjeta de respuesta (dashboard o reporte). Es lo que más impulsa a
probarlo. Tarjetas de interfaz en cristal (fondo translúcido, borde con
brillo, sombra suave); botones Excel/PDF en cristal con punto turquesa.

## 5. Datos

Las barras crecen de izquierda a derecha con 0,1–0,15 s de desfase. Resaltar
sólo el valor más alto con el degradado de Sami; el resto gris translúcido.
Cifras ilustrativas.

## 6. Partículas de fondo

Suben, se desplazan y destellan en bucle con ritmos distintos; colores de
marca; siempre a los lados del logo, nunca encima ni bajo el texto.

## Implementación

- **HTML/CSS (web, grabación)**: anima `opacity`, `translate`, `scale` y
  `clip-path`; `transform-box: fill-box` en hoja y puntos; fill-mode `both`;
  sin bucles en el logo. Respeta `prefers-reduced-motion`.
- **After Effects**: importa el SVG oficial como capas (hoja, 9 puntos,
  logotipo), usa Easy Ease equivalente a las curvas, máscara rectangular
  para el barrido, sin efectos de capa en el logo. 30 fps.
- **Lottie**: exporta desde AE con Bodymovin sólo formas y transformaciones;
  verifica que el último cuadro coincida con el SVG.
- **GIF de correo (600 px)**: formación corta + cuadro final; 15–20 fps;
  último cuadro estático legible (muchos clientes muestran sólo el primero:
  diseñar el primer cuadro con el logo completo si el cliente no anima).
