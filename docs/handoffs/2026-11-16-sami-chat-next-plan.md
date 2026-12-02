# Plan de integración del chat SAMI en Next.js

**Fecha:** 16 de noviembre de 2026
**Estado:** Integrado en el checkout; validación de proveedores pendiente
**Responsable de la planificación:** Codex
**Base:** `dev`; se observó trabajo local previo sin commit.
**Alcance:** conservar el chat SAMI y el handoff con SalesIQ en el shell público de Next, adaptando su presentación a la identidad de SAMI/Listaso.

## Objetivo y criterio rector

Mantener la experiencia que tiene `start-version`: SAMI aparece en todas las páginas públicas; abre automáticamente sólo en la primera visita de escritorio; permanece cerrado en móvil hasta que el visitante lo abre; y permite pedir un agente en vivo con continuidad de la conversación. La integración será de navegador y proveedores externos, compatible con el export estático de Next.

La adaptación visual no debe cambiar el flujo. Los colores y la identidad se ajustan dentro de los controles de marca que ofrezcan AnythingLLM y Zoho. No se acoplará CSS global a la estructura interna de esos proveedores sin validar primero que exista una alternativa soportada.

## Fuente de comportamiento

Referencia de sólo lectura: `start-version/source/build/chat_embed.html` y el HTML generado en `start-version/website/`.

| Comportamiento actual | Requisito para Next |
| --- | --- |
| AnythingLLM sirve a SAMI desde `ai.listaso.com`, con identidad/logotipo de SAMI. | Conservar el servicio, el workspace/embed vigente y su identidad oficial. Confirmar configuración antes de reutilizar IDs. |
| Saludo según el idioma del documento; textos sugeridos en la apertura. | Conservar la detección por idioma de ruta. La salida Next actual sólo tiene `lang="en"`; aplicar ES cuando esas rutas estén completas. |
| Primera visita de escritorio abre el chat; visitas siguientes y móviles no. | Conservar la regla `listaso_chat_welcomed`, limitada al origen y con degradación si el almacenamiento está bloqueado. |
| Marcadores `🎧` y `[[HANDOFF]]` en mensajes nuevos abren una confirmación de handoff. | Detectar sólo marcadores nuevos de la respuesta activa; no reactivar al leer historial existente. |
| Si el equipo está fuera de horario, se muestra el aviso bilingüe con correo/teléfono. | Conservar zona `America/New_York`, días y horario, textos y canales de contacto hasta que el owner los confirme. |
| En horario, el visitante decide si abre Zoho o sigue con SAMI. | Conservar consentimiento explícito y opción “Ahora no”. |
| El transcript reciente (máximo 1.500 caracteres) se pasa a SalesIQ como pregunta del visitante. | Mantenerlo sólo tras validación de Development/privacidad; no ampliar los datos enviados. |
| Si Zoho queda activo, SAMI se oculta; al cerrar/completar Zoho, SAMI vuelve. La sesión se recuerda hasta dos horas. | Conservar ida y vuelta y TTL de dos horas, incluida la recarga de página. |
| El popup propio frena propagación de clics para evitar que los widgets se activen detrás. | Evitar doble activación, solapamiento de capas y controles inaccesibles por teclado. |

## Arquitectura propuesta

1. Crear un componente cliente aislado, por ejemplo `SamiChatIntegration`, y montarlo una sola vez dentro de `SiteShell`, que ya envuelve las rutas públicas. No añadirlo al layout raíz si eso carga el chat en páginas internas no públicas.
2. El componente coordina una única carga de AnythingLLM, SalesIQ y la lógica de handoff. Debe ser idempotente durante hidratación, navegación cliente y cualquier remontaje; no debe instalar observadores o listeners duplicados.
3. Separar configuración pública (URLs, identificador de embed, nombres de atributos, horarios y textos aprobados) de la lógica. Los identificadores de widget son configuración pública del embed, no API keys; revisar el origen y vigencia de los valores antes de portarlos.
4. Exponer tipos locales acotados para las APIs globales de SalesIQ, manejar explícitamente los estados “cargando”, “listo” y “falló”, y dar un fallback de contacto si SalesIQ no carga. No introducir backend, Route Handler, Server Action, API key ni dependencia npm.
5. Implementar los diálogos de confirmación/fuera de horario con markup accesible y estilos SAMI. Mantener la semántica y las decisiones del visitante; no insertar HTML de strings ni incluir el transcript en logs de consola.
6. El bootstrap del widget debe cargarse después de que exista el documento. Antes de implementarlo se leerá la guía instalada de Next.js 16.4.6 sobre `next/script` y sus límites para `output: "export"`; la selección final entre `next/script` y carga cliente secuenciada dependerá de esa guía y de las dependencias de inicialización observadas.

## Dirección visual

El launcher se identifica con el logo SAMI oficial liviano (`sami-logo.webp`) y conserva ubicación inferior derecha. El chat de IA es un espacio SAMI; puede usar su contexto oscuro, aun cuando se abra desde otras páginas. El resto del sitio no se recolorea.

Si los paneles de administración permiten configurar el embed, partir de los tokens aprobados en `src/styles/tokens.css` y `references/brand-foundations.md`:

- Lienzo `#02090D`; tarjetas `#092332`; popover `#071B29`; superficie secundaria `#0C2B3D`.
- Texto principal claro; texto de apoyo SAMI `#9EBACA`; acento de marca `#66DCD4` sólo donde cumpla su función y contraste; foco `#70D4FF`.
- Controles interactivos con una combinación de fondo/texto que pase contraste AA. Aqua puro es decorativo y no se usará como texto o límite funcional de bajo contraste.
- Zoho conserva su widget y departamento/ruteo actuales; su apariencia se alinea por la configuración administrada de SalesIQ si Erick/Development confirman el cambio. No se aplicarán temas de código mediante API REST administrativa ni credenciales desde el sitio público.

Las guías oficiales actuales indican que AnythingLLM permite personalizar embeds y restringir los dominios permitidos, y que la personalización de paleta de la instancia Docker se administra en Customization/Branding. SalesIQ ofrece APIs JavaScript y configuración del widget. Eso demuestra capacidad general, pero no confirma qué controles están activos para los IDs/cuentas de Listaso; hay que verificarlo en las consolas reales antes de escoger valores o asegurar paridad visual:

- [AnythingLLM: Embedded Chat Widgets](https://docs.anythingllm.com/features/chat-widgets)
- [AnythingLLM: Customization & Branding](https://docs.anythingllm.com/features/customization)
- [Zoho SalesIQ: JavaScript APIs](https://www.zoho.com/salesiq/help/developer-section/js-api.html)
- [Zoho SalesIQ: Update Website Float Widget](https://www.zoho.com/salesiq/help/developer-section/rest-api-app-float-widget.html)

## Fases de implementación

### 0. Confirmar integraciones y accesos

- Revisar los valores vigentes del embed y de SalesIQ; distinguir IDs públicos de secretos.
- Confirmar que la lista de orígenes permitidos de AnythingLLM incluye el preview de QA, `listaso.net` y el dominio final que corresponda. AnythingLLM documenta que un embed sin lista configurada puede aceptar peticiones desde cualquier origen.
- Confirmar que SalesIQ permite el origen de prueba y el destino final.
- Comprobar en ambas consolas qué colores, logotipo, textos y visibilidad se pueden cambiar sin reemplazar el proveedor ni alterar el ruteo.
- Development valida el envío del transcript reciente a SalesIQ, retención/privacidad y datos visibles al operador.

**Salida:** configuración de proveedores vigente y aprobada, lista de orígenes y límites de privacidad documentados.

### 1. Preparar configuración y contratos

- Crear el módulo de configuración y el cliente ligero de proveedores, sin código de negocio en páginas de producto.
- Tipar los eventos y APIs usados: ready, open, close, complete, custom field Company, pregunta/transcript, float button y ventana.
- Hacer que errores de carga sean tolerables y evitar que la interfaz afecte el contenido principal.
- Definir estados de carga/fallo del handoff sin revelar detalles técnicos al visitante.

**Salida:** diseño revisado por Development antes de iniciar la carga real en navegador.

### 2. Integrar comportamiento en el shell

- Cargar SAMI y SalesIQ en todas las rutas públicas una sola vez.
- Reproducir primera visita, escritorio/móvil, saludos, marcadores, pausa, horario, apertura de Zoho, persistencia, cierre y retorno.
- Mantener las claves de almacenamiento para continuidad entre versiones cuando sea viable; documentar cambios si el proveedor altera la forma de persistir.
- No agregar tracking del transcript. Acordar aparte cualquier evento analítico nuevo y evitar doble carga de GTM/GA4/Clarity.

**Salida:** matriz funcional de referencia versus Next completa sin diferencias sin explicar.

### 3. Aplicar identidad SAMI y accesibilidad

- Primero configurar el launcher, colores, logo y opciones de interfaz en AnythingLLM y SalesIQ.
- Si una parte no está disponible en consola, probar un override acotado a selectores documentados/estables; el CSS irá en un módulo aislado, no en `globals.css`.
- Si el DOM del proveedor es cerrado o cambia con frecuencia, conservar el control de marca que sí ofrece y registrar la diferencia pendiente, en vez de parchear internals.
- Asegurar foco visible, operación por teclado, foco en el diálogo, Escape/cierre, etiquetas accesibles, lectura clara en ambos temas y `prefers-reduced-motion` en los diálogos propios.

**Salida:** vista aprobada en tema claro/oscuro y launcher/widget claramente identificados como SAMI.

### 4. Verificar preview y publicación de prueba

- Confirmar que el export contiene los scripts de cliente pero no credenciales ni código de servidor añadido.
- Validar CSP por directivas y hosts necesarios (`script-src`, `connect-src`, `frame-src`, `img-src`, y otros observados en DevTools); no abrir comodines por conveniencia.
- Probar la build en preview y en `listaso.net` con escritorio/móvil, primera visita y repetida, online/offline, respuesta con marcador, aceptación/rechazo de handoff, recarga durante Zoho, cierre y error de proveedor.
- Usar QA/operadores coordinados para la prueba en vivo; no generar leads, chats de clientes ni eventos de analítica productiva por accidente.
- No tocar DNS, Cloudflare, `main` ni `.com` como parte de esta integración sin aprobación explícita.

**Salida:** checklist funcional/técnico firmado por Erick y Development antes de considerarlo listo para el cutover futuro.

## Criterios de aceptación

- Una instancia de cada proveedor, sin duplicados tras navegar entre rutas públicas.
- Mismas condiciones de apertura inicial en desktop/móvil y mismas opciones para el visitante.
- El marcador nuevo activa el mismo flujo; el historial existente no abre handoff de nuevo.
- El agente recibe transcript sólo en la rama aprobada por Development; Zoho se oculta/abre y SAMI regresa al cierre según el flujo actual.
- Idioma y horario coinciden con la ruta y reglas aprobadas.
- Colores e identidad se aplican con controles soportados por proveedor o CSS acotado aprobado; contraste y teclado revisados.
- Nada del funcionamiento depende de Node o backend en producción; el chat carga desde el export servido por Nginx.
- CSP/orígenes de embed comprobados en QA y en el dominio de prueba.
- No hay doble instalación de scripts de analytics y no se registra el transcript en analytics/logs.

## Riesgos y validaciones pendientes

| Riesgo / desconocido | Impacto | Owner / paso siguiente |
| --- | --- | --- |
| Embed/cuenta de AnythingLLM y SalesIQ vigentes, allowlists y acceso a consolas | Un widget puede cargar sin responder o quedar bloqueado por origen. | Erick + Development: confirmar IDs/configuración en consola; no exponer credenciales. |
| Qué opciones de color de AnythingLLM aplican al widget web actualmente | El tema SAMI puede quedar sólo parcial si se cambia launcher pero no la conversación. | Admin de AnythingLLM: revisar customización del embed activo; decidir ajuste soportado. |
| Configuración activa de color/tema en Zoho SalesIQ | Puede haber disparidad visual o requerirse cambio administrado. | Admin SalesIQ: confirmar opciones y efectos antes de tocar el widget. |
| Lectura del DOM interno de AnythingLLM para los marcadores | Un cambio del proveedor puede impedir el handoff automático. | Development: acordar API/evento soportado o aceptar monitoreo de selector en versión fijada. |
| Transcript enviado al agente y tratamiento del dato | Puede transferir información personal de la conversación. | Development/privacidad: aprobación explícita del límite, destino y retención. |
| CSP del Nginx y dominios de terceros descubiertos al cargar | El bloqueador puede romper silenciosamente una parte del chat. | DevOps/Development: capturar solicitudes en QA y aprobar allowlist mínima. |
| Almacenamiento local y restricciones del navegador | El chat funciona, pero puede repetirse la apertura inicial o perderse el estado de Zoho. | QA: probar con storage permitido/bloqueado y documentar el fallback. |

## Reservas y entrega

### Resultado implementado

- `SamiChatIntegration` vive en `SiteShell`; usa un runtime cliente idempotente y añade un único script por proveedor a cada documento público.
- Se conserva el saludo por idioma/ruta, apertura inicial en escritorio, apertura manual en móvil, claves de almacenamiento, horario, marcadores nuevos, ventana de confirmación, envío limitado a 1.500 caracteres, persistencia Zoho por dos horas y retorno al bot al cerrar SalesIQ.
- El launcher utiliza el asset local liviano de SAMI, el acento azul aprobado y los estilos puntuales del proveedor en `globals.css`. El diálogo propio consume tokens del contexto `data-surface="sami"`, con soporte de teclado, foco, móvil, temas y forced colors.
- No se cambió `start-version/`, el registro de analytics, las cuentas de proveedores ni CSP/Nginx. No se añadieron paquetes ni endpoints de servidor.
- Referencia técnica consultada antes de escribir: documentación local de Next.js 16.4.6 para `next/script`, carga de scripts y exportación estática.

### Validación realizada

- Lint, typecheck y build estático webpack aprobados; export de 44 rutas.
- Vista del export local: una instancia de cada script en `/sami/` y `/plans/`; primera visita de escritorio genera `data-open-on-load="on"`; primera visita móvil no abre automáticamente; a 390 px el diálogo cabe sin overflow.
- Diálogos de handoff (EN) y fuera de horario (ES), foco inicial, ciclo de Tab, Escape y forced colors comprobados con scripts externos bloqueados en la mayor parte de la revisión.
- No se envió mensaje ni transcript. La prueba no valida la respuesta real de AnythingLLM, el estado de los operadores de Zoho, allowlists/CSP ni la apariencia configurada dentro de los paneles de ambos proveedores. Falta QA con Development en los dominios de preview y prueba.

Siguiente paso: confirmar con Erick/Development allowlists, estilos disponibles en las consolas, y tratamiento del transcript; después ejecutar un handoff controlado y ajustar la CSP mínima antes de publicación.

### Ajuste visual posterior (16 de noviembre de 2026)

- El embed recibe `data-user-bg-color="#0960FF"` y
  `data-assistant-bg-color="#E9F3F6"`, opciones documentadas por el proyecto
  oficial `anythingllm-embed`. Se mantiene el embed ID y la posición. No se
  fuerza el fondo interno completo de la ventana mediante CSS.
- Los estilos de marca del launcher se limitan por ID en `globals.css`: logo
  contenido sin estirar, superficie azul, aro blanco, sombra aprobada, hover
  breve y foco visible. Next CSS Modules no permite estos selectores globales
  puros; el diálogo propio sigue aislado en su módulo. Se conserva el
  ocultamiento al activar Zoho.
- El diálogo de handoff usa el radio y la elevación del sistema SAMI, con 24 px
  de separación exterior. Flujo, scripts y almacenamiento no cambian.
- Referencia de opciones visuales: [AnythingLLM Embed README](https://github.com/Mintplex-Labs/anythingllm-embed#script-customization-options).
  La apariencia efectiva debe confirmarse en preview: no se verificó la versión
  servida en `ai.listaso.com` y el panel completo permanece bajo el embed.
- Ajuste adicional a petición de Erick: el launcher usa el canvas oscuro SAMI
  (`#02090D`) para distinguir los azules del símbolo; los botones primario y
  secundario de los diálogos usan degradados basados en tokens, con elevación
  hover y sin movimiento cuando aplica `prefers-reduced-motion`.
