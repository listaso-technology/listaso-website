# Formatos de salida y revisión

| Canal | Formato | Duración / notas |
| --- | --- | --- |
| LinkedIn y WhatsApp | MP4 H.264, 1080 × 1350 (4:5), 30 fps, AAC | ~21 s; audiologo y efectos; cierre quieto 6–10 s |
| Página listaso.com/sami | Hero animado (formación corta en código) + video | Un solo CTA; sin sonido automático |
| Carrusel del login del BackOffice | Animación ligera 1060 × 1300 (se ve a 530 × 650) | Pregunta → respuesta; CTA "Log in to start your 14-day free trial →"; formatos aceptados por confirmar |
| Popup del BackOffice | Estático con logo animado al abrir | Formación corta, una vez por usuario |
| Correo de lanzamiento | GIF del logo 600 px de ancho | Formación corta + cuadro final; peso moderado |
| Firma de correo | Estático o GIF | Sin bucles largos |
| Demo de ventas | Diapositiva + video del chat | Chat pregunta → respuesta |
| Audio on hold | Voz + música suave, 40–45 s en bucle (EN/ES) | Empieza con el audiologo |

## Grabar las plantillas HTML

- Abre la plantilla a tamaño real (1080 × 1350) en Chrome y graba la
  ventana, o captura cuadros: `?t=<segundo>` congela un instante y
  `?static=1` da el cuadro final.
- Para MP4 a 30 fps desde cuadros: captura cada 1/30 s (←/→ avanza un
  cuadro) y une con ffmpeg: `ffmpeg -framerate 30 -i f_%04d.png -c:v
  libx264 -pix_fmt yuv420p -crf 18 sami.mp4`.
- Añade el audiologo en el editor sincronizado con la hoja (≈4,0 s en la
  formación completa).

## Revisión antes de entregar

- [ ] El logo termina idéntico al SVG oficial (sin rotación, deformación,
      recolor ni efectos).
- [ ] Variante de logo correcta para el fondo; fondo de la lista aprobada.
- [ ] Partículas o diseños nunca encima ni detrás del logo.
- [ ] Cuadro final quieto 6–10 s; un mensaje y un CTA.
- [ ] Inglés, listaso.com/sami y aviso *Free trial for current Listaso
      customers only.*
- [ ] Integraciones Claude, ChatGPT and Copilot; nada de celular o apps de
      campo; sin "in seconds".
- [ ] Audiologo sólo con Sami, voz en silencio mientras suena, sin música
      (salvo on hold).
- [ ] Se lee en el celular (≥ 28 px sobre 1080 de ancho).
