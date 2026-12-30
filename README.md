# PromoVideoStudio

Asistente para hacer videos promocionales verticales (redes sociales) para cualquier
negocio, usando Claude Code. Tú le das la idea y el material (fotos, logo, video), y él
escribe el guion, genera la narración, arma el video y te lo entrega listo para publicar.
No hace falta saber programar para usarlo.

## Qué incluye
- **Remotion** — arma y renderiza el video en MP4
- **ElevenLabs** — genera la narración (voz)
- **Claude Code** — escribe el guion, construye el video, y hace de asistente
- Carpetas `material/` y `audio/` ya organizadas, con instrucciones en español en cada una
- Un lanzador de doble clic para Mac y otro para Windows

## 1. Descargar el proyecto

Clonarlo con git:
```bash
git clone https://github.com/CesarSalcido06/PromoVideoStudio.git
cd PromoVideoStudio
```
O, si no usas git: botón verde **Code → Download ZIP** en esta misma página, y descomprimir.

## 2. Instalar lo necesario (una sola vez por computadora)

| Programa | Para qué | Cómo instalarlo |
|---|---|---|
| **Node.js** (LTS) | Corre Remotion | https://nodejs.org |
| **Claude Code** | El asistente | Mac: `curl -fsSL https://claude.ai/install.sh \| bash` · Windows: ver [`INSTALAR-WINDOWS.md`](INSTALAR-WINDOWS.md) |
| **uv** | Corre el servidor de voz de ElevenLabs | Mac/Linux: `curl -LsSf https://astral.sh/uv/install.sh \| sh` · Windows: ver [`INSTALAR-WINDOWS.md`](INSTALAR-WINDOWS.md) |

Dentro de la carpeta del proyecto:
```bash
npm install
```

**¿Instalando en Windows?** Sigue [`INSTALAR-WINDOWS.md`](INSTALAR-WINDOWS.md) de principio a
fin — tiene los comandos exactos para PowerShell y las diferencias contra Mac.

## 3. Conectar tu propia voz de ElevenLabs

Cada persona/negocio necesita su propia cuenta (hay tier gratis):
1. Crear cuenta en https://elevenlabs.io y sacar tu API key en Settings → API Keys
2. Conectarla:
   ```bash
   claude mcp add ElevenLabs --scope user -e ELEVENLABS_API_KEY=<tu-key> -- uvx elevenlabs-mcp
   ```
3. Verificar: `claude mcp list` debe decir `ElevenLabs ... ✔ Connected`

## 4. Usar el asistente

**Mac:** doble clic en `Abrir Asistente de Videos.command`
**Windows:** doble clic en `Abrir Asistente de Videos.bat`

(o, desde la terminal, dentro de la carpeta del proyecto: `claude`)

Cuando se abra, dile qué necesitas, por ejemplo:

> Hazme un video promocional para [nombre del negocio], el material ya está en su carpeta

### Poner el material de un negocio
1. Copia la carpeta `material/_ejemplo-nombre-negocio/` y ponle el nombre real del negocio
2. Arrastra fotos, logo y videos a sus carpetas
3. Rellena `info.md` en texto normal (qué se promociona, duración, cómo debe empezar y
   terminar, qué sí o sí debe salir, estilo)

Ver `material/LEEME.md` para más detalle.

### Flujo de trabajo
1. Claude lee el material y, si falta algo, pregunta
2. Escribe el guion primero y te lo muestra para que lo apruebes
3. Construye el video (composición + narración + música/efectos)
4. Te lo entrega: el MP4 en `out/<negocio>/` + el texto listo para publicar

## Estructura del proyecto
```
material/<negocio>/   ← fotos, videos, logo e info.md de cada negocio
audio/musica/         ← música de fondo reutilizable (gratis, uso comercial)
audio/efectos/        ← efectos de sonido reutilizables
docs/                 ← guías y análisis de referencia
src/                  ← composiciones de Remotion
out/<negocio>/        ← MP4 final de cada video (no se sube a git)
```

## Notas importantes
- **No es una fábrica de un solo formato.** Hace el tipo de video que cada negocio necesite
  (testimonio, antes/después, anuncio, listicle, lo que sea) — no asume una plantilla fija.
  Ver `CLAUDE.md` para más contexto.
- **Licencia de Remotion:** gratis para equipos de hasta 3 personas. Si esto se usa a escala
  para muchos clientes, revisar https://www.remotion.dev/docs/license/pricing.
- Este repo es público pero el contenido de `material/` son solo ejemplos de prueba — pon el
  material real de cada negocio ahí mismo, no hace falta otro repo.
