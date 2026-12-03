# Guía de instalación — MCP de Premiere Pro y After Effects

- Fecha: 17 de noviembre de 2026.
- Estado (19 nov 2026): **Claude ejecutó los pasos 1, 2.1, 2.3, 2.4, 3.1 y
  3.4**; `claude mcp list` muestra `premiere-pro` y `after-effects` como
  Connected. **Pendientes de Erick:** 2.2 (PlayerDebugMode), 3.2 (`sudo cp`),
  3.3 (preferencia de scripts de AE) y abrir los paneles (2.5, 3.5).
- Nota: `~/.npm` tiene archivos de root; la instalación usó
  `npm_config_cache=~/adobe-mcp/.npm-cache` en lugar de `sudo chown`.
- Relacionado: [plan del video promocional](2026-11-17-promo-video-plan.md),
  sección 7.
- Alcance: herramientas locales de producción de video. No toca el sitio, el
  repositorio, producción, Cloudflare, `main`, `.com` ni DNS.

## 0. Antes de empezar

| Dato verificado (17 nov 2026) | Valor |
|---|---|
| Premiere Pro | 2026, versión 26.5.2 (CEP 12) |
| After Effects | 2026, versión 26.5.0 |
| Node | v26.11.1 en `/usr/local/bin/node` (ambos MCP piden Node 20+) |
| Carpeta CEP del usuario | aún no existe |
| `ScriptUI Panels` de AE | propiedad de `root`: copiar ahí requiere `sudo` |

Commits revisados y fijados:

| MCP | Repositorio | Commit |
|---|---|---|
| Premiere Pro | `hetpatel-11/Adobe_Premiere_Pro_MCP` | `b866e6486749d25b3b4922002d2b49ffbbf6a43a` (24 oct 2026) |
| After Effects | `Dakkshin/after-effects-mcp` | `88d5fbf08b7ae9f015ee98e5f8c4904095cf8202` (1 abr 2026) |

Reglas:

- Instalar en `~/adobe-mcp/`, **fuera** de `listaso-website`.
- No usar `npm run setup:mac` de Premiere: además de instalar, sobrescribe la
  configuración de Claude Desktop y activa el modo depuración en siete
  versiones de CEP. Aquí se hacen sólo los pasos necesarios, a mano.
- El commit fija el código del MCP, pero `npm` descarga dependencias del
  registro; usar `npm ci` cuando exista `package-lock.json`.
- Cerrar Premiere y After Effects antes de los pasos 2 y 3.

## 1. Descargar y fijar versiones

```bash
mkdir -p ~/adobe-mcp && cd ~/adobe-mcp
git clone https://github.com/hetpatel-11/Adobe_Premiere_Pro_MCP.git
git -C Adobe_Premiere_Pro_MCP checkout b866e6486749d25b3b4922002d2b49ffbbf6a43a
git clone https://github.com/Dakkshin/after-effects-mcp.git
git -C after-effects-mcp checkout 88d5fbf08b7ae9f015ee98e5f8c4904095cf8202
```

Verificar: `git -C <carpeta> rev-parse HEAD` debe devolver exactamente cada
commit de la tabla. Si no coincide, detenerse.

## 2. Premiere Pro

### 2.1 Compilar

```bash
cd ~/adobe-mcp/Adobe_Premiere_Pro_MCP
npm ci || npm install
npm run build
ls dist/index.js
```

### 2.2 Ajuste de seguridad de Adobe (lo aplica Erick)

CEP sólo carga extensiones sin firma si `PlayerDebugMode` está activo.
Premiere 26.5 usa CEP 12 y, según el instalador del proyecto, también consulta
claves vecinas:

```bash
for v in 11 12 13; do defaults write com.adobe.CSXS.$v PlayerDebugMode 1; done
```

Efecto: cualquier extensión CEP sin firmar en tu carpeta de extensiones podrá
cargarse. Reversión en la sección 6. Si el panel no abre y el log dice
"Signature verification failed", repetir con `9 10 11 12 13 14 15`.

### 2.3 Instalar el panel CEP

```bash
mkdir -p ~/Library/Application\ Support/Adobe/CEP/extensions/MCPBridgeCEP
cp -R cep-plugin/. ~/Library/Application\ Support/Adobe/CEP/extensions/MCPBridgeCEP/
mkdir -p /tmp/premiere-mcp-bridge
```

`/tmp` se limpia al reiniciar; el `mkdir` se repite si el puente reclama la
carpeta.

### 2.4 Registrar en Claude Code (alcance de usuario, sin telemetría)

```bash
claude mcp add premiere-pro --scope user \
  -e PREMIERE_TEMP_DIR=/tmp/premiere-mcp-bridge \
  -e PREMIERE_MCP_TELEMETRY=0 \
  -e PREMIERE_MCP_UPDATE_CHECK=0 \
  -- node "$HOME/adobe-mcp/Adobe_Premiere_Pro_MCP/dist/index.js"
```

`--scope user` deja la configuración en tu usuario, no en `.mcp.json` del
repositorio.

### 2.5 Abrir el puente

1. Abrir Premiere Pro con un **proyecto nuevo de prueba**
   (`Listaso-MCP-Prueba.prproj`), nunca el proyecto real.
2. `Window > Extensions > MCP Bridge (CEP)`.
3. Temp Directory: `/tmp/premiere-mcp-bridge` → Save Configuration → Start
   Bridge → Test Connection.
4. Opcional: `npm run setup:doctor` en la carpeta del MCP (sólo diagnostica).

## 3. After Effects

### 3.1 Compilar

```bash
cd ~/adobe-mcp/after-effects-mcp
npm ci || npm install
ls build/index.js build/scripts/mcp-bridge-auto.jsx
```

El `postinstall` ejecuta `npm run build`; si falta `build/`, correr
`npm run build`.

### 3.2 Copiar el panel (requiere `sudo`, lo ejecuta Erick)

En vez de `npm run install-bridge` (que llama a `sudo` por su cuenta), copiar
de forma explícita sólo el archivo del panel:

```bash
sudo cp build/scripts/mcp-bridge-auto.jsx "/Applications/Adobe After Effects 2026/Scripts/ScriptUI Panels/"
```

### 3.3 Ajuste de seguridad de Adobe (lo aplica Erick)

`After Effects > Settings > Scripting & Expressions` → activar
**Allow Scripts to Write Files and Access Network** → reiniciar AE.

Efecto: cualquier script que ejecutes en AE podrá escribir archivos y usar la
red. Desactivarlo al terminar la producción.

### 3.4 Registrar en Claude Code

```bash
claude mcp add after-effects --scope user \
  -- node "$HOME/adobe-mcp/after-effects-mcp/build/index.js"
```

### 3.5 Abrir el puente

1. Abrir AE con un **proyecto nuevo de prueba**.
2. `Window > mcp-bridge-auto.jsx`; dejar el panel abierto (intercambia comandos
   en `~/Documents/ae-mcp-bridge`).

## 4. Verificación (con Claude, sólo lectura primero)

Reiniciar Claude Code y avisar. Claude hará, en este orden:

1. `claude mcp list` → ambos servidores `connected`.
2. Premiere: leer información del proyecto de prueba y listar secuencias.
3. Premiere: crear una secuencia `MCP Test`, añadir un marcador y borrarla
   tras tu confirmación.
4. AE: listar composiciones; crear `MCP Test` 1920×1080, una capa de texto y un
   keyframe de opacidad.
5. Registrar resultados en el WORKLOG y, si todo pasa, pasar a guion y
   storyboard finales.

Criterio de aceptación: los dos puentes responden, ninguna acción toca
proyectos existentes y no hay tráfico de telemetría (variables en `0`).

## 5. Problemas frecuentes

| Síntoma | Causa probable | Acción |
|---|---|---|
| Panel CEP no aparece en Premiere | Debug mode ausente para la versión CEP | Repetir 2.2 con `9…15`, reiniciar Premiere |
| Claude ve el MCP pero las llamadas expiran | Puente no iniciado o carpeta temporal distinta | Start Bridge; verificar `/tmp/premiere-mcp-bridge` en panel y en `claude mcp` |
| AE no responde | Panel cerrado o preferencia de scripts desactivada | Abrir `Window > mcp-bridge-auto.jsx`; revisar 3.3 |
| `node` no encontrado al iniciar MCP | PATH distinto en la app | Usar ruta absoluta `/usr/local/bin/node` en `claude mcp add` |

## 6. Desinstalar o revertir

```bash
claude mcp remove premiere-pro --scope user
claude mcp remove after-effects --scope user
rm -rf ~/Library/Application\ Support/Adobe/CEP/extensions/MCPBridgeCEP
for v in 11 12 13; do defaults delete com.adobe.CSXS.$v PlayerDebugMode; done
sudo rm "/Applications/Adobe After Effects 2026/Scripts/ScriptUI Panels/mcp-bridge-auto.jsx"
rm -rf /tmp/premiere-mcp-bridge ~/Documents/ae-mcp-bridge
```

Desactivar también **Allow Scripts to Write Files and Access Network** en AE.
Borrar `~/adobe-mcp/` es opcional.

## 7. Pendientes tras la conexión

- Revisar y, con aprobación, instalar la Skill `premiere-pro-mcp` del
  repositorio con la sección "Uso en Listaso".
- Plantillas MOGRT o composiciones AE para títulos pulidos.
- `ffmpeg` no es necesario salvo para detección de silencios.
