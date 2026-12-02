# Video promocional y publicidad en Listaso

Guía local para aplicar los principios de esta Skill a piezas de video y
anuncios animados. Complementa `director/narrative-structure.md`,
`director/choreography.md`, `director/motion-personality.md` y
`reference/quality-checklist.md`.

## Orden de trabajo

1. **Brief:** objetivo, audiencia, canal, llamada a la acción, mensaje único,
   fecha de salida y responsable de aprobación.
2. **Fuentes:** inventariar copy, cifras, capturas, logos y medios aprobados.
   Lo que falte se marca `REQUIERE VALIDACIÓN`; nunca se rellena con supuestos.
3. **Guion:** escenas numeradas con duración, texto en pantalla, voz en off y
   propósito de cada escena.
4. **Storyboard / shot list:** encuadre, movimiento principal, secundario y
   ambiente por escena; transición de entrada y salida.
5. **Especificación de movimiento:** personalidad, easing firma, paleta de
   duraciones y patrón de entrada únicos para toda la pieza.
6. **Cortes por formato:** derivar versiones desde el máster, no rehacerlas.
7. **Revisión:** checklist de calidad, accesibilidad, marca y legal.
8. **Aprobación y publicación:** sólo con autorización explícita.

## Personalidad de movimiento recomendada

Listaso es software B2B para distribución: usar **Corporate** como base
(easing `cubic-bezier(0.2, 0, 0, 1)`, sin rebote) con momentos **Premium** en
revelaciones de producto y cierre de marca. Reservar acentos **Energetic** para
cortes cortos de redes sólo si Marketing lo aprueba. Mantener el 90 % de la
pieza en una sola personalidad.

## Escala de tiempo en video

Las tablas de la Skill están pensadas para UI (milisegundos). En video:

- Un plano de producto legible necesita 2–4 s; texto en pantalla, al menos el
  tiempo de leerlo dos veces en voz baja.
- Transiciones entre escenas: 300–600 ms; revelación de logo o título:
  600–1200 ms.
- Respetar Setup → Action → Resolution por escena y dejar una pausa breve
  antes del siguiente beat.
- Un solo elemento protagonista por momento; el resto atenuado.

## Formatos de referencia

| Uso | Relación | Duración orientativa |
|-----|----------|----------------------|
| Web / YouTube / presentación | 16:9 | 45–90 s |
| Feed de redes | 1:1 o 4:5 | 15–30 s |
| Stories / Reels / Shorts | 9:16 | 6–15 s y 15–30 s |
| Bumper / anuncio corto | 16:9 o 9:16 | 6 s |

Confirmar especificaciones vigentes de cada plataforma antes de exportar;
cambian con frecuencia. Mantener márgenes seguros para texto y logo en
formatos verticales.

## Accesibilidad y calidad

- Subtítulos o texto en pantalla: la mayoría de las reproducciones en redes
  empiezan sin sonido.
- Nada que destelle más de tres veces por segundo.
- Contraste AA para texto sobre video; no depender sólo del color.
- El mensaje y la llamada a la acción se entienden sin audio.
- Capturas de la UI reales y actuales, sin datos personales ni de clientes.

## Marca, contenido y legal

- Logos y colores oficiales; SAMI con su identidad propia.
- Cifras y claims sólo de fuentes aprobadas (por ejemplo, DEC-016 para
  clientes y usuarios).
- Música, voces, tipografías y stock con licencia documentada.
- URL de destino coherente con el dominio vigente y con UTM acordadas con
  `listaso-analytics-continuity`.

## Fuera de alcance de esta Skill

Instalar herramientas de render o conectores, contratar servicios, publicar,
programar campañas o gastar presupuesto. Cada uno requiere aprobación explícita.
