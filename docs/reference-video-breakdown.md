# Análisis del video de referencia

**Importante:** este video (inmobiliaria en Culiacán) lo hizo un/a compañero/a de trabajo de
la tía y **no es, ni será, cliente nuestro**. Se usa únicamente como referencia de **nivel de
ejecución** (qué tan pulida se ve la animación, cómo se sincronizan narración/música/efectos)
— **no como plantilla estructural**. Este ejemplo específico es un listicle de 5 puntos
porque así decidió contar su mensaje ese negocio; el pipeline en general construye la
estructura que pida cada cliente real (testimonio, antes/después, anuncio, showcase, lo que
sea), no siempre este formato.

Análisis hecho cuadro por cuadro (45 seg, vertical 720x1280 en el original — nosotros
trabajamos a 1080x1920) + transcripción completa del audio.

## Estructura (formato "5 razones" / listicle)

| Tiempo | Escena | Contenido |
|---|---|---|
| 0:00–0:06 | Hook | Pregunta directa sobre foto real del negocio + botones de ícono con las opciones principales |
| 0:06–0:10 | Transición | "Antes de elegir X, revisa [N] cosas" — plantea el listado |
| 0:10–0:12 | Punto 1 | Numeral 3D grande + texto + imagen de apoyo |
| 0:12–0:19 | Punto 2 | Mismo patrón — foto de equipo real |
| 0:19–0:24 | Punto 3 | Mismo patrón — gráfico de alcance/publicidad |
| 0:24–0:30 | Punto 4 | Mismo patrón — documentos/legal/privacidad |
| 0:30–0:36 | Punto 5 | Mismo patrón — reseñas reales flotando + estrellas grandes |
| 0:36–0:45 | Cierre | Catálogo de servicios → logo del negocio real → CTA de WhatsApp → logo + tagline final |

**Indicador de progreso:** una barra de 5 estrellas en la esquina superior derecha que se va
llenando una por una conforme avanza cada punto del listado — funciona como barra de progreso
disfrazada de calificación. Detalle replicable sin copiar la marca.

**Ritmo de edición:** cortes/beats de animación cada 1-3 segundos durante todo el video (nunca
hay un plano estático por más de ~3s) — esto es lo que lo hace "enganchador" para redes.

## Guía visual
- **Formato:** vertical 9:16, 30fps
- **Paleta:** fondo azul marino con degradado/glow, acento dorado/amarillo, texto blanco
- **Tipografía:** sans-serif condensada en mayúsculas, con bisel/sombra 3D en los numerales y
  titulares
- **Logo:** fijo en esquina superior izquierda durante todo el video
- **Íconos:** insignias cuadradas redondeadas en dorado con ícono simple adentro
- **Fotos reales:** se integran directo (local del negocio, equipo), no solo gráficos

## Guion / narración (transcrito del audio original, solo como referencia de ritmo y estructura
— **nunca reusar este texto**, cada cliente necesita su propio guion con sus propios datos)

> ¿Vas a comprar, vender o rentar en Culiacán? Antes de elegir inmobiliaria, revisa cinco
> cosas. Uno: una oficina que puedas visitar. [...]. Dos: un equipo, no un asesor solo. [...].
> Tres: que invierta en publicidad. [...]. Cuatro: respaldo legal. [...]. Y cinco: reseñas
> reales. [...]. Visítanos o manda "info" al WhatsApp en pantalla.

- **Ritmo de narración:** ~167 palabras por minuto (ritmo de locución comercial profesional,
  ni lento ni apresurado)
- **Cobertura:** la voz narra desde el segundo 0.1 hasta el 43.8 de un video de ~45s — es
  decir, hay narración casi todo el tiempo, no son frases sueltas
- **Música:** cama musical instrumental continua de fondo, con golpes/acentos que coinciden
  con cada corte de escena (no hay silencios salvo el fade final)
- El texto en pantalla **no es subtítulo literal** de la narración — es una versión resumida
  en palabras clave (ej. narración dice "una oficina que puedas visitar", pantalla dice solo
  "UNA OFICINA"). Esto es intencional: mantiene el texto legible en 1-2 segundos por corte.

## Plan de audio para nuestros videos
1. **Narración:** generada con ElevenLabs (MCP ya conectado) a partir del guion real
   aprobado por el cliente — apuntar a ~160-170 palabras por minuto para un ritmo similar
2. **Música de fondo:** **no intentar sintetizar música completa por código** — suena barato
   y es muchísimo trabajo para un resultado peor. En vez de eso, usar una pista de música
   libre con licencia comercial (ver lista de abajo), puesta de fondo a bajo volumen bajo la
   narración
3. **Efectos de sonido puntuales (whoosh, pop, ding):** estos sí son prácticos de conseguir
   gratis y sí vale la pena tener una pequeña librería local en `audio/efectos/`, uno por
   cada corte de escena importante
4. Todo el audio final se mezcla y sincroniza dentro de Remotion (`<Audio>`, `<Sequence>`) —
   no hace falta un editor de audio aparte
