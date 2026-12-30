# TODO — Marketing AI video setup

## Hecho
- [x] Proyecto Remotion en `~/Desktop/PromoVideoStudio` (renombrado — ya no lleva el nombre
      de la inmobiliaria del video de referencia, esa empresa no tiene relación con nosotros)
- [x] ElevenLabs: cuenta creada, key real conectada y probada con un clip de prueba real
- [x] Fuentes (`@remotion/google-fonts`) e íconos (`@phosphor-icons/react`) instalados
- [x] Carpetas `material/`, `audio/musica/`, `audio/efectos/` con instrucciones (LEEME.md)
      para que la tía solo arrastre archivos, sin tocar código
- [x] `docs/reference-video-breakdown.md` — análisis completo del video de referencia
      (estructura, guion transcrito, timing, plan de audio)
- [x] Lanzador de doble clic: `Abrir Asistente de Videos.command`
- [x] Investigación de recursos gratis de uso comercial confirmada (ver CLAUDE.md): fuentes,
      íconos, música, efectos, stock de fotos/video

## Pendiente

### 1. Música y efectos reales en las carpetas
Las carpetas `audio/musica/` y `audio/efectos/` están vacías — hay que descargar 3-5 pistas
y algunos efectos (links y qué buscar ya están en los `LEEME.md` de cada carpeta). Una sola
vez, no por cada cliente.

### 2. Primer video real
Necesitamos un negocio real (el tuyo, el de tu tía, o uno de prueba) con material real para
correr todo el flujo de punta a punta por primera vez y confirmar que el pipeline completo
funciona (guion → narración → render → MP4).

### 3. Remotion — licencia
Gratis hasta 3 personas en el equipo. Si el negocio crece o se usa para varios clientes a
escala, revisar https://www.remotion.dev/docs/license/pricing antes de seguir.

### 4. Para la compu de tu tía
- Ella necesita su propia cuenta/suscripción de Claude Code (no se puede compartir la tuya)
- Su propia cuenta de ElevenLabs (o decidir si comparten una sola cuenta de negocio —
  revisar límites de créditos si es así)
- Empaquetar todo esto (carpetas, skill, lanzador) como algo que se copie a su compu de una
  sola vez, sin que ella tenga que instalar/configurar nada manualmente
