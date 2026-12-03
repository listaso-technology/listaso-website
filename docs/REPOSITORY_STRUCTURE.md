# Estructura del repositorio

**Revisado:** 12 de noviembre de 2026. Esta guía describe el checkout activo;
las decisiones y permisos siguen en [PROJECT_MASTER](PROJECT_MASTER.md).

## Dónde trabajar

| Carpeta | Responsabilidad | Criterio |
| --- | --- | --- |
| `src/app/` | Rutas, layouts, metadata y estilos de entrada | Rutas EN raíz; export estático |
| `src/app/(site)/` | Páginas comerciales y shell compartido | Mantener las URLs aprobadas |
| `src/app/foundation/` | Muestra interna de componentes | Noindex |
| `src/app/sami-trial-received/` | Página de confirmación conservada | No asumir envío Zoho validado |
| `src/components/brand/` | Logos y variantes de marca | Usar activos oficiales |
| `src/components/icons/` | Icon semántico y datos generados | Regenerar con `pnpm icons` |
| `src/components/layout/` | Header, footer, navegación y contenedores | Compartido entre páginas |
| `src/components/media/` | Presentación de medios | Conservar fallbacks y accesibilidad |
| `src/components/sections/` | Secciones agrupadas por página o familia | Mantener componentes junto a sus estilos aislados |
| `src/components/ui/` | Primitivas reutilizables | Sin copy comercial |
| `src/content/` | Copy aprobado y datos tipados | Subcarpetas brand, company, home, integrations, media, pricing, products y site |
| `src/lib/` | Utilidades y lectura de fuentes legales | Sin servidor en runtime |
| `src/lib/zoho/` | Validación de URL de la integración existente | Cambios requieren validación de Development |
| `src/styles/` | Tokens, base y movimiento compartido | Tailwind por defecto; claro/oscuro |
| `src/features/`, `src/types/` | Espacios reservados documentados | No añadir capas sin un caso real |
| `public/` | Recursos servidos directamente | No mover sin actualizar consumidores y manifiestos |
| `assets/icons/` | Fuentes y mapeo de iconos | Entrada del generador; no recursos públicos |
| `assets/media/` | Originales de fotos y videos (Envato, etc.) por proveedor/ruta/sección; `masters/` ignorado por Git | Fuente de las copias optimizadas en `public/images/`; ver `assets/media/README.md` |
| `docs/` | Reglas, contratos, evidencia y operaciones | [Inventario completo](README.md) |
| `.agents/skills/` | Fuente canónica de skills | Versiones/licencias en el catálogo |
| `.claude/skills` | Enlace a `.agents/skills/` | No duplicar las skills |
| `.github/workflows/` | Validaciones CI y empaquetado | No activa releases en el servidor |
| `scripts/` | Generadores y comprobaciones locales | Sin dependencias adicionales para docs |

## Archivos de configuración y entrada

| Archivo | Función |
| --- | --- |
| `AGENTS.md`, `CLAUDE.md` | Orden de lectura y reglas de colaboración |
| `README.md` | Inicio rápido y navegación del repositorio |
| `.node-version`, `.nvmrc` | Node 24.22.3 aprobado para desarrollo/CI; deben coincidir |
| `package.json` | Comandos y versiones exactas de dependencias directas |
| `pnpm-lock.yaml` | Resoluciones reproducibles; instalar con frozen-lockfile |
| `pnpm-workspace.yaml` | Configuración y overrides aprobados de pnpm |
| `next.config.ts` | Export estático, trailingSlash e imágenes sin optimizador |
| `tsconfig.json` | TypeScript y exclusiones de referencias externas |
| `eslint.config.mjs` | Reglas de código y exclusiones |
| `postcss.config.mjs` | Integración Tailwind/PostCSS |
| `.gitignore` | Exclusión de secretos, cachés y resultados generados |
| `scripts/build-icons.mjs` | Genera los datos de iconos desde assets/icons |
| `scripts/package-static-export.mjs` | Empaqueta out con metadatos y SHA-256 |
| `scripts/check-docs.mjs` | Comprueba destinos documentales locales y cobertura del índice |

## Documentos que participan en el build

`src/lib/legal-documents.tsx` lee estos archivos de `docs/legal-review/`:

- [Política de privacidad](legal-review/PRIVACY_POLICY.bilingual.md).
- [Términos del sitio](legal-review/WEBSITE_TERMS.bilingual.md).
- [Acuerdo de suscripción](legal-review/SUBSCRIPTION_AGREEMENT.bilingual.md).

Son borradores de revisión legal y se mantienen en su ruta actual. Los demás
archivos de esa carpeta aportan contexto, anexos y evidencia; no deben confundirse
con un permiso de publicación legal.

## Generados y referencias externas

| Ruta | Tratamiento |
| --- | --- |
| `node_modules/` | Dependencias instaladas; no versionar ni reorganizar manualmente |
| `.next/` | Compilación/caché; `.next/dev/` corresponde al servidor de desarrollo |
| `out/` | Export estático; regenerar con build, no editar manualmente |
| `next-env.d.ts`, `tsconfig.tsbuildinfo` | Archivos generados e ignorados |
| `.playwright-cli/`, `.DS_Store` | Registros/metadatos conservados en raíz por instrucción previa de Erick |
| Archivo legacy externo | `/Users/Erick/Downloads/_legacy_archive/`; referencia de sólo lectura, no dependencia del build |

La reorganización documental no cambia las rutas públicas, los medios, los
formularios ni las dependencias del sitio. No se eliminan fuentes para ahorrar
espacio; las carpetas generadas se mantienen fuera del historial mediante Git.

## Mantenimiento

1. Ubicar cada documento nuevo por tema y añadirlo al [índice](README.md).
2. Mantener reglas, decisiones, estado, mapa de rutas y arquitectura en sus rutas canónicas.
3. Al mover un archivo, actualizar enlaces Markdown y referencias desde código/skills.
4. Ejecutar `pnpm docs:check`; si se altera una entrada del build, ejecutar también las validaciones de aplicación.
