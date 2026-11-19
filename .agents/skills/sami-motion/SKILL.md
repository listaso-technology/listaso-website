---
name: sami-motion
description: Planifica, especifica y produce animaciones y videos de Sami (asistente de IA de Listaso) - formación completa y corta del logo, puntos "pensando", chat pregunta-respuesta, barras de datos, partículas, audiologo y voz. Úsala para videos de LinkedIn/WhatsApp, GIF de correo, carrusel y popup del BackOffice, hero web y demos, en HTML/CSS, After Effects, Premiere, Lottie o Figma.
---

# Animación y sonido de Sami

Fuente: *SAMI · Lineamientos de marca, animación y uso comercial* v1.0 (18
nov 2026, §8–§10), *Manual de uso de marca* Sami v1.0 y el video aprobado
`Sami_Lanzamiento_LinkedIn_Aurora_2` (1080 × 1350, 21,5 s). Para fondos,
mensajes y layout estático usa también `sami-brand-pieces`.

## Flujo

1. **Dónde vivirá.** Video donde la gente se detiene a mirar (LinkedIn,
   WhatsApp, web, demo); animación mínima y sin sonido donde trabaja
   (BackOffice); estático donde lee (correo, firma). Medidas en
   `references/export-specs.md`.
2. **Qué animación.** Elige en `references/animation-spec.md`: formación
   completa (presentaciones y lanzamiento), formación corta (banners, login,
   popup, hero web), "pensando", chat, datos o partículas.
3. **Parte de una plantilla** en `assets/templates/`:
   - `launch-4x5.html` — pieza de lanzamiento 4:5 completa (~21,5 s), con
     la secuencia del video aprobado. Espacio pausa, ←/→ avanza cuadro,
     `?t=9.5` salta a un segundo, `?static=1` muestra el cuadro final.
   - `logo-formation-short.html` — logo animado con la secuencia oficial
     (~2,2 s, una vez); `?bg=light` para fondo claro. Para exportar con
     transparencia usa los archivos oficiales de `assets/logo-animado/`.
   - `thinking-dots.html` — los 9 puntos "pensando".
   - `post-4x5.html` — cuadro final estático.
   Las plantillas usan la geometría oficial del logo; para cambiar textos
   edita el bloque COPY. Para After Effects o Premiere, replica la línea de
   tiempo y curvas de `references/animation-spec.md`.
4. **Sonido.** Sólo con el logo de Sami: audiologo completo (~4 s) cuando el
   logo se forma, corto (~2 s) cuando aparece completo. Sin música por
   defecto. Ver `references/sound-and-voice.md`.
5. **Exporta y revisa** con la lista de `references/export-specs.md`.
   Reporta duraciones, cortes y qué fondo y audio usaste.

## Reglas de movimiento

- Curvas ease-out suaves `cubic-bezier(.2,.8,.2,1)`; en los "pops", rebote
  ligero `cubic-bezier(.34,1.56,.64,1)`.
- El cuadro final queda quieto **6–10 s** para leer.
- El logo sólo se anima con opacidad, desplazamiento, escala uniforme y
  barrido de recorte. Nunca rotar, deformar (salvo la transición barra rosa
  → hoja de la formación completa), recolorear, ni poner glow, cristal,
  sombra, 3D o neón sobre él. Termina siempre idéntico al archivo oficial.
- Partículas en colores de marca, sólo a los lados del logo, nunca encima.
- Detrás del logo, como mucho una profundidad azul sutil.
- Respeta "reducir movimiento" en la web: el logo aparece completo y quieto.
- Un mensaje y un CTA por pieza; textos en inglés; ningún texto menor a 28
  px sobre 1080 px de ancho.

## Archivos

- `references/animation-spec.md` — secuencias, tiempos y storyboard.
- `references/sound-and-voice.md` — audiologo, efectos, voz y guion.
- `references/export-specs.md` — formatos por canal y checklist.
- `assets/templates/` — plantillas HTML/CSS listas para grabar.
- `assets/logo/` — SVG oficiales de Sami y lockup blanco de Listaso
  (para la intro).
- `assets/fondos/png-4x5/` — G2 Aurora, G1 Noche con brillo, L4 Noche.
- `assets/fonts/` — Montserrat (OFL).
- `assets/audio/` — audiologo oficial completo y corto (MP3).
- `assets/logo-animado/` — logo animado oficial sin fondo, blanco y
  marino (WebM con transparencia y GIF; con y sin audio).
- `assets/reference/linkedin-aurora-video-storyboard.png` — cuadros del
  video aprobado cada 0,5 s; `launch-template-frames.png` — la plantilla.
