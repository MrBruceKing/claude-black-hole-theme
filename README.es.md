<div align="center">

# Black Hole Theme

**Un agujero negro vivo detrás de la aplicación de escritorio de Claude. Lee lo que hace Claude (si trabaja, si te espera, qué modelo usa, cuánto te queda de límite) y lo convierte en gravedad y luz. Los subagentes lo orbitan, los errores disparan chorros y puedes lanzarle planetas y estrellas.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.3.0-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#performance)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | **Español** | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

**[▶ Pruébalo en el navegador](https://mrbruceking.github.io/claude-black-hole-theme/web/)**: la misma escena en una página web, con botones para simular que Claude trabaja.

![Claude trabajando frente al agujero negro: las llamadas a herramientas caen al disco mientras los subagentes orbitan](docs/preview.webp)

</div>

Si Gargantúa, de *Interstellar*, se te quedó grabado, esto es para ti. El agujero negro vive detrás de tu conversación y te cuenta en silencio qué está haciendo Claude: gira más rápido mientras trabaja, brilla en ámbar cuando te necesita y mantiene a tus subagentes en órbita. Deja el puntero sobre el disco y el tiempo se ralentiza, un poco como en el planeta de Miller.

> Una versión ampliada y más completa de [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). La misma idea, un agujero negro frente al que trabajas, pero desarrollada: más física real (la sombra en forma de D de un agujero en rotación, el arrastre del espacio-tiempo, el anillo de fotones, la disrupción por marea, puntos calientes, chorros, el corrimiento al rojo gravitacional en el horizonte), y cada efecto responde a lo que Claude está haciendo. No hay botones que aprender: todo vive en el fondo, la línea de estado y el menú de altavoz de la propia aplicación.

## Características

### Te muestra lo que hace Claude

| | |
|---|---|
| ⚙️ **Trabajando o en espera** | El disco gira rápido mientras Claude está ocupado y se vuelve una lenta deriva cuando te espera. |
| 🔥 **Cuanto más piensa, más arde** | A partir de los 30 segundos de un turno, el disco interior se calienta; tras cinco minutos brilla en blanco azulado. |
| 🎨 **Llamadas a herramientas en color** | Cada llamada a una herramienta envía un grumo de materia en espiral desde el borde, coloreado según su tipo: shell azul, escritura de archivos naranja, web verde, lectura gris, mensajes salientes rojo, delegación morado. El anillo de fotones destella cuando cae. |
| ✋ **Te llama cuando te necesita** | Mientras una solicitud de permiso o una pregunta espera tu respuesta, el disco se atenúa, un cálido resplandor ámbar palpita alrededor del anillo de fotones y un segundo anillo más tenue se enciende justo por fuera. Al volver a tu mesa, lo ves de un vistazo. |
| 🧠 **Medidor de contexto sin números** | El halo crece a medida que se llena el contexto. Desde el 85% se vuelve rojo; desde el 90% palpita despacio, una invitación a compactar. |
| ⛽ **Tu límite de 5 horas es su combustible** | Cuanto más límite usas, más fino y tenue se vuelve el disco. Casi vacío, solo quedan los destellos más brillantes. |
| 🌈 **Cada modelo tiene su luz** | Opus arde en blanco dorado, Sonnet en verde jade, Haiku en azul frío, Fable en rosa violáceo. Cambia de modelo y el disco cambia de color lentamente. |
| 🕳️ **Los subagentes orbitan como pequeños agujeros negros** | Cada subagente en ejecución (hasta tres) rodea el agujero grande con su propio anillo de fotones y lente gravitacional. Al terminar, cae en espiral durante dos segundos, el anillo estalla, el halo se enciende y se propaga una onda gravitacional. |
| ⚠️ **Los errores disparan chorros** | Un turno que termina en error lanza dos chorros blanco azulados desde los polos. |
| 🗜️ **La compactación colapsa y rebota** | El agujero se encoge y devora su propio disco en menos de un segundo, luego rebota en un destello: una onda de choque ondula la luz de las estrellas hacia fuera y el disco vuelve a crecer desde dentro, más brillante que antes. |
| 📈 **Crece con la sesión** | Hasta un 25% más grande con 400 llamadas a herramientas. Una sesión nueva vuelve a empezar pequeña. |
| ✴️ **La caché fría se convierte en estrella de neutrones** | Una hora después de la última respuesta de Claude, la caché del prompt ha caducado: el agujero colapsa en una estrella de neutrones con haces de púlsar que barren el espacio. Envía un mensaje y vuelve a ser un agujero negro. |
| 🌀 **Cuanto más ocupado está, más rápido gira** | Los agujeros negros reales giran, y este también. Mientras Claude trabaja gira más rápido: la sombra se aplana en forma de D por un lado, como en un agujero negro en rotación (de Kerr), la luz de las estrellas se ve arrastrada a su alrededor y el borde interior del disco se acerca, dejando solo finos hilos cayendo por el hueco. |
| 💫 **Cada mensaje deja un punto caliente** | Cada mensaje que envías añade un punto brillante que orbita justo por fuera del borde interior del disco, como las llamaradas observadas alrededor de Sagitario A*. Se apaga al cabo de unos minutos; hasta tres a la vez. |
| 🔆 **A plena potencia se vuelve un cuásar** | Unas ocho llamadas a herramientas seguidas y el disco se inflama, dos largos chorros dorados salen disparados y todo alrededor se ilumina durante unos segundos. |
| 🌟 **Los hitos dejan una supernova** | En los turnos 5, 15, 50 y 100, una estrella lejana explota y deja una pequeña nebulosa que permanece el resto de la sesión. |

### Para jugar

| | |
|---|---|
| 🪐 **Lanza planetas** | Mantén pulsado sobre el fondo vacío: aparece un planeta bajo el cursor. Suéltalo con suavidad y la gravedad real lo hace dar unas vueltas en una espiral cada vez más cerrada, estirado y enrojecido por las mareas. **Lánzalo rápido y saldrá disparado en una honda gravitacional.** Hasta tres a la vez, cada uno con un tenue rastro; se atraen entre sí, y los agujeros de los subagentes también tiran de ellos. Nunca se ve nada cruzar el horizonte: un planeta que cae se frena, se enrojece y se desvanece en el borde, tal como lo vería un observador lejano. |
| ⭐ **Lanza una estrella** | Doble clic: una estrella cae, se desgarra en un chorro incandescente a menos de tres radios, se enrolla y es engullida en un destello de disrupción de marea. |
| ⏳ **Dilatación del tiempo** | Pasa el cursor sobre el disco y el tiempo se ralentiza allí: gira más despacio y se enrojece alrededor del puntero. Un clic envía una onda gravitacional. |
| 💥 **Huevo de Pascua** | Aliméntalo con tres planetas en quince segundos. |

### Ambiente

| | |
|---|---|
| ☄️ **Cometas** | Cada medio minuto aproximadamente cruza la pantalla un cometa, con la trayectoria curvada por el agujero y la cola apuntando en sentido contrario. |
| 🌗 **Eclipse de la compañera** | Una estrella compañera da una vuelta cada dos minutos. Detrás del agujero se curva en arcos, y en un anillo completo cuando se alinea. |
| 🎵 **Sonido espacial** | Un zumbido grave (con una capa una octava más alta para que también se oiga en altavoces de portátil) y algún tintineo de luz estelar. Un lento motivo de órgano cuando Claude termina (E B A, descendiendo a reposo) o te pregunta algo (B E, ascendente), y un tono descendente con una campana profunda cuando se compacta el contexto. Todo desde el **menú de altavoz de la barra de título de la aplicación** (Bajo / Medio / Alto, además de un interruptor independiente para el zumbido). |
| 📊 **Línea de estado** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`: tu equipo, el límite de 5 horas restante, el tamaño del contexto y un cronómetro del turno que se convierte en la cuenta atrás de la caché (aviso emergente a 5 minutos del final). |

### La línea de estado

Bajo el cuadro de texto, cuatro lecturas de un vistazo: qué equipo, cuánto queda del límite de 5 horas, el tamaño del contexto y el cronómetro del turno, que pasa a ser la cuenta atrás de la caché cuando Claude responde.

![La línea de estado bajo el cuadro de texto, con cada campo explicado](docs/status-line.jpg)

### Escúchalo

Activa el sonido. El tema suena por el propio menú de altavoz de la app: un zumbido grave mientras trabajas, alguna campanilla estelar y un motivo de órgano cuando Claude termina.

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

La [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/) tiene el mismo sonido tras su botón 🔊.

## Galería: qué provoca qué

Capturas de la [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Los efectos del puntero (la luz de las estrellas curvándose alrededor del cursor, el tiempo que se ralentiza en el disco, la onda gravitacional al hacer clic) solo se ven en movimiento.

<table>
<tr><td width="50%" valign="top"><img src="docs/models.jpg" alt="Cada modelo tiene su propia luz" width="100%"><br><b>Cada modelo tiene su propia luz</b><br><sub>Opus blanco dorado, Sonnet verde jade, Haiku azul frío, Fable rosa violeta</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="Subagente terminado" width="100%"><br><b>Subagente terminado</b><br><sub>Al terminar cae en espiral y el halo destella</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="Compactación" width="100%"><br><b>Compactación</b><br><sub>Se compacta el contexto: el disco es tragado y vuelve a crecer</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.jpg" alt="Contexto casi lleno" width="100%"><br><b>Contexto casi lleno</b><br><sub>Rojo desde el 85% del límite, late desde el 90%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="Cuásar" width="100%"><br><b>Cuásar</b><br><sub>Unas 8 llamadas a herramientas seguidas: chorros dorados</sub></td><td width="50%" valign="top"><img src="docs/gallery/fuel-low.jpg" alt="Poco combustible" width="100%"><br><b>Poco combustible</b><br><sub>Queda poco del límite de 5 h: disco fino y tenue</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/neutron.jpg" alt="Estrella de neutrones" width="100%"><br><b>Estrella de neutrones</b><br><sub>Una hora después de la última respuesta (caché caducada)</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Turnos 5, 15, 50 y 100: queda una nebulosa</sub></td></tr>
</table>

<details>
<summary>Más estados: En la app, Llamada a herramienta, Esperándote, Subagentes, En reposo, Turno largo, disco caliente, Giro, Crecimiento, Error, Planetas, Estrella, Cometa</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/in-the-app.jpg" alt="En la app" width="100%"><br><b>En la app</b><br><sub>Siempre: el fondo detrás de tu conversación</sub></td><td width="50%" valign="top"><img src="docs/gallery/tool-clump.jpg" alt="Llamada a herramienta" width="100%"><br><b>Llamada a herramienta</b><br><sub>Cada llamada; el grumo toma el color del tipo (verde = web)</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/waiting.jpg" alt="Esperándote" width="100%"><br><b>Esperándote</b><br><sub>Un permiso o una pregunta abiertos: el anillo respira</sub></td><td width="50%" valign="top"><img src="docs/gallery/subagents.jpg" alt="Subagentes" width="100%"><br><b>Subagentes</b><br><sub>Cada subagente activo (hasta 3) orbita como un agujero pequeño</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/idle.jpg" alt="En reposo" width="100%"><br><b>En reposo</b><br><sub>Claude te espera: el disco gira despacio</sub></td><td width="50%" valign="top"><img src="docs/gallery/hot.jpg" alt="Turno largo, disco caliente" width="100%"><br><b>Turno largo, disco caliente</b><br><sub>Un turno de más de 30 s; blanco azulado a los 5 min</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/spin.jpg" alt="Giro" width="100%"><br><b>Giro</b><br><sub>Claude trabajando: la sombra se aplana en una D y el borde interior se acerca</sub></td><td width="50%" valign="top"><img src="docs/gallery/growth.jpg" alt="Crecimiento" width="100%"><br><b>Crecimiento</b><br><sub>Las llamadas suman masa: +25% a las 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="Error" width="100%"><br><b>Error</b><br><sub>Un turno termina en error: chorros desde los polos</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="Planetas" width="100%"><br><b>Planetas</b><br><sub>Tú: mantén pulsado y suelta o lanza</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="Estrella" width="100%"><br><b>Estrella</b><br><sub>Tú: doble clic; las mareas la desgarran</sub></td><td width="50%" valign="top"><img src="docs/gallery/comet.webp" alt="Cometa" width="100%"><br><b>Cometa</b><br><sub>Cada medio minuto más o menos, curvado por el agujero</sub></td></tr>
</table>

</details>

## Cómo funciona

```
hooks/register.tsx          theme, sound, status line; events → eight numbers for the shader
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, three passes
  pass 1  buffer (24×1)       disk phase and speed, turn length, neutron-star blend, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (240×150)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back → arcs → photon ring → trails → planets, star, comet
                              → horizon / neutron star → jets → disk front → subagent holes → tone map
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Los cuerpos vuelan con gravedad real.** Las posiciones y velocidades viven en el búfer y se integran en cada fotograma: dos subpasos de Euler semiimplícito, una atracción 1/r² suavizada del agujero principal y de cada agujero de subagente, y un poco de rozamiento para que las órbitas lentas decaigan en espiral.
- **Ocho números es el límite** que un shader puede recibir de su mod, así que varias señales se empaquetan en una y se desempaquetan en la GPU.
- **La lente gravitacional** es una deflexión analítica de masa puntual, no una integración de geodésicas. La estrella compañera se dibuja en la coordenada deformada por la lente, de modo que sus arcos y el anillo de Einstein salen gratis de la misma fórmula.
- **La rotación del disco** es kepleriana, con dos capas de textura que se funden entre sí, por lo que nunca se enrolla en anillos finos, ni siquiera tras horas.
- **El sonido son números, no archivos.** El zumbido y el motivo se declaran en el tema, así que la aplicación los sintetiza y su propio menú de altavoz los controla.

## Rendimiento

`claude plugin validate`: **funciona en cualquier GPU a 30 fps**. Con Reducir movimiento activado, en móvil o en una GPU demasiado lenta, la aplicación muestra en su lugar la imagen estática correspondiente.

## Comparación con el original

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| Trayectoria de la luz | Trazado de rayos en el espaciotiempo de Schwarzschild | Lente analítica |
| Vistas | Cinco vistas de cámara, en ciclo | Una vista compuesta, más un eclipse de la compañera |
| Modo claro | Negativo fotográfico | Solo oscuro, por diseño |
| Puntero | Dilatación del tiempo; el clic alimenta un flujo | Dilatación del tiempo; el clic envía una onda; **lanza planetas y estrellas** |
| Claude trabajando | Flujos de materia, destellos del anillo | **Velocidad del disco, calor del turno, grumos de herramientas en color** |
| Esperándote | Nada | **Anillo de fotones que respira** |
| Modelo / límites | Nada | **Color del disco según el modelo; el disco se afina al agotarse el límite de 5 horas** |
| Subagentes | Nada | **Pequeños agujeros negros en órbita, que se fusionan al terminar** |
| Errores / compactación | Nada | **Chorros polares / disco engullido y regenerado** |
| Caché fría | Escena con corrimiento al rojo | **Colapsa en una estrella de neutrones** |
| Sonido | Nada | **Zumbido espacial y motivo de órgano desde el menú de altavoz de la aplicación** |
| Línea de estado | Nada | **Equipo · límite de 5h · contexto · cuenta atrás de la caché** |

El original traza cada rayo de luz con exactitud en el espacio-tiempo de Schwarzschild y ofrece cinco vistas de cámara; para eso, usa el original. Este mantiene una sola vista compuesta y va a lo ancho: más fenómenos físicos y una escena que cambia con cada estado de tu sesión.

## Instalación

Requisitos: Claude Code 2.1.287 o posterior (pestaña Code de la aplicación de escritorio, o CLI) y una GPU capaz de ejecutar shaders de tema.

**Aplicación de escritorio**: haz clic en **+** junto al cuadro de texto → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. Cierra la aplicación y vuelve a abrirla.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

El tema se aplica solo al inicio de cada sesión; `/blackhole` lo vuelve a aplicar. Para el sonido, haz clic en el altavoz de la barra de título.

Es un plugin normal de Claude Code y no modifica la app. Elige otro tema para desactivarlo, o elimínalo con `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>¿Lo instalaste pero no ves ningún agujero negro?</summary>

- Comprueba la versión: `claude --version` debe ser 2.1.287 o posterior.
- El fondo aparece en la pestaña **Code** de la aplicación de escritorio, no en la pestaña de chat ni en la terminal.
- Con **Reducir movimiento** activado en los ajustes del sistema, o en una GPU que no dé abasto, la aplicación muestra una imagen fija en su lugar.
- Cierra y vuelve a abrir la aplicación tras instalarlo, y escribe `/blackhole` para volver a aplicar el tema.
- ¿Sin sonido? Haz clic en el altavoz de la barra de título; el tema permanece en silencio hasta que lo activas ahí.

</details>

**Privacidad**: todo se ejecuta en tu equipo y el plugin no realiza ninguna petición de red. Solo ve señales de eventos (nombres y recuentos de herramientas, el modelo, tamaño y límites del contexto), nunca tus prompts, tus archivos ni las respuestas de Claude.

**Aviso legal**: es un plugin personal y no oficial. No está creado, avalado ni soportado por Anthropic.

## Ajustes

Se preguntan al instalar y se pueden cambiar en cualquier momento con `/config`:

| Ajuste | Valor por defecto | Qué hace |
|---|---|---|
| Límite de contexto | 400,000 | Tamaño de contexto considerado lleno (tamaño del halo, rojo desde el 85%) |
| Cometas | activado | Un cometa cada medio minuto aproximadamente |
| Eclipse de la compañera | activado | La estrella compañera y sus arcos lenteados |
| Rastros de planetas | activado | Tenues rastros tras los planetas en vuelo |
| Línea de estado | activado | La línea bajo el cuadro de texto |
| Merge chirp | desactivado | Un breve pitido ascendente cuando se fusiona el agujero de un subagente. Suena por el altavoz del sistema, fuera del menú de altavoz de la aplicación |

## Hoja de ruta

- [ ] Planetas que chocan entre sí
- [ ] Elegir el límite de contexto por modelo
- [ ] Comentarios en inglés en todo el shader

## Créditos

- Concepto, y la idea de un medidor de contexto alrededor de la sombra: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) (MIT).
- Referencias visuales: representaciones científicas públicas de discos de acreción finos alrededor de un agujero negro de Schwarzschild.
- `hooks/make-colors.js` procede del kit de plugin-authoring de Claude Code.
- Todo lo demás en este repositorio es original.
- Hecho con Claude (Anthropic) y Gemini (Google). Gemini escribió borradores de parte de los efectos de rotación, arrastre y compactación, y revisó el shader.
- La marca de agua y la vista previa social usan [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), una tipografía de código abierto (SIL OFL 1.1) encargada por la [Agencia Espacial de Taiwán](https://www.tasa.org.tw/en-US) y diseñada por [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection). Gratis en Google Fonts y perfecta para cualquier cosa espacial.

## Licencia

[MIT](LICENSE)
