# Referencia de marca Listaso para el rediseño de Back Office

Esta guía reúne las referencias confirmadas de la marca Listaso para orientar el rediseño de Back Office (BO). Define el lenguaje visual de marca y el uso de sus activos; la organización y los patrones propios de una interfaz de back office deben resolverse según las necesidades del producto.

## Identidad de marca

La marca expresa flexibilidad, reconocimiento y crecimiento. Sus valores confirmados son profesionalismo, claridad, confianza e innovación. El tono aprobado para Listaso es profesional, cálido y cercano.

La marca de Listaso es la identidad principal de BO. La identidad de SAMI es complementaria y su paleta completa corresponde únicamente a espacios de SAMI o IA.

## Paleta y uso del color

| Color | HEX | Uso de marca |
| --- | --- | --- |
| Navy | `#00375B` | Confianza; títulos, bandas, texto e iconografía |
| Ink | `#151726` | Texto y superficies oscuras |
| Blue | `#0960FF` | Innovación; enlaces, acciones secundarias y foco sobre fondos claros |
| Aqua | `#00BDA9` | Crecimiento; acento y decoración |
| Magenta | `#FF3A6A` | Acento de marca y decoración |
| Green | `#03EA78` | Estados como relleno con texto oscuro |
| Yellow | `#FFC801` | Estados como relleno con texto oscuro |
| Neutral | `#DFDFDF` | Divisores y decoración |

Mantener el rojo fuera del papel dominante y no usarlo en degradados. No introducir colores fuera de la paleta de marca. La asignación 60-30-10 permanece propuesta, pendiente de auditoría de Marketing.

### Accesibilidad del color

La accesibilidad WCAG AA y la consistencia prevalecen cuando un color de marca no alcanza contraste suficiente. Usar los ajustes semánticos aprobados cuando el color comunique información, estado o interacción:

- Texto de acento sobre superficies claras: `#007267`.
- Iconos de acento sobre superficies claras: `#008476`.
- Links en fondos oscuros: usar un valor claro de enlace; el azul `#0960FF` no contrasta lo suficiente sobre navy.
- Estados de éxito y advertencia: acompañar los rellenos verde o amarillo con texto ink.
- No comunicar un estado sólo mediante color; añadir texto, icono u otra señal perceptible.

El aqua puro puede usarse como decoración, pero no como texto o señal funcional sobre blanco. No colocar texto blanco sobre magenta.

El estilo aprobado para el CTA principal es un degradado horizontal `#DBE9FE` → `#41F9FF`, texto navy `#00375B`, forma de píldora y borde blanco (DEC-026). Esta referencia define el tratamiento visual; el texto, la prioridad y el comportamiento del CTA dependen del flujo de BO.

## Tipografía

- Familia: Montserrat, con fallback `Avenir Next`, `Segoe UI`, Arial y sans-serif.
- En títulos H1 y H2 se puede destacar una o dos palabras en negrita cursiva y continuar el resto en regular. Usar el recurso como máximo una vez por título.
- Mantener texto de cuerpo legible; la referencia web establece 16 px como mínimo para cuerpo.

## Logos y activos de Back Office

Los logos oficiales de Back Office están confirmados en dos variantes:

- Fondo claro: [logo Back Office navy](../../public/brand/products/back-office/listaso-back-office-dark.svg). “Dark” identifica el arte navy, no el fondo.
- Fondo oscuro: [logo Back Office blanco](../../public/brand/products/back-office/listaso-back-office-white.svg).

Usar el archivo oficial adecuado al fondo. No recolorear, estirar, girar, reconstruir ni cambiar la tipografía del logo. Los logos son activos de marca, no iconos de interfaz.

Para el logo principal de Listaso, usar un lockup oficial apropiado al espacio y al fondo. No reescribir el wordmark ni separar el isotipo de su placa blanca.

## Superficies y lenguaje visual

- Las superficies claras usan blanco y neutrales suaves; navy e ink sirven para contraste, títulos y bandas de marca.
- Las bandas navy pueden combinarse con detalles aqua o magenta moderados.
- La guía permite el vidrio para contenedores de IA; su uso adicional debe ser moderado. Evitarlo en formularios, tablas, listas largas y superficies planas. No apilar paneles de vidrio.
- Neumorfismo, parallax y glassmorphism son recursos opcionales, no la estética predeterminada.
- Priorizar claridad y rendimiento sobre efectos visuales.

## Referencias para consultar

La skill `listaso-design-system` contiene la referencia desarrollada de marca en `references/brand-foundations.md`, junto con las reglas de superficies en `references/layout-and-surfaces.md`. Las decisiones de marca aprobadas están en `docs/DECISIONS.md` (DEC-007 a DEC-010 y DEC-012; CTA principal en DEC-026). El análisis de origen está en `docs/design/BRAND_ANALYSIS.md` y el inventario de archivos oficiales en `src/content/brand/assets.ts`.

## Pendientes de validación

- Auditoría de Marketing de la paleta y asignación 60-30-10.
- Valores finales de magenta: la guía y los activos existentes presentan una discrepancia documentada.
- Tamaño mínimo y espacio libre del logo.
- Aplicación al sistema de diseño específico de BO: validar componentes, densidad de información y patrones con el equipo del producto.
