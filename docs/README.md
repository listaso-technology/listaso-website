# Documentación de Listaso Website

**Organizada:** 12 de noviembre de 2026. Este índice incluye todos los documentos
Markdown de `docs/`, agrupados por propósito. La estructura del código y los
archivos de configuración están en [la guía del repositorio](REPOSITORY_STRUCTURE.md).

## Orden de lectura

1. [Reglas maestras](PROJECT_MASTER.md).
2. [Decisiones aprobadas](DECISIONS.md).
3. [Arquitectura actual](CURRENT_ARCHITECTURE.md).
4. [Estado, responsable y siguiente paso](WORKLOG.md).
5. [Mapa de rutas](SITE_ROUTE_MAP.md), contrato o handoff aplicable y README de raíz.

## Dónde guardar cada documento

| Ubicación | Propósito |
| --- | --- |
| Raíz de docs | Reglas canónicas, arquitectura, estado, mapa de rutas y navegación |
| content/ | Contratos de copy y contenido por familia de páginas |
| design/ | Marca, variantes visuales y coordinación Figma |
| deployment/ | CI, previews y publicación aprobada |
| guides/ | Procedimientos de colaboración |
| seo/ | Matriz de rutas, fuentes y planificación de idiomas |
| quality/ | Auditorías y validaciones de calidad/seguridad |
| skills/ | Catálogo, procedencia y validación de skills |
| handoffs/ | Relevos durables por fecha; conservar como evidencia histórica |
| legal-review/ | Borradores, anexos y evidencia legal; tres fuentes participan en build |

Las fechas y estados originales de contratos, auditorías y handoffs se conservan.
Un informe histórico no sustituye las decisiones aprobadas ni el estado más
reciente de WORKLOG. Los resúmenes temporales de conversación de la skill handoff
se guardan fuera del repositorio; sólo se enlazan documentos durables existentes.

## Inventario completo

### Reglas y navegación

- [CURRENT_ARCHITECTURE.md](CURRENT_ARCHITECTURE.md) — Arquitectura actual.
- [DECISIONS.md](DECISIONS.md) — Decisiones técnicas.
- [PROJECT_MASTER.md](PROJECT_MASTER.md) — Reglas maestras de Listaso Website.
- [REPOSITORY_STRUCTURE.md](REPOSITORY_STRUCTURE.md) — Estructura del repositorio.
- [SITE_ROUTE_MAP.md](SITE_ROUTE_MAP.md) — Mapa de rutas y preservación SEO/Analytics.
- [SKILLS_ARCHITECTURE.md](SKILLS_ARCHITECTURE.md) — Arquitectura compartida de Skills.
- [WORKLOG.md](WORKLOG.md) — Estado de trabajo.

### Contenido

- [COMPANY_PRICING_CONTENT_CONTRACT.md](content/COMPANY_PRICING_CONTENT_CONTRACT.md) — Contrato de contenido — Company y Pricing (EN).
- [HOME_CONTENT_CONTRACT.md](content/HOME_CONTENT_CONTRACT.md) — Contrato de contenido — Homepage en inglés (`/`).
- [INTEGRATIONS_CONTENT_CONTRACT.md](content/INTEGRATIONS_CONTENT_CONTRACT.md) — Contrato de contenido y viabilidad — Integrations (EN).
- [PRODUCTS_HUB_CONTENT_CONTRACT.md](content/PRODUCTS_HUB_CONTENT_CONTRACT.md) — Products hub — contrato editorial y de medios (EN).
- [PRODUCT_CONTENT_CONTRACT.md](content/PRODUCT_CONTENT_CONTRACT.md) — Contrato de contenido — Páginas de producto en inglés.

### Diseño

- [REFERENCIA_DE_MARCA_LISTASO_BACK_OFFICE.md](design/REFERENCIA_DE_MARCA_LISTASO_BACK_OFFICE.md) — Referencia de marca de Back Office.
- [BRAND_ANALYSIS.md](design/BRAND_ANALYSIS.md) — Análisis de marca y fuentes visuales.
- [FIGMA_SYNC.md](design/FIGMA_SYNC.md) — Sincronización Website NEXT.js ↔ Figma.
- [SECTION_VARIANTS.md](design/SECTION_VARIANTS.md) — Variaciones de sección — Products, Integrations, Company y Pricing.

### Publicación y CI

- [DEPLOY_CLOUDFLARE_PREVIEW.md](deployment/DEPLOY_CLOUDFLARE_PREVIEW.md) — Prueba propuesta en pages.dev desde artefactos CI, sin DNS ni cambios al VPS.
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) — Guía maestra: estado confirmado del VPS, publicación por artefactos, rollback y playbook de migración a listaso.com.
- [CI_CLOUDFLARE.md](deployment/CI_CLOUDFLARE.md) — CI con GitHub Actions y deployment temporal con Cloudflare Pages.
- [DEPLOY_LISTASO_NET.md](deployment/DEPLOY_LISTASO_NET.md) — Publicación de prueba en Listaso.net.

### Guías

- [CLAUDE_CHAT_GUIDE.md](guides/CLAUDE_CHAT_GUIDE.md) — Guía de continuidad por chats para Claude.

### Rutas, SEO e idiomas

- [I18N_SWITCH_PLAN.md](seo/I18N_SWITCH_PLAN.md) — Selector de idioma ES/EN — auditoría y propuesta (bloqueado).
- [ROUTE_CONTENT_INPUTS.md](seo/ROUTE_CONTENT_INPUTS.md) — Entradas para la matriz de rutas y contenido.
- [ROUTE_CONTENT_MATRIX.md](seo/ROUTE_CONTENT_MATRIX.md) — Matriz de rutas y contenido.

### Calidad y seguridad

- [QA_SITE_AUDIT_2026-10-14.md](quality/QA_SITE_AUDIT_2026-10-14.md) — Auditoría integral y proceso QA por página.
- [MEDIA_AUDIT_2026-11-18.md](quality/MEDIA_AUDIT_2026-11-18.md) — Auditoría de medios por ruta para la renovación con Envato.
- [SECURITY_UPDATE_2026-11-12.md](quality/SECURITY_UPDATE_2026-11-12.md) — Actualización de seguridad Next.js — 12 de noviembre de 2026.

### Skills

- [SKILLS_CATALOG.md](skills/SKILLS_CATALOG.md) — Catálogo de Skills.
- [SKILLS_VALIDATION.md](skills/SKILLS_VALIDATION.md) — Validación de Skills.

### Handoffs

- [2026-11-17-promo-video-plan.md](handoffs/2026-11-17-promo-video-plan.md) — Plan y alcance del video promocional del lanzamiento.
- [2026-11-17-adobe-mcp-install-guide.md](handoffs/2026-11-17-adobe-mcp-install-guide.md) — Guía de instalación de los MCP comunitarios de Premiere Pro y After Effects.
- [2026-11-19-promo-video-script-storyboard.md](handoffs/2026-11-19-promo-video-script-storyboard.md) — Guion final y storyboard del video del lanzamiento.
- [2026-11-16-sami-chat-next-plan.md](handoffs/2026-11-16-sami-chat-next-plan.md) — Plan de integración del chat SAMI en Next.js.
- [2026-10-08-brand-analysis-skills.md](handoffs/2026-10-08-brand-analysis-skills.md) — Handoff: análisis de marca y contexto de Skills.
- [2026-10-08-chat1-checkpoint-audit.md](handoffs/2026-10-08-chat1-checkpoint-audit.md) — Handoff: auditoría del checkpoint (Chat 1).
- [2026-10-08-ci-cloudflare.md](handoffs/2026-10-08-ci-cloudflare.md) — Handoff de CI y Cloudflare Pages.
- [2026-10-08-foundation-skills-to-claude.md](handoffs/2026-10-08-foundation-skills-to-claude.md) — Handoff: foundation y Skills hacia Claude.
- [2026-10-08-review-closure-and-route-inputs.md](handoffs/2026-10-08-review-closure-and-route-inputs.md) — Handoff de cierre de revisión y entradas de rutas.
- [2026-10-08-route-content-matrix.md](handoffs/2026-10-08-route-content-matrix.md) — Handoff de matriz de rutas y contenido.
- [2026-10-09-homepage.md](handoffs/2026-10-09-homepage.md) — Handoff: Homepage en inglés (Etapa 6).
- [2026-10-09-visual-foundation.md](handoffs/2026-10-09-visual-foundation.md) — Handoff: foundation visual (Chat 5).
- [2026-10-13-integrations.md](handoffs/2026-10-13-integrations.md) — Handoff: Sección Integrations en inglés.
- [2026-10-13-product-pages.md](handoffs/2026-10-13-product-pages.md) — Handoff: Páginas de producto en inglés.
- [2026-10-13-section-variants.md](handoffs/2026-10-13-section-variants.md) — Handoff: Variaciones de sección (Products e Integrations).
- [2026-10-14-company-pricing.md](handoffs/2026-10-14-company-pricing.md) — Handoff: Company y Pricing (EN).
- [2026-10-15-motion-skill.md](handoffs/2026-10-15-motion-skill.md) — Handoff — Skill `design-motion-principles` (vendored).
- [2026-10-27-legal-privacy-stakeholder-brief.md](handoffs/2026-10-27-legal-privacy-stakeholder-brief.md) — Handoff: resumen empresarial de privacidad y documentos legales.
- [2026-11-11-premium-media-plan.md](handoffs/2026-11-11-premium-media-plan.md) — Plan de implementación — medios premium fuera de heroes.
- [README.md](handoffs/README.md) — Handoffs.
- [TEMPLATE.md](handoffs/TEMPLATE.md) — Handoff de tarea.

### Revisión legal

- [DATA_PROCESSING_AND_CUSTOM_FEATURES.bilingual.md](legal-review/DATA_PROCESSING_AND_CUSTOM_FEATURES.bilingual.md) — Data Processing and Custom Features Schedule / Anexo de tratamiento y funciones a medida.
- [LEGAL_PRIVACY_STAKEHOLDER_BRIEF_2026-10-27.md](legal-review/LEGAL_PRIVACY_STAKEHOLDER_BRIEF_2026-10-27.md) — Decisiones empresariales sobre privacidad y documentos legales de Listaso.
- [PRIVACY_POLICY.bilingual.md](legal-review/PRIVACY_POLICY.bilingual.md) — Privacy Policy and Política de privacidad.
- [README.md](legal-review/README.md) — Paquete legal bilingüe de Listaso para revisión de abogado.
- [STANDARD_FEATURE_INVENTORY_2026-11-03.md](legal-review/STANDARD_FEATURE_INVENTORY_2026-11-03.md) — Inventario de funciones estándar informado por Erick.
- [SUBSCRIPTION_AGREEMENT.bilingual.md](legal-review/SUBSCRIPTION_AGREEMENT.bilingual.md) — Subscription Agreement and Acuerdo de suscripción.
- [WEBSITE_TERMS.bilingual.md](legal-review/WEBSITE_TERMS.bilingual.md) — Website Terms of Use and Términos de uso del sitio.

### Evidencia no Markdown

- [Captura de funciones estándar](legal-review/evidence/standard-features-2026-11-03.webp).

## Comprobación

Ejecutar `pnpm docs:check` después de crear o mover documentos. Comprueba destinos
locales de enlaces Markdown, referencias explícitas a docs y cobertura de este
índice; no valida la vigencia editorial, el contenido de servicios externos ni
la aprobación de documentos legales.
