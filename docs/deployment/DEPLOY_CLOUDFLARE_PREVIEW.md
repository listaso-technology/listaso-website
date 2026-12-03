# Guía de deploy de prueba en Cloudflare Pages

Fecha: 19 de noviembre de 2026. Estado: **procedimiento propuesto, no ejecutado**.
Objetivo: probar el export estático de Next.js en una URL `pages.dev`, usando
GitHub y Cloudflare. Sin cambiar DNS de `.net`/`.com`, servidor, ListasoIQ ni main.

## 1. Alcance y flujo

```text
Cambios en dev
    ↓ PR autorizado
qa
    ↓ GitHub Actions valida y compila
Artefacto del commit aprobado + BUILD_INFO.json + SHA256SUMS
    ↓ Descarga y verificación en la Mac
Carpeta extraída del export
    ↓ Publicación manual autorizada con Wrangler
Preview qa de un proyecto Cloudflare Pages separado
    ↓
URL temporal HTTPS de pages.dev
```

En esta primera prueba Actions ya valida/empaqueta, pero **no publica**.
La subida será manual desde la Mac. Después podrá automatizarse sin cambiar
el criterio: publicar exactamente el artefacto que pasó CI.

El proyecto usa Next 16.4.6, Node de referencia 24.22.3 y pnpm 12.10.1;
`output: "export"`, `trailingSlash: true`, imágenes sin optimizador de servidor.
No necesita Node en un VPS, PM2, Docker, Nginx, Certbot ni adaptador SSR para
publicar esos archivos en Pages. El administrador de contenido/BD queda fuera.

Esta propuesta **no modifica** la integración Git histórica de
[CI_CLOUDFLARE](CI_CLOUDFLARE.md), sus despliegues o sus disparadores. No activar
dos publicadores sobre el mismo proyecto. Crear un proyecto separado requiere
la autorización operativa correspondiente; redactar esta guía no la ejecuta.
El VPS continúa sirviendo `.net` y ListasoIQ durante estas pruebas.

## 2. Qué necesitamos de Edgar

- [ ] Invitación con correo corporativo a la cuenta empresarial correcta.
- [ ] Usuario individual, contraseña única y autenticación de dos factores.
- [ ] Permiso de Developer Platform que permita crear/administrar Pages.
- [ ] Confirmar cuenta y proyecto autorizados antes de subir archivos.

`Workers Platform Admin` permite administrar Pages, pero también otros productos
de la cuenta: no es un permiso exclusivo para nuestro sitio. Revisar el alcance
con Edgar; no pedir Super Administrator, facturación ni gestión de usuarios.
No necesitamos permisos DNS para publicar en `pages.dev`.

Para la prueba manual se recomienda inicio de sesión OAuth desde la Mac. El
token DNS usado por Certbot en el VPS no se copia ni se reutiliza aquí.
Si después automatizamos Actions, hará falta una identidad técnica/token con
`Account → Cloudflare Pages → Edit`, restringido a la cuenta autorizada. Ese
permiso puede alcanzar otros proyectos Pages de esa cuenta; no asumir aislamiento
por proyecto. Guardarlo en GitHub Secrets del entorno, nunca en código/chat.

## 3. Qué se hace en cada lugar

| Lugar | Trabajo |
| --- | --- |
| Mac, repositorio | Revisar cambios, validar, preparar commits y promoción |
| GitHub | PR, checks, compilación, artefactos y registro de versión |
| Cloudflare, panel | Confirmar cuenta, crear proyecto separado y consultar deploys |
| Mac, Terminal | Verificar/extraer el paquete, autenticar Wrangler y subir la carpeta |
| PuTTY/VPS | Nada para esta prueba; no cambiar current, Nginx o certificados |

No ejecutar comandos de esta guía en PuTTY. Las rutas locales pertenecen a la Mac.

## 4. Preparar el contenido para Pages

### 4.1 Revisar la candidata y conservar el trabajo existente

Desde la carpeta del proyecto en Terminal de la Mac:

```bash
git status --short --branch
git log -1 --oneline
node --version
pnpm --version
```

No asumir que lo visible localmente ya está en GitHub. En la inspección del
19/11, dev adelanta origin/dev en tres commits y existen cambios locales ajenos.
Revisar el estado real al ejecutar; no usar `git add .`, reset ni limpiar archivos
para preparar esta prueba. Commit/push/merge requieren el alcance autorizado.

### 4.2 Encabezados, rutas y confidencialidad

La configuración Nginx no se transfiere a Pages. Antes de elegir la candidata,
preparar/revisar en el código fuente `public/_headers` y promoverlo por CI:

```text
/*
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

Esto es una preparación pendiente, no un cambio realizado por esta guía. Si ya
existe ese archivo, integrarlo sin sobrescribir reglas ajenas. Debe aparecer en
el export/paquete antes de subir; no editar la carpeta extraída después de validar
sus hashes. Cambios de código/configuración implican nueva candidata y artefacto.

Conservar el noindex del HTML y robots actual. **Noindex no protege acceso**:
una URL pública se puede compartir. Si la demo requiere acceso restringido,
configurar y comprobar protección de previews con Cloudflare Access por separado,
incluidas URLs únicas/alias, antes de subir contenido restringido.

No reemplazar canonicals `.com` por `pages.dev`. No crear un redirect global a
`.com`, ni un fallback `/* /index.html 200`. Conservar `404.html` en la raíz para
evitar el fallback SPA de Pages. No copiar redirecciones antiguas de blog/rating.
Probar navegación de Next, payloads y refresh de rutas con trailing slash.

Para esta prueba mantener caché predeterminada de Pages; no añadir reglas globales
de zona ni copiar todas las reglas de Nginx. CSP/HSTS requieren revisión de los
embeds reales y no se activan a ciegas.

### 4.3 Validaciones locales y CI

Con Node 24.22.3 y pnpm 12.10.1:

```bash
pnpm install --frozen-lockfile
pnpm peers check
pnpm lint
pnpm docs:check
pnpm typecheck
pnpm build
test -f out/index.html
test -f out/404.html
test -f out/_headers
```

No instalar versiones nuevas automáticamente. Si el build local necesita una
alternativa de diagnóstico, documentarla; no declarar aprobado el build CI hasta
ver la ejecución remota. No publicar el out local por comodidad.

- [ ] Guardar únicamente cambios aprobados en dev: código, configuración,
  lockfile si cambia, documentación y recursos necesarios.
- [ ] Excluir secretos, `.env`, node_modules, `.next`, out y masters de video.
- [ ] Promover mediante PR `dev -> qa`, con checks y merge autorizado.
- [ ] Esperar CI exitoso del **push a qa** posterior al merge.
- [ ] Registrar SHA completo, run ID e intento; artefacto de PR no es candidata final.

## 5. Descargar y verificar el artefacto en la Mac

1. Abrir GitHub → repositorio → Actions → ejecución exitosa de push a qa.
2. Descargar `listaso-static-<COMMIT>-<RUN>-<INTENTO>`.
3. Extraer el ZIP en una carpeta nueva y entrar allí en Terminal.
4. Deben existir tar, `BUILD_INFO.json` y `SHA256SUMS`.

```bash
shasum -a 256 -c SHA256SUMS
cat BUILD_INFO.json
```

Esperado: ambos hashes OK; `workingTreeClean: true`, evento push, ref
`refs/heads/qa`, SHA/run/intento/repositorio coinciden con la ejecución aprobada.
Contrastar hash del tar con el resumen de GitHub. Un hash no autentica el origen
por sí solo. Conservar esos tres archivos fuera de carpetas temporales: Actions
los retiene 14 días en el workflow actual.

Para los comandos siguientes, reemplazar los marcadores entre `<...>` por los
datos reales. Detenerse ante errores; no ejecutar el resto a ciegas.

### 5.1 Extraer sin alterar el paquete

```text
tar -tzf listaso-<COMMIT>.tgz
tar -tvzf listaso-<COMMIT>.tgz
```

Revisar rutas relativas, sin segmentos `..`, rutas absolutas, enlaces ni archivos
ajenos al export. No subir credenciales, `.git`, fuentes, `functions/`, `_worker.js`
u otra configuración ejecutable no revisada. Crear una carpeta nueva `export`
dentro de esta recepción local (si existe, elegir otra carpeta de recepción):

```bash
mkdir export
```

```text
tar -xzf listaso-<COMMIT>.tgz -C export
```

```bash
test -f export/index.html && echo "Home presente"
test -f export/404.html && echo "404 presente"
test -d export/_next/static && echo "Recursos Next presentes"
test -f export/_headers && echo "Reglas Pages presentes"
```

El tar contiene la raíz del export, no una carpeta out adicional. A Pages se
subirá **export**, nunca la recepción que contiene el tar, hashes y metadatos.

### 5.2 Revisar límites en la candidata extraída

Pages Free admite 20.000 archivos; cada archivo individual puede tener hasta
25 MiB. No confundir tamaño del ZIP/tar con tamaño de un archivo servido.

```bash
python3 - <<'PY'
from pathlib import Path
root = Path('export')
files = [p for p in root.rglob('*') if p.is_file()]
oversized = [p for p in files if p.stat().st_size > 25 * 1024 * 1024]
print('Archivos:', len(files))
for p in oversized:
    print('Supera 25 MiB:', p, p.stat().st_size)
if len(files) > 20000 or oversized:
    raise SystemExit('Detener: revisar limites antes de publicar')
print('Limites de archivos comprobados')
PY
```

Inspección local del 19/11: 235 archivos en public y 607 en out, ninguno sobre
25 MiB. Es orientativo, no sustituye revisar la candidata. Un video demasiado
grande requiere optimización o almacenamiento aprobado aparte; no eliminarlo
del export descargado ni cambiar URLs sin revisión.

## 6. Preparar Wrangler sin cambiar dependencias del proyecto

Wrangler es la herramienta de publicación, no parte del runtime de la página.
No está instalado/configurado por esta tarea. Revisar una versión estable
compatible con el Node elegido, aprobarla y registrar el número exacto antes
de ejecutarla; no utilizar `latest` como referencia permanente.

En Terminal se puede consultar la versión publicada, sin instalarla:

```bash
npm view wrangler version
```

Después de revisar esa versión, definir estos datos **no secretos**; sustituir
los tres valores de ejemplo. Mantener esta Terminal abierta para los siguientes
pasos. La ejecución de `pnpm dlx` descarga y ejecuta esa versión de la herramienta;
no la añade al package.json del proyecto.

```bash
listaso_wrangler_version='REEMPLAZAR_POR_VERSION_EXACTA_APROBADA'
listaso_pages_project='REEMPLAZAR_POR_NOMBRE_DE_PROYECTO_NUEVO_APROBADO'
export CLOUDFLARE_ACCOUNT_ID='REEMPLAZAR_POR_ID_DE_CUENTA_EMPRESARIAL'
```

No continuar dejando marcadores. El nombre propuesto puede ser
`listaso-next-demo`, sujeto a disponibilidad; no asumir que esa URL existe.

```bash
pnpm dlx "wrangler@$listaso_wrangler_version" login
pnpm dlx "wrangler@$listaso_wrangler_version" whoami
```

Completar OAuth con el usuario individual; comprobar cuenta/identidad. No pegar
contraseñas, tokens ni códigos de recuperación en Terminal o en el chat. Si hay
403, revisar membresía/permisos; no ampliar a Super Administrator por rutina.

## 7. Crear un proyecto de prueba separado

**Primera operación externa: sólo ejecutar cuando la creación esté autorizada.**

No borrar ni convertir el proyecto Pages existente. Un proyecto Direct Upload
no se convierte después a integración Git: requiere crear otro si se quiere
esa modalidad. Actions puede publicar en Direct Upload sin conectar el repositorio
a la compilación nativa de Pages.

```bash
pnpm dlx "wrangler@$listaso_wrangler_version" pages project create "$listaso_pages_project" --production-branch main
```

Verificar en Workers & Pages que sea el proyecto nuevo de la cuenta correcta.
Mantener **Custom domains vacío**. No seleccionar ninguna opción para conectar
`.net`, `.com`, www, cambiar nameservers o crear registros DNS.

`main` aquí es el nombre de la rama principal del proyecto Pages; este comando
no hace push ni merge a main en GitHub. La subida de esta guía usará `qa`, que
será **preview**, no el despliegue principal del proyecto. El dominio raíz
`<proyecto>.pages.dev` puede no mostrar contenido todavía; usar la URL devuelta
para el preview.

## 8. Publicar la candidata qa desde la Mac

Estar en la recepción que contiene `export/`. Revisar por última vez identidad,
proyecto, commit aprobado y que todos los checks anteriores pasaron.

```bash
listaso_release_commit='REEMPLAZAR_POR_SHA_COMPLETO_APROBADO'
pnpm dlx "wrangler@$listaso_wrangler_version" whoami
```

**Este siguiente comando publica archivos en Internet.** Ejecutarlo únicamente
con autorización para la candidata y proyecto señalados:

```bash
pnpm dlx "wrangler@$listaso_wrangler_version" pages deploy ./export --project-name "$listaso_pages_project" --branch qa --commit-hash "$listaso_release_commit"
```

Wrangler recibe una carpeta, no tar/ZIP. La atribución `--commit-hash` es un
registro, no una verificación de procedencia: por eso verificamos el artefacto.
No omitir `--branch qa` ni usar main para sortear errores. No se recompila aquí.

Guardar URL única del deployment, alias de rama si aparece, deployment ID,
commit, hora UTC y operador. Consultar Deployments en el panel y confirmar
entorno Preview/rama qa. Un nuevo deploy de qa puede mover el alias; la URL
única permite identificar exactamente la versión revisada.

No ejecutar comandos de PuTTY ni reutilizar el token DNS de Certbot. El HTTPS
de pages.dev lo gestiona Cloudflare, separado del certificado de nuestro VPS.

## 9. Verificación posterior

Definir la URL real devuelta por Wrangler, sin barra final:

```bash
listaso_preview_url='https://REEMPLAZAR_POR_URL_REAL.pages.dev'
curl -I --max-time 20 "$listaso_preview_url/"
curl -I --max-time 20 "$listaso_preview_url/printers-and-scanners/"
curl -I --max-time 20 "$listaso_preview_url/prueba-no-existe-20261119/"
curl --silent --show-error --max-time 20 "$listaso_preview_url/robots.txt"
```

- [ ] Home y ruta interna: 200 y TLS válido, sin `-k`.
- [ ] No existente: 404, no 200 ni redirect general a Home.
- [ ] Encabezados noindex/nosniff/Referrer-Policy presentes.
- [ ] Robots conserva bloqueo de indexación; HTML conserva metadata aprobada.
- [ ] Navegador: Home, menú, enlaces, navegación cliente y refresh profundo.
- [ ] CSS/JS, imágenes, videos y solicitudes Range; sin errores de carga nuevos.
- [ ] Temas claro/oscuro, móvil y teclado.
- [ ] Integraciones: registrar restricciones de dominio; no enviar datos reales.
- [ ] No duplicar analytics ni contaminar conversiones sin control.
- [ ] `.net` y ListasoIQ continúan respondiendo como antes.

Comprobaciones públicas de regresión sin cambiar el servidor:

```bash
curl -I --max-time 20 https://listaso.net/
curl -I --max-time 20 https://listasoiq.com/
```

Si se utiliza Access, comprobar sesión autorizada y rechazo del acceso anónimo;
las consultas curl sin sesión podrían devolver login en vez del contenido.
Un deployment exitoso no equivale a QA funcional aprobado.

## 10. Recuperación y cierre

Para **previews**, no usar «Rollback to this deployment» como si fueran producción:
Cloudflare no los admite como destinos de ese rollback. Ante una demo defectuosa:

1. Detener nuevas publicaciones y registrar el fallo.
2. Compartir la URL única de la preview anterior comprobada, si existe.
3. Si hay que recuperar el alias qa, volver a publicar su artefacto anterior
   verificado con rama qa y SHA correspondiente; no recompilarlo ni editarlo.
4. Si es la primera publicación, corregir en dev, promover y generar nueva
   candidata. El VPS no cambia y permanece como alternativa de demo.

Para un futuro proyecto de producción, Pages permite rollback a un despliegue
de producción anterior exitoso; no revierte DNS, WordPress ni datos de un CMS.

Registrar en ticket/worklog: proyecto/cuenta (sin secretos), CI/SHA/hash,
URL/deployment ID, responsable, pruebas, limitaciones y versión anterior.
Conservar paquetes aprobados; no borrar el proyecto ni alterar el DNS por un
fallo de build. Si quedó token expuesto, revocarlo/rotarlo, no sólo borrar el texto.

## 11. Automatizar después: GitHub Actions → Pages

Esto es una especificación de la siguiente fase, **no un workflow añadido**:

1. Confirmar este proyecto como destino de prueba y autorizar la automatización.
2. Añadir etapa/job dependiente del CI aprobado de push a qa; nunca publicar PR
   no confiables ni usar `pull_request_target` para ejecutar su código con secretos.
3. Descargar el artefacto del **mismo run** y verificar SHA/metadatos antes de
   extraer. Si usamos job separado, fijar la action de descarga por SHA revisado.
4. Autenticación técnica: CLOUDFLARE_ACCOUNT_ID y CLOUDFLARE_API_TOKEN en entorno
   GitHub `cloudflare-preview`; revisar disponibilidad de aprobaciones en el plan.
5. Fijar Wrangler/acciones por versión/SHA revisados. Secretos sólo en el paso
   de publicación, sin logs de valores ni permisos adicionales innecesarios.
6. Serializar publicaciones del proyecto/rama para impedir que un run antiguo
   reemplace al reciente. Conservar identificador del commit en el deployment.
7. Publicar la carpeta extraída con el mismo comando de sección 8; sin build
   adicional. Hacer smoke tests y guardar URL como resultado del job.
8. main/producción necesitan otro entorno y aprobación explícita. No configurar
   triggers sobre main como efecto secundario de esta prueba.

No añadir en paralelo un webhook que publique antes de que terminen los checks.
La integración Git Pages anterior sigue como está; revisarla con Edgar en otra
tarea antes de modificarla o desactivar sus builds.

## 12. Costos, tiempos y futuro .com

Para el export estático la prueba puede usar Pages Free, dentro de límites.
GitHub Actions mantiene sus cuotas. Al compilar en Actions no presupuestar una
segunda compilación nativa de Pages. Backend/CMS, archivos grandes, correo y
dominio se calculan aparte; no se contratan servicios con esta guía.

Estimación de planificación: 5–10 horas de preparación/validación inicial con
accesos disponibles, sujeto al estado del código. Publicaciones posteriores
pueden tardar aproximadamente 3–10 minutos entre CI/subida, a medir; no es SLA.

No conectar `.com` al terminar la demo. Para esa fase aprobar continuidad de
WordPress/artículos/medios y URLs, integraciones/analytics, acceso de administración,
certificados/dominio, reglas SEO y recuperación. Referencia:
[Playbook de migración de la guía maestra](../DEPLOYMENT_GUIDE.md).
El futuro administrador necesita decisión propia de seguridad, datos, backups
y publicación; esta guía no lo implementa ni presupone Workers/D1/R2 activos.

## 13. Fuentes oficiales consultadas

- [Direct Upload y Wrangler](https://developers.cloudflare.com/pages/get-started/direct-upload/).
- [Publicación desde CI](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/).
- [Integración Git y límites de cambio de modalidad](https://developers.cloudflare.com/pages/configuration/git-integration/).
- [Encabezados estáticos](https://developers.cloudflare.com/pages/configuration/headers/).
- [Rutas, caché y 404](https://developers.cloudflare.com/pages/configuration/serving-pages/).
- [Límites de Pages](https://developers.cloudflare.com/pages/platform/limits/).
- [Rollback de producción](https://developers.cloudflare.com/pages/configuration/rollbacks/).

Las pantallas pueden cambiar. Verificar producto Pages, cuenta/proyecto y rama
antes de cada operación; no confundir «Production» en el panel con autorización
para modificar el dominio corporativo.
