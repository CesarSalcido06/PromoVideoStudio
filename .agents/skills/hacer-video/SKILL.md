---
name: hacer-video
description: Use this skill whenever the user wants to create a promotional/social video for a business (a client, their own business, or a family member's). Triggers on requests like "hazme un video", "necesito un video promocional", "arma un video para [negocio]", or when someone pastes business material (photos, logo, links, reference video) expecting a finished video out of it.
---

# Hacer video promocional

Flujo guiado para producir un video promocional vertical a partir de material que entrega
el cliente. No saltarse pasos: un guion no aprobado nunca debe convertirse en video.

## Paso 1 — Intake
Primero revisar si ya existe `material/<nombre-negocio>/` con un `info.md` rellenado — si sí,
leerlo de ahí en vez de volver a preguntar todo por chat. Si no existe o falta algo, preguntar:

1. **Objetivo y público** — qué se promociona y a quién
2. **Duración y formato** — si no dicen nada, asumir 30-45 seg, vertical 1080x1920
3. **Gancho de apertura** — cómo debe enganchar en los primeros 2-3 segundos
4. **Elementos obligatorios** — qué sí o sí debe salir (ofertas, nombre, ubicación, teléfono, etc.)
5. **Cierre / CTA** — cómo termina (ej. "mándanos mensaje por WhatsApp")
6. **Estilo, colores y qué NO quieren**

También pedir el material crudo (fotos, logo, videos) si no está ya en
`material/<nombre-negocio>/fotos|videos|logo/`, y si tienen un video de referencia que les
guste (úsalo como referencia de estructura/ritmo, no lo copies literal — ver
`docs/reference-video-breakdown.md` como ejemplo de cómo se analiza un video de referencia).

**Regla de oro: nunca inventar datos.** Nombres, precios, direcciones, teléfonos, cifras,
testimonios — todo debe venir del material entregado. Si falta algo necesario para el guion,
preguntar en vez de rellenar con algo plausible.

## Paso 2 — Guion primero
Escribe el guion (texto en pantalla + narración) y muéstraselo al usuario para que lo apruebe
**antes** de tocar Remotion o generar audio. Esto evita rehacer video completo por un cambio
de texto.

## Paso 3 — Construir
Una vez aprobado el guion:
- Composición Remotion (ver skills `remotion-elements`, `remotion-interactivity`,
  `remotion-multimedia`, `remotion-maps` en este proyecto según lo que necesite la escena)
- Narración vía ElevenLabs (MCP si sus tools ya cargaron en la sesión; si no, API REST directa
  con la key de `.env` — ver `CLAUDE.md`)
- Música de fondo: elegir una pista ya existente en `audio/musica/` (si está vacía, avisar al
  usuario y seguir `audio/musica/LEEME.md`) — nunca intentar sintetizar música completa por
  código
- Efectos puntuales de `audio/efectos/` en los cortes de escena
- Íconos: `@phosphor-icons/react` (ya instalado). Tipografía: `@remotion/google-fonts`
- Ver `CLAUDE.md` del proyecto para la guía de estilo base

## Paso 4 — Revisión y entrega
Renderizar a `out/<nombre-negocio>/video.mp4`, mostrar al usuario, aplicar cambios pedidos.
Entregar al final: el MP4 y el texto/caption listo para publicar.
