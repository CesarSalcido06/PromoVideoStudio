# Promo Video Automation — CLAUDE.md

## Qué es esto
Proyecto Remotion para generar videos promocionales verticales (redes sociales) a partir de
material que el cliente proporciona. Claude Code escribe las composiciones React/Remotion,
genera la narración con el MCP de ElevenLabs, y renderiza el MP4 final.

## Regla de oro
**Nunca inventar datos.** Nombres, precios, direcciones, teléfonos, testimonios, estadísticas:
todo debe venir literalmente del material que el cliente entregó (texto, fotos, links, video
de referencia). Si falta un dato necesario para el guion, preguntar — no rellenar con algo
plausible.

## Checklist de intake (pedir esto antes de escribir el guion)
1. Objetivo y público — qué se promociona y a quién
2. Duración y formato — default: 30-45 seg, vertical 1080x1920
3. Gancho de apertura — cómo debe enganchar en los primeros 2-3 segundos
4. Elementos obligatorios — qué sí o sí debe aparecer (ofertas, nombres, ubicación, etc.)
5. Cierre / CTA — cómo termina (ej. "mándanos mensaje por WhatsApp")
6. Estilo, colores y qué NO quieren

## Flujo de trabajo
1. El material del cliente vive en `material/<nombre-negocio>/` (fotos, videos, logo,
   `info.md` con el intake ya rellenado por el cliente — ver `material/LEEME.md`)
2. Escribir el guion primero y que el cliente lo apruebe antes de tocar código/video
3. Construir el video (composición Remotion + voz ElevenLabs + música de `audio/musica/` +
   efectos de `audio/efectos/`)
4. Enviar para revisión, aplicar cambios
5. Entregar el MP4 final (queda en `out/<nombre-negocio>/`) + el texto/caption listo para
   publicar

## Estructura del proyecto
```
material/<negocio>/      ← fotos, videos, logo, info.md de cada cliente (uno por carpeta)
audio/musica/            ← 3-5 pistas de fondo reutilizables (ver audio/musica/LEEME.md)
audio/efectos/           ← whoosh/pop/ding reutilizables (ver audio/efectos/LEEME.md)
docs/reference-video-breakdown.md  ← análisis cuadro por cuadro del video de referencia
src/                     ← composiciones Remotion
out/<negocio>/           ← MP4 final de cada video
```

## Esto NO es una fábrica de un solo tipo de video
Este pipeline produce **cualquier video promocional vertical que el cliente pida** —
testimonio, antes/después, anuncio de evento, showcase de producto, listicle de razones,
lo que sea. La estructura de cada video sale del intake de ESE cliente (paso 1 del skill
`/hacer-video`), nunca de una plantilla fija. No asumir "formato de 5 razones" ni ningún
otro formato por default — preguntar o deducir del material qué estructura narrativa sirve
mejor a lo que el cliente quiere contar.

## Guía de calidad de referencia
`docs/reference-video-breakdown.md` es el análisis cuadro por cuadro de **un solo ejemplo**
(el video de un compañero de trabajo de la tía — no es cliente nuestro). Sirve para entender
**nivel de ejecución**, no como plantilla estructural:

- Qué tan pulida debe verse la animación (timing, 3D/bisel en texto, transiciones cada 1-3s)
- Cómo se integran fotos reales con gráficos
- Cómo se sincroniza narración + música + efectos
- Paleta/tipografía/íconos como UN ejemplo de sistema visual coherente — cada cliente real
  normalmente trae su propia marca y colores, que mandan sobre este ejemplo

Ese video específico resulta ser un listicle de 5 puntos con barra de estrellas de progreso
— eso es la forma que **ese** cliente de ejemplo eligió para contar su mensaje, no es "la
forma" en la que este pipeline hace videos.

## Librerías ya instaladas (gratis, uso comercial permitido, sin atribución)
- **Tipografía:** `@remotion/google-fonts` — `import {loadFont} from '@remotion/google-fonts/Anton'`
  (o Bebas Neue / Archivo Black para look condensado en mayúsculas). Docs:
  https://www.remotion.dev/docs/google-fonts/
- **Íconos:** `@phosphor-icons/react` (MIT, sin atribución) —
  `import {Key, Tag, FileText} from '@phosphor-icons/react'`
- **Fotos/video de stock** (si al cliente le falta material): API de Pexels o Pixabay, ambas
  gratis y de uso comercial sin atribución obligatoria. Pixabay sigue emitiendo API keys
  nuevas; Pexels pausó la emisión de keys nuevas — usar Pixabay si hace falta una cuenta hoy.
- **Música de fondo:** ver `audio/musica/LEEME.md` (Pixabay Music / Mixkit)
- **Efectos de sonido:** ver `audio/efectos/LEEME.md` (Mixkit / Pixabay)

## Voz (ElevenLabs)
El servidor MCP `ElevenLabs` ya está configurado en Claude Code (ver `claude mcp list`), con
key válida en `.env`. Nota: un MCP agregado a mitad de sesión no carga sus tools hasta
reiniciar Claude Code — si las tools no aparecen, probar la API REST directa con la key de
`.env` (`https://api.elevenlabs.io/v1/text-to-speech/{voice_id}`) o reiniciar la sesión.
Apuntar a ~160-170 palabras por minuto (ritmo del video de referencia). Usarlo solo para
narrar el guion ya aprobado por el cliente, nunca para inventar texto nuevo.

## Render
```
npx remotion render <composition-id> out/<negocio>/video.mp4
```
`remotion.config.ts` already forces `chrome-for-testing` mode — necessary because Remotion's
own bundled headless-shell crashes on this Mac's macOS version (GPU process aborts with
"icudtl.dat not found in bundle" on every render). Don't remove that config line.

## Licencia Remotion
Remotion es gratis para equipos de hasta 3 personas. Si el negocio del cliente crece o usa
esto a escala, revisar https://www.remotion.dev/docs/license/pricing antes de seguir.
