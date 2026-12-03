# Guía maestra de deployment

Actualizado: 16 de noviembre de 2026. Responsable operativo: Erick, coordinado
con Edgar para servidor y DNS. Reglas: [PROJECT_MASTER](PROJECT_MASTER.md),
[decisiones](DECISIONS.md) y [mapa de rutas](SITE_ROUTE_MAP.md).

## 1. Alcance, evidencia y estado

Esta guía documenta la primera publicación de prueba en `listaso.net` y el
procedimiento para repetirla. La infraestructura remota se describe según las
salidas y capturas aportadas por Erick; no se realizó una inspección SSH desde
esta tarea. Los comandos siguientes son un procedimiento para una ventana
autorizada, no acciones ejecutadas al redactar este documento.

**Confirmado por Erick:** release activada, recarga correcta, Nginx activo,
HTTP de `.net` redirige a HTTPS, HTTPS directo al origen devuelve 200 con
certificado verificable y `X-Robots-Tag: noindex, nofollow`. ListasoIQ conserva
HTTP público 301 a HTTPS y HTTPS público 200 mediante Cloudflare.

**Pendiente:** verificación pública HTTPS de `.net`, ruta interna, 404 real,
navegación cliente, estilos/medios, vídeo Range, móvil, ambos temas, integraciones,
logs y prueba externa IPv4/IPv6 si hay AAAA. Un 200 no acredita toda la aplicación.
El rollback sólo se validó sintácticamente; no se ensayó la restauración.
No está confirmada una copia externa protegida de los respaldos.

La guía anterior [DEPLOY_LISTASO_NET](deployment/DEPLOY_LISTASO_NET.md) conserva
la preparación histórica. Esta guía actualiza su estado remoto: `current` ya
existe y HTTPS ya fue emitido y activado. No se declara el sistema «100% seguro»
ni se convierte una comprobación de noviembre en garantía de versiones futuras.

## 2. Arquitectura y versiones

```text
dev -> PR a qa -> CI de push a qa -> artefacto por commit/run/intento
-> Mac: procedencia y SHA-256 -> SCP -> incoming -> release completa
-> current -> Nginx -> visitantes (Cloudflare proxy si está habilitado)
```

| Elemento | Configuración inspeccionada |
| --- | --- |
| Next / React | Next y eslint-config-next 16.4.6; React/React DOM 19.3.0 |
| Node de build | 24.22.3, `.node-version` y `.nvmrc`; no asumir el Node global |
| Paquetes | pnpm 12.10.1, lockfile versionado |
| Build | `pnpm build`, `output: "export"`, `trailingSlash: true` |
| Imágenes | `images.unoptimized: true` |
| Runtime del sitio | Archivos estáticos; Nginx los sirve directamente |
| Backend propio / BD | No forman parte de este despliegue; servicios externos aparte |
| PM2 / Docker / Caddy | Sin configuración encontrada en el repositorio; no necesarios para este export |
| CI/CD | Actions valida y empaqueta; no hace transferencia ni activación |

No ejecutar `git pull`, `npm ci`, `npm run build`, `next start` o `pm2 reload`
en este VPS como flujo de publicación. El checkout heredado no es el origen
de la nueva release. El servidor no necesita Node/pnpm para atender este sitio.
Añadir CMS, SSR, API o base de datos requiere otra decisión y otro runbook.

No se encontraron `.env*` ni usos de `process.env` en `src` en la inspección
local. No se leyeron valores secretos. Metadata/canonicals están fijados a
`https://listaso.com` en `src/app/layout.tsx` y `src/lib/page-metadata.ts`.
Robots y metadata bloquean indexación. Si se agregan `NEXT_PUBLIC_*`, sus valores
serán públicos y quedarán incorporados al build; cambiar un archivo en el VPS
no actualizará el export. API/Auth/CORS no tienen una configuración propia
confirmada; revisar las integraciones externas con Development.

## 3. Inventario remoto confirmado

Origen: `172.233.161.248`, cuenta operativa observada `webadmin`. Ubuntu
26.04.1 LTS, Nginx 1.28.3, proceso maestro root y trabajadores www-data.
Inventario inicial aproximado: 1 CPU, 956 MiB RAM, swap 495 MiB, disco 25 GB
con unos 20 GB libres. No representa capacidad actual ni prueba de carga.
UFW activo: entrada denegada salvo TCP 22/80/443 IPv4 e IPv6. Reinicio de kernel
y mantenimiento pendientes según las salidas; coordinar fuera del deployment.

| Ruta | Función y protección |
| --- | --- |
| `/srv/listaso` | root:root 0755; raíz de publicación |
| `/srv/listaso/releases` | webadmin:webadmin 0755; versiones extraídas |
| `/srv/listaso/incoming` | webadmin:webadmin 0700; paquetes/metadatos privados |
| `/srv/listaso/current` | Enlace simbólico a la release activa |
| `/var/www/html` | Página estática anterior, conservada |
| `/home/webadmin/listaso.com` | Fuente heredada, no usada por la nueva publicación |
| `/etc/nginx/sites-available/listaso.net` | Configuración independiente del nuevo sitio |
| `/etc/nginx/sites-enabled/listaso.net` | Enlace al archivo anterior |
| `/etc/nginx/listaso-net-check.conf` | Wrapper de validación de la configuración `.net` |
| `/etc/nginx/listaso-net-rollback.conf` | Copia con raíz `/var/www/html`; recuperación HTTPS preparada |
| `/etc/nginx/listaso-net-rollback-check.conf` | Wrapper de validación de recuperación |
| `/var/log/nginx/listaso-net.access.log` | Accesos del sitio |
| `/var/log/nginx/listaso-net.error.log` | Errores del sitio |
| `/etc/letsencrypt/live/listaso.net/` | Certificado y clave; nunca copiar la clave al repositorio |
| `/root/.secrets/listaso-net/cloudflare.ini` | Token DNS; root:root 0600, directorio 0700 |
| `/etc/letsencrypt/listaso-net-reload.pending` | Hook preparado, root:root 0600, todavía no automático |

**ListasoIQ comparte el servicio Nginx:** no editar
`/etc/nginx/sites-available/default`, `/var/www/listasoiq.com` ni sus certificados
en `/etc/ssl/listasoiq.com/`. Los avisos existentes de `listen ... http2` están
en `default`, líneas 6/7; no se corrigen dentro de este alcance.
Una recarga es del servicio compartido, aunque sólo se cambie el sitio `.net`:
validar la configuración completa y ambos dominios antes/después.

### Release de la primera demo

- Commit: `79005b94d95fd232dea0c6b44107f2720440162e`, rama `qa`, árbol limpio.
- Build UTC: `2026-11-12T14:55:08.232Z`; Node 24.22.3/pnpm 12.10.1.
- [CI de push](https://github.com/listaso-technology/listaso-website/actions/runs/43242015245), intento 1.
- Artefacto: `listaso-static-79005b94d95fd232dea0c6b44107f2720440162e-43242015245-1`.
- Incoming: `/srv/listaso/incoming/qa-79005b9-43242015245-1/`.
- Archivo: `listaso-79005b94d95fd232dea0c6b44107f2720440162e.tgz`.
- SHA-256 del tar: `4a43833145b9cfe97a9c17195d4899e0052e834cfb356ddf1d9dd5573df50956`.
- Release/current: `/srv/listaso/releases/79005b94d95fd232dea0c6b44107f2720440162e`.
- Extracción sin propietario original; permisos observados 0755/0644, 87 MiB.
  Lectura de index y acceso a `_next/static` comprobados como www-data.
- SHA de paquete/metadatos correcto; comparación de contenido con una segunda
  extracción correcta. Diferencias de UID/GID del tar eran esperables.

El checkout local inspeccionado después del deploy está en `dev`, HEAD `7419c2b`,
con numerosos cambios pendientes de frontend y documentación. No equivalen al
commit publicado ni están incluidos automáticamente en esta demo.

## 4. Nginx de listaso.net

Configuración confirmada en las salidas de Erick (espaciado normalizado):

```nginx
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name listaso.net;
    ssl_certificate /etc/letsencrypt/live/listaso.net/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/listaso.net/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    root /srv/listaso/current;
    index index.html;
    autoindex off;
    access_log /var/log/nginx/listaso-net.access.log;
    error_log /var/log/nginx/listaso-net.error.log;
    add_header X-Robots-Tag "noindex, nofollow" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    expires -1;
    error_page 404 /404.html;
    location / { try_files $uri $uri/ =404; }
    location /_next/static/ {
        try_files $uri =404;
        expires 365d;
    }
    location = /404.html { internal; }
    location ~ /\. { deny all; }
}
server {
    listen 80;
    listen [::]:80;
    server_name listaso.net;
    add_header X-Robots-Tag "noindex, nofollow" always;
    return 301 https://listaso.net$request_uri;
}
```

Sólo cubre el apex `.net`, no `www`. No usa `default_server` ni redirecciones
heredadas de blog/rating. `noindex` no es control de acceso ni confidencialidad.
`expires -1` solicita revalidación; verificar también caché de Cloudflare.
No se ha configurado CSP/HSTS ni se afirma que estén validados con los embeds.

Para comprobar un sitio deshabilitado, el wrapper tiene este contenido:

```nginx
events {}
http {
    include /etc/nginx/mime.types;
    include /etc/nginx/sites-available/listaso.net;
}
```

`sudo nginx -t -c /etc/nginx/listaso-net-check.conf` sólo valida ese wrapper;
`sudo nginx -t` valida lo habilitado. Ninguno recarga el servicio. En la primera
activación se creó `current` con `ln -s`, se enlazó el sitio en `sites-enabled`,
se ejecutó la prueba completa y luego `sudo systemctl reload nginx`.

## 5. HTTPS, renovación y secretos

Se instalaron por APT `certbot` 4.0.0 y `python3-certbot-dns-cloudflare` tras una
simulación: 10 paquetes nuevos, sin eliminar ni actualizar otros paquetes.
No se utilizó el instalador Nginx de Certbot. DNS-01 crea temporalmente TXT;
`certonly` obtiene el certificado sin editar bloques Nginx.

Credencial: token de Cloudflare guardado por Erick; no registrar su valor,
comando de verificación con token literal ni clave privada. Usar acceso SSH
individual y llave con huella verificada con Edgar; no usar credenciales humanas
compartidas. La existencia del token no confirma que su alcance sea exclusivo
de `.net`: Edgar debe confirmar permisos mínimos Zone DNS Edit en esa zona.

Secuencia ya realizada para `.net` (no repetir emisión real por rutina):

```bash
sudo certbot certonly --dry-run --dns-cloudflare --dns-cloudflare-credentials /root/.secrets/listaso-net/cloudflare.ini --dns-cloudflare-propagation-seconds 60 --cert-name listaso.net -d listaso.net
# Tras éxito de la simulación se ejecutó el mismo comando sin --dry-run.
sudo certbot renew --cert-name listaso.net --dry-run
systemctl status certbot.timer --no-pager
systemctl cat certbot.service
```

Correo operativo introducido por Erick y términos aceptados por él. Certificado
observado: Let's Encrypt YE2, SAN `listaso.net`, válido del 16/11/2026 al
14/02/2027. Consultar fechas reales; no hardcodear esa caducidad como vigente.
`certbot.timer` enabled/active ejecuta `certbot.service`; servicio oneshot con
`/usr/bin/certbot -q renew --no-random-sleep-on-renew`, `PrivateTmp=true`.

**Pendiente crítico de operación:** todavía no hay deploy hook automático de
recarga confirmado. El archivo preparado fuera de `renewal-hooks/deploy` es:

```sh
#!/bin/sh
set -eu
[ "${RENEWED_LINEAGE:-}" = "/etc/letsencrypt/live/listaso.net" ] || exit 0
[ -L /etc/nginx/sites-enabled/listaso.net ] || exit 0
[ -f /srv/listaso/current/index.html ] || exit 0
/usr/bin/systemctl is-active --quiet nginx || exit 0
/usr/sbin/nginx -t
/usr/bin/systemctl reload nginx
```

Sintaxis comprobada con `sudo sh -n /etc/letsencrypt/listaso-net-reload.pending`.
Para cerrarlo en otra tarea autorizada: inspeccionar destinos/guardas y hooks
existentes, instalar una copia root ejecutable 0755 en
`/etc/letsencrypt/renewal-hooks/deploy/`, y probar renovación acotada a `.net`
con `--dry-run --run-deploy-hooks`. Esa prueba sí puede recargar Nginx: coordinar
y comprobar ListasoIQ. La guarda basada en `current` requiere revisión si se
sirve rollback heredado o se separan entornos. No renombrar certificados para
eludirla. Una renovación de archivos sola no acredita que Nginx los recargue.

Se observó PendingDeprecationWarning del paquete Python CloudFlare 2.20.0,
sin impedir emisión/renovación. Evaluar mantenimiento aparte; no mezclar APT
con un `pip install` global ni cambiar dependencias del servidor a ciegas.

## 6. Protocolo continuo: cada cambio al repositorio

### 6.1 Desarrollo y promoción

1. Trabajar en `dev`, revisar worklog/reservas y preservar cambios ajenos.
   Sólo ramas permanentes `dev`, `qa`, `main`; no crear otra sin autorización.
2. Revisar diff y nuevos archivos. Guardar código, contenido, configuración,
   lockfile y documentación necesaria. Excluir secretos, `out/`, `.next`,
   node_modules y respaldos. No usar `git add .` con trabajo concurrente.
3. Ejecutar con Node/pnpm fijados:

   ```bash
   pnpm install --frozen-lockfile
   pnpm peers check
   pnpm lint
   pnpm docs:check
   pnpm typecheck
   pnpm build
   test -f out/index.html
   test -f out/404.html
   ```

4. Revisar variables nuevas (nombres/clasificación, sin secretos), URLs, rutas,
   SEO, accesibilidad, responsive, recursos e integraciones afectadas. Auditoría
   de dependencias al actualizarlas; un resultado histórico no sustituye la
   revisión actual. Migraciones de BD: no aplican hoy; si aparecen, detener
   este flujo y aprobar estrategia de compatibilidad/backup/reversión.
5. Commit y push del alcance autorizado a `dev`; esperar CI. PR `dev -> qa`;
   revisar CI y merge autorizado. Esperar también CI de **push a qa** del SHA
   final. No publicar un artefacto de merge sintético del PR como candidata final.
6. Registrar commit completo, enlace CI, run ID/intento y SHA-256 del tar.
   El workflow local inspeccionado incluye `docs:check`; hay cambios de workflow
   sin commit y no se afirma que ese paso estuviese en la ejecución del 12/11.
7. `main` requiere PR `qa -> main`, validaciones y autorización; hoy conserva
   propuesta estable, no autoriza por sí sola publicar `.com` ni cambiar DNS.

CI usa permisos `contents: read`, acciones fijadas por SHA y empaqueta después
de pasar checks. Artefacto `listaso-static-<commit>-<run>-<intento>`, retención
14 días: conservar copia protegida fuera de carpetas temporales antes de caducar.
Cloudflare Pages tiene integración independiente; comprobar sus efectos antes
de pushes futuros. No confundirla con el proxy delante de Nginx.

### 6.2 Mac: descargar y transferir

En Actions descargar el ZIP de la ejecución aprobada; extraer en una carpeta
nueva y abrir Terminal allí. PuTTY es la sesión Linux, no la Terminal local:
las rutas `/private/tmp/...` de la Mac no existen en el VPS.

```bash
shasum -a 256 -c SHA256SUMS
cat BUILD_INFO.json
```

Ambos archivos deben dar OK. Contrastar metadatos con GitHub, repositorio,
SHA, rama/evento, intento y árbol limpio. SHA-256 detecta cambios, no acredita
por sí solo procedencia. No editar el export ni recompilar en la Mac el paquete
que ya produjo CI. Para los ejemplos siguientes sustituir los marcadores por
los valores reales aprobados; no escribirlos literalmente.

En PuTTY: crear una recepción nueva con `mkdir -m 0700` dentro de incoming.
En Mac: transferir los tres archivos mediante SCP/SFTP y autenticación individual:

```text
scp listaso-<COMMIT>.tgz BUILD_INFO.json SHA256SUMS webadmin@172.233.161.248:/srv/listaso/incoming/<RECEPCION>/
```

### 6.3 Servidor: verificar y preparar sin publicar

Desde PuTTY, entrar en la recepción y ejecutar `sha256sum -c SHA256SUMS`.
Listar el tar (`tar -tzf`) y rechazar rutas absolutas, segmentos `..`, enlaces
y archivos ajenos al export; revisar también tipos con `tar -tvzf`.
Extraer como webadmin en una carpeta **nueva**, nunca sobre una release activa.

Ejemplo Bash parametrizado; reemplazar marcadores antes de ejecutarlo:

```bash
set -euo pipefail
release_id='<COMMIT>-<RUN>-<INTENTO>'
release_path="/srv/listaso/releases/$release_id"
archive_path='/srv/listaso/incoming/<RECEPCION>/listaso-<COMMIT>.tgz'
umask 022
mkdir -m 0755 "$release_path"
tar --no-same-owner --no-same-permissions -xzf "$archive_path" -C "$release_path"
test -f "$release_path/index.html"
test -f "$release_path/404.html"
test -d "$release_path/_next/static"
sudo -u www-data test -r "$release_path/index.html"
sudo -u www-data test -x "$release_path/_next/static"
```

Un error debe detener el procedimiento. Inspeccionar permisos (directorios
0755/archivos 0644), rutas, medios y correspondencia con el paquete. Los
metadatos/hashes se quedan en incoming, fuera de la raíz pública. En la primera
demo se usó sólo el SHA como nombre; el sufijo run/intento evita colisiones al
recompilar el mismo commit. No hay paso de git/dependencias/build en el VPS.

### 6.4 Activar una versión posterior

Exige ventana autorizada, versión preparada, comprobación pública previa,
`nginx -t` correcto y rollback conocido. Registrar `readlink -f
/srv/listaso/current` en el ticket **antes** de cambiarlo. No ejecutar despliegues
simultáneos; comprobar que el destino actual es un enlace, no un directorio.

Ejemplo Bash: cambiar sólo a una release ya comprobada. El enlace temporal está
en el mismo directorio/filesystem; `mv -T` reemplaza el enlace, no su contenido.

```bash
set -euo pipefail
release_path='/srv/listaso/releases/<RELEASE_APROBADA>'
test -L /srv/listaso/current
test -f "$release_path/index.html"
sudo -u www-data test -r "$release_path/index.html"
sudo nginx -t
next_link="/srv/listaso/.current-next-$(date -u +%Y%m%dT%H%M%S)-$$"
sudo ln -s "$release_path" "$next_link"
sudo mv -Tf "$next_link" /srv/listaso/current
readlink -f /srv/listaso/current
```

No borrar `current` primero ni usar `ln -sfn` sin revisar el destino.
Cambiar únicamente el enlace no requiere normalmente recargar Nginx. Si cambia
la configuración/certificado: validar y usar `sudo systemctl reload nginx`,
no restart. Confirmar servicio activo y ambos sitios inmediatamente después.

**Límite de continuidad:** conservar releases no basta para atender chunks de
pestañas abiertas tras cambiar la raíz. Antes de automatizar producción, ensayar
una estrategia de retención accesible de recursos con hash (almacén compartido
o equivalente) y payloads de navegación; no sobrescribir releases ni mezclar
exports a mano. No se promete cero downtime con el enlace atómico por sí solo.

### 6.5 Validaciones y registro

Ejemplos de consultas sin modificar configuración:

```bash
systemctl is-active nginx
curl -I --max-time 20 http://listaso.net/
curl -I --max-time 20 --resolve listaso.net:443:127.0.0.1 https://listaso.net/
curl -I --max-time 20 https://listaso.net/
curl -I --max-time 20 https://listaso.net/printers-and-scanners/
curl -I --max-time 20 https://listaso.net/prueba-ruta-inexistente-20261116/
curl -I --max-time 20 https://listasoiq.com/
sudo tail -n 50 /var/log/nginx/listaso-net.error.log
```

Esperados: HTTP `.net` 301 a HTTPS preservando ruta/query, Home y ruta interna
200, inexistente 404, noindex y TLS válido; ListasoIQ público 200. No usar `-k`
para dar TLS por aprobado. Su origen directo tuvo error de cadena local antes
del cambio, mientras el acceso público por Cloudflare pasó: registrar esa
diferencia, no cambiar sus certificados dentro del deployment `.net`.

Probar además GET real en navegador: estilos/JS, refresh profundo, navegación
cliente, imágenes, vídeos/Range, accesibilidad, temas y móvil. No enviar leads,
reseñas ni datos reales por pruebas sin autorización. No publicar logs crudos
con datos personales o tokens. Registrar pruebas omitidas y restricciones de
dominio de Calendly/Zoho/SAMI; no dar por funcional un embed sólo por verlo.

Cerrar ticket/worklog con operador, UTC, versión previa/nueva, hashes, CI,
configuración cambiada, pruebas/limitaciones y recuperación elegida. No limpiar
releases activas/de rollback ni assets aún usados por sesiones.

## 7. Rollback rápido

### 7.1 Entre releases de Next

Detener nuevas promociones. Elegir el destino anterior registrado y ejecutar el
mismo bloque de cambio atómico de 6.4 con ese destino (ya validado). Comprobar
Home, rutas, recursos, TLS y ListasoIQ. Si no cambió configuración no recargar
por rutina. No revierte bases de datos, servicios externos ni DNS.

### 7.2 Volver a la página estática anterior con HTTPS

Backup inicial: `/home/webadmin/backups/listaso-net-predeploy-2026-11-11/`,
root protegido 0700; contiene `var-www-html.tgz`, `listaso-com-source.tgz`,
`nginx-default.conf`, `SHA256SUMS`. Hashes correctos, ambos tar legibles y copia
de default idéntica en la fecha del respaldo. No sobrescribir default compartido
con ese backup para recuperar `.net`.

La configuración `/etc/nginx/listaso-net-rollback.conf` es copia del nuevo sitio
con `root /var/www/html;`, conserva HTTPS/headers y está fuera de los includes
automáticos. Su wrapper usa mime.types y ese archivo; sintaxis aprobada.
No replica todas las redirecciones heredadas ni se ha probado funcionalmente.

En una incidencia autorizada, conservar el archivo activo y sustituir sólo el
enlace de `.net` por el rollback. Ejemplo Bash, no ejecutar por preparación:

```bash
set -euo pipefail
test -L /etc/nginx/sites-enabled/listaso.net
test -r /var/www/html/index.html
sudo nginx -t -c /etc/nginx/listaso-net-rollback-check.conf
rollback_link="/etc/nginx/.listaso-net-rollback-next-$$"
sudo ln -s /etc/nginx/listaso-net-rollback.conf "$rollback_link"
sudo mv -Tf "$rollback_link" /etc/nginx/sites-enabled/listaso.net
sudo nginx -t
sudo systemctl reload nginx
systemctl is-active nginx
```

El temporal se crea **fuera** de sites-enabled para evitar que Nginx incluya
ambas configuraciones. Si falla la prueba completa, no recargar: restaurar el
enlace conocido a `/etc/nginx/sites-available/listaso.net` mediante el mismo
patrón temporal y validar de nuevo. Si falla reload, revisar `journalctl -u
nginx` y estado sin reiniciar a ciegas; recuperar coherencia de disco y servicio.

Validar contenido anterior por HTTPS y ListasoIQ; registrar incidente. Para
volver a Next después, apuntar el enlace de sitio a su archivo original, validar
y recargar. `current` se conserva para esa vuelta. Retirar sólo el sitio `.net`
dejaría al default HTTP y no recuperaría su HTTPS: no es rollback equivalente.
Nunca borrar certificados ni releases como parte de esta recuperación.

## 8. Playbook de Migración a `listaso.com`

**Futuro, no autorizado por esta guía.** `.net` es demo temporal. No sustituir
globalmente dominios en el código ni mover DNS mientras falten estas puertas.

### A. Inventario, responsables y continuidad

1. Erick coordina aprobación de equipos; Edgar administra cuentas DNS/registrador
   y permisos. Confirmar zona autoritativa real de `.com`, acceso individual y
   quién aplica/revierte cada cambio. GoDaddy como registrador/hosting no prueba
   por sí solo qué nameservers gobiernan hoy la zona.
2. Exportar registros actuales y guardar A/AAAA/CNAME/TTL, proxy, SSL, CAA,
   redirecciones, reglas caché y origen anterior. No modificar MX/TXT de correo
   (SPF/DKIM/DMARC), ni cambiar nameservers como parte implícita del deploy.
3. Conservar GoDaddy y WordPress operativos. Aprobar continuidad de las 89 URLs
   del mapa: blog, 56 artículos, categorías, autor, medios, idiomas y query/UTM.
   Descargar contenido no conserva servicio. La decisión existente exige
   mantener URLs: no redirigir globalmente a blog.listaso.com o Home.
4. Decidir y ensayar cómo servir lo no incluido en el export (origen WordPress
   accesible con host/TLS correctos, proxy selectivo o migración aprobada).
   Si ese origen depende del mismo `.com` que cambiará de DNS, resolver antes
   su acceso independiente; evitar bucles de proxy. Sin esa solución no cortar.
5. Guardar copia externa protegida, recuperación de DNS y contenido, contactos,
   ventana, umbrales de error y responsable de dar rollback.

### B. Separar demo y producción

Antes de atender ambos dominios, aprobar enlaces independientes; propuesta:
`.net -> /srv/listaso/preview-current`, `.com -> /srv/listaso/production-current`.
No existen hoy. Pueden apuntar a releases del mismo almacén pero se promueven
por separado. Ajustar guardas de hooks, permisos, logs y comandos del runbook.
No dejar ambos hosts en `current` si una demo futura debe aislarse de producción.

Crear un archivo de sitio exclusivo `listaso.com` con root del enlace productivo,
logs propios y TLS de `.com`; sin default_server y sin tocar ListasoIQ. Definir
apex canónico y comportamiento de www con el equipo. Si se atiende www, incluirlo
en DNS y certificado incluso cuando sólo redirija al apex.

### C. Certificados y pruebas previas al DNS

Comprobar que la zona DNS está en Cloudflare antes de elegir ese plugin. Usar
credencial nueva y mínima para `.com`; no asumir que el token `.net` sirve.
Preparar credencial root 0600 sin mostrarla. DNS-01 permite emitir antes de
apuntar los registros web al nuevo origen. Ejemplo, sólo si apex/www aprobados:

```bash
sudo certbot certonly --dry-run --dns-cloudflare --dns-cloudflare-credentials /root/.secrets/listaso-com/cloudflare.ini --dns-cloudflare-propagation-seconds 60 --cert-name listaso.com -d listaso.com -d www.listaso.com
# Sólo después de éxito y autorización: mismo comando sin --dry-run.
```

Si el DNS autoritativo es otro proveedor, acordar su método; no cambiar la zona
sólo para usar este comando. Revisar CAA, emisor, SAN, renovación y hook `.com`.
Instalar el bloque específico usando los certificados nuevos, validar wrapper
aislado y configuración completa, y recargar de forma controlada. Probar desde
Mac con `curl --resolve listaso.com:443:172.233.161.248 https://listaso.com/` y
navegador con resolución local acordada. Esto no requiere cambiar el DNS público.

### D. Build limpio y configuración de aplicación

Inventariar nombres y uso de variables nuevas, API/Auth callbacks, CORS en los
servicios dueños, CSP, cookies/dominios si llegan a existir, Calendly/Zoho/SAMI,
rating, GTM/GA4/Clarity y consentimiento. No copiar secretos al bundle público.
Cambios de `NEXT_PUBLIC_*` requieren nuevo build de CI; no instalar `.env` en
la raíz pública ni editar el HTML compilado. La exportación actual no implementa
servidor Auth/API ni base de datos: registrar lo no aplicable.

Los canonicals ya usan `.com`; revisar rutas/hreflang/OG/sitemap, no cambiarlos
ciegamente por entorno. Para abrir indexación, aprobar cambios coordinados en
metadata, robots.txt y X-Robots-Tag de `.com`, manteniendo `.net` noindex. Un header
distinto no elimina el noindex dentro del HTML. Validar medición sin duplicación.

Promover `qa -> main` por PR autorizado; definir explícitamente el commit de
producción y esperar CI de push a main. Si el SHA/env cambia, producir y verificar
su propio artefacto, aunque qa ya pasara. Checkout limpio de CI + lockfile fijado
es la referencia: no limpiar ni recompilar sobre la release activa del VPS.
Preparar la release y probarla antes de mover el enlace productivo.

### E. DNS y corte autorizado

Tabla propuesta, no inventario actual. IP sólo si se confirma este VPS como
origen productivo y su capacidad; revisar también conectividad IPv6.

| Nombre | Registro propuesto | Condición |
| --- | --- | --- |
| `@` | A a `172.233.161.248` | Conservar valor anterior y proxy/TTL para recuperación |
| `www` | CNAME a `listaso.com` | Si www aprobado; TLS y redirect preparados |
| AAAA existente | Revisar antes del corte | Apuntar a IPv6 probado o retirar con autorización; no dejar origen antiguo accidental |

Reducir TTL con anticipación si lo permite el proveedor; esperar el TTL anterior.
Con proxy Cloudflare, TTL puede ser automático: no prometer propagación inmediata.
Cambiar sólo registros web aprobados; no CNAME al hostname demo como dependencia
temporal por comodidad. Si se habilita proxy, validar certificado edge y origen,
Full (strict), reglas por hostname y caché; no Flexible ni desactivar verificación.

Activar enlace productivo comprobado, consultar por resolución forzada antes del
corte y cambiar DNS en la ventana. Mantener ambos orígenes operativos durante la
propagación. Una recarga graceful y cambio atómico reducen interrupciones, pero
no garantizan cero downtime: ensayar chunks, caché, rutas WordPress y conexiones.

### F. Verificación y recuperación de .com

Desde redes externas comprobar apex/www, TLS, DNS A/AAAA, rutas del mapa, 404,
WordPress/medios, redirecciones de un salto, UTM, formularios y conversiones
autorizadas, robots/sitemap/canonicals, logs y rendimiento. Comprobar `.net` y
ListasoIQ. Purgar sólo HTML/URLs del sitio cuando corresponda, nunca toda la
cuenta ni activos con hash por rutina. Mantener compatibilidad de assets.

Si falla el nuevo frontend dentro del VPS, revertir el enlace productivo a una
release compatible. Para volver al servicio anterior de GoDaddy, restaurar los
registros/proxy de origen guardados: `current` no lo hace. La recuperación DNS
también propaga; mantener el origen nuevo capaz de atender hasta estabilizar.
Si hubo escrituras en un CMS/backend, reconciliarlas según su plan específico.
No apagar GoDaddy, WordPress ni retirar `.net` hasta aprobación y monitoreo de
estabilidad; definir después redirect/retiro de demo, sin asumirlo automático.

## 9. Operación, escalabilidad y automatización futura

El export permite CDN y crecimiento sin proceso Node en el VPS, pero no elimina
límites de disco, ancho de banda, conexiones o terceros. Medir carga real y uso
de vídeos; recursos externos/R2 u otro almacenamiento requieren decisión aparte.
Alertas de disponibilidad, 5xx, disco, vencimiento TLS y errores de renovación,
rotación de logs y copia externa con ensayo de restauración quedan pendientes.

Para CD futuro: aprobación de entorno, identidad técnica limitada, huella SSH
fijada, transferencia de artefacto verificado, bloqueo de despliegues simultáneos,
validaciones y rollback registrados. Nunca token de usuario compartido ni sudo
irrestricto de CI. Elegir entre activación manual y CD es otra tarea; esta guía
no instala webhooks, llaves, procesos, paquetes ni automatizaciones.

## 10. Referencias técnicas

- [Certbot: uso, renovación y hooks](https://eff-certbot.readthedocs.io/en/stable/using.html).
- [Plugin DNS Cloudflare](https://certbot-dns-cloudflare.readthedocs.io/en/stable/).
- [Nginx: recarga graceful y aplicación de configuración](https://nginx.org/en/docs/control.html).
- [Cloudflare Full (strict)](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/).
- [Actualización de seguridad registrada](quality/SECURITY_UPDATE_2026-11-12.md).

Las referencias explican mecanismos; las versiones/configuraciones instaladas
proceden de la inspección del proyecto y evidencia de Erick. Revisarlas antes
de una instalación futura; no instalar paquetes nuevos por seguir un ejemplo.
