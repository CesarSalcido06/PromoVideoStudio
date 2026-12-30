# Instalar en Windows (para la compu de la tía)

Esta guía es para dejar este asistente funcionando en una computadora con Windows. Los
primeros pasos (1-4) normalmente los hace Cesar una sola vez al configurar la compu. Después
de eso, usar el asistente es solo abrir un archivo con doble clic.

## 1. Instalar Node.js
Descargar e instalar la versión **LTS** desde https://nodejs.org (siguiente, siguiente,
siguiente — no hay que cambiar ninguna opción).

## 2. Instalar Claude Code
Abrir **PowerShell** y pegar:
```powershell
irm https://claude.ai/install.ps1 | iex
```
Requiere una suscripción de pago de Claude (propia de esta compu, no se puede compartir la
de Cesar). Verificar que quedó instalado cerrando y abriendo PowerShell de nuevo y corriendo:
```powershell
claude --version
```

## 3. Instalar `uv` (necesario para la voz de ElevenLabs)
En PowerShell:
```powershell
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```
Cerrar y abrir PowerShell de nuevo después de instalar.

## 4. Copiar el proyecto a esta compu
Cesar clona el repositorio (es privado, así que esto lo hace él con su propia cuenta de
GitHub) o copia la carpeta completa por USB/AirDrop/etc. Una vez copiada, abrir PowerShell
**dentro de esa carpeta** y correr:
```powershell
npm install
```

## 5. Conectar la voz de ElevenLabs con la cuenta de la tía
La tía necesita su propia cuenta de ElevenLabs (ver `audio` y `CLAUDE.md` para contexto, o
simplemente crear una en https://elevenlabs.io y sacar la API key en Settings → API Keys).

Con la key en mano, en PowerShell dentro de la carpeta del proyecto:
```powershell
claude mcp add ElevenLabs --scope user -e ELEVENLABS_API_KEY=<la-key-de-la-tia> -- uvx elevenlabs-mcp
```
(En Windows, a diferencia de Mac, no hace falta la ruta completa a `uvx` — con que PowerShell
se haya reabierto después del paso 3 ya lo encuentra solo.)

Verificar con:
```powershell
claude mcp list
```
Debe decir `ElevenLabs ... ✔ Connected`.

## 6. Listo — uso diario
De aquí en adelante, la tía solo necesita:
1. Poner el material del negocio en `material/<nombre-negocio>/` (ver `material/LEEME.md`)
2. Doble clic en **`Abrir Asistente de Videos.bat`**
3. Escribir qué video necesita

## Nota sobre una config que puede no aplicar en Windows
`remotion.config.ts` tiene una línea (`Config.setChromeMode("chrome-for-testing")`) que
arregla un bug específico de macOS (el renderizador propio de Remotion crasheaba). Es
probable que en Windows no haga falta, pero no debería causar ningún problema dejarla. Si
algún render falla en Windows con un error relacionado a Chrome/GPU, esa línea es el primer
lugar para revisar.
