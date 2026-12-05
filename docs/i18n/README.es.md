<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>No entres dócilmente en esa buena noche<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Un plugin de Claude Code que pone un agujero negro vivo, inspirado en Interstellar, detrás de la aplicación de escritorio de Claude. Lee lo que hace Claude (si trabaja, si te espera, qué modelo usa, cuánto te queda de límite) y lo convierte en gravedad y luz. Los subagentes lo orbitan, los errores disparan chorros y puedes lanzarle planetas y estrellas.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#rendimiento)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | **Español** | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Pruébalo en el navegador" width="520"></a>

La misma escena en una página web, con botones para simular que Claude trabaja.

[![Claude trabajando frente al agujero negro: las llamadas a herramientas caen al disco mientras los subagentes orbitan](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

Si Gargantúa, de *Interstellar*, se te quedó grabado, esto es para ti. Deja el puntero sobre el disco y el tiempo se ralentiza, un poco como en el planeta de Miller.

> Una versión ampliada y más completa de [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). La misma idea, un agujero negro frente al que trabajas, pero desarrollada: más física real (la sombra en forma de D de un agujero en rotación, el arrastre del espacio-tiempo, el anillo de fotones, la disrupción por marea, puntos calientes, chorros, el corrimiento al rojo gravitacional en el horizonte), y cada efecto responde a lo que Claude está haciendo. No hay botones que aprender: todo vive en el fondo, la línea de estado, el menú de altavoz de la propia aplicación y un menú de clic derecho para el sonido.

## La línea de estado

Bajo el cuadro de texto, cuatro lecturas de un vistazo: qué equipo, cuánto queda del límite de 5 horas, el tamaño del contexto y el cronómetro del turno, que pasa a ser la cuenta atrás de la caché cuando Claude responde, con un aviso cuando quedan 5 minutos.

![La línea de estado bajo el cuadro de texto, con cada campo explicado](../../docs/status-line.jpg)

## Escúchalo

Activa el sonido desde el **menú de altavoz de la barra de título de la aplicación** (volumen Bajo / Medio / Alto, además de un interruptor independiente para el ambiente). Luego haz clic derecho en cualquier mensaje, o abre `/config`, para elegir un ambiente y un sonido de finalización:

| Ambience | Lo que oyes |
|---|---|
| **Deep Space** (por defecto) | Un zumbido grave en A con una capa una octava más alta (para que también se oiga en altavoces de portátil), una capa que se aclara y oscurece lentamente, un poco de ruido marrón y una suave campanilla aguda cada 25 segundos aproximadamente, paneada a izquierda o derecha. |
| **Focus** | Ruido marrón en ambos canales con filtros que barren en direcciones opuestas, sobre un tenue A grave. Pura textura: sin melodía, sin campanillas. |
| **432 Hz Resonance** | Un zumbido continuo afinado en A = 432 que sube y baja de intensidad cada 10 segundos aproximadamente, un sutil brillo estéreo y cuencos cantores, golpeados o frotados, en momentos aleatorios. Tres variantes cercanas rotan cada 3 a 5 minutos. |
| **528 Hz Bright** | La misma configuración centrada en 528 Hz (tres variantes que rotan, cuencos aleatorios), más ligera y brillante, con una oscilación más suave y lenta (cada 12 segundos aproximadamente). |

| Done sound | |
|---|---|
| **Classic** (por defecto) | A E A E, una lenta llamada y respuesta de órgano |
| **Falling** | E B A, resolviendo hacia abajo hasta A |

**Otras señales y reposo:** una pregunta o solicitud de permiso sube y queda suspendida (B E); una compactación desciende dos octavas sobre una oleada profunda. Tras una hora de ausencia, el sonido entra en reposo junto con el agujero (dos tonos graves que se mecen lentamente, alguna campanilla de vez en cuando) y vuelve cuando envías un mensaje.

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

Prueba los cuatro ambientes y ambos sonidos de finalización en la [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/): activa 🔊 y aparecerán las opciones.

<details>
<summary>Cómo se hizo el sonido</summary>

- **Hecho para pasar desapercibido.** Sin ritmo, sin sobresaltos, campanillas escasas y suaves. La prueba era si lo notas más cuando se detiene que mientras suena.
- **Una sola paleta, capas independientes.** Los ambientes se construyen en torno a las mismas pocas notas que las señales (A B C D E, con E apareciendo más a menudo), de modo que una señal encaja dentro del ambiente en lugar de superponerse a él. En Deep Space las campanillas suenan una octava o más por encima del motivo de finalización, para que nunca se confundan con que Claude haya terminado. En 432 y 528 los cuencos cantores ignoran el vaivén del zumbido, como un segundo músico en la sala.
- **Nada está grabado.** Cada capa es un puñado de números (onda, notas, volumen, filtro, trémolo, paneo) que la aplicación sintetiza en tiempo real. El plugin no incluye ningún audio de ambiente, y el propio menú de altavoz de la aplicación controla el volumen y el silencio.
- **Afinado de oído.** Unos cincuenta borradores cortos, cada uno escuchado y recortado, hasta que nada en ellos pedía atención.
- **Solo una elección de afinación.** 432 Hz y 528 Hz son referencias de tono alternativas, una más cálida, otra más brillante. Elige la que mejor te suene.

</details>

## Características

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Antes mirábamos al cielo y nos preguntábamos por nuestro lugar entre las estrellas<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Te llama cuando te necesita** | Mientras una solicitud de permiso o una pregunta espera tu respuesta, el disco se atenúa, un cálido resplandor ámbar palpita alrededor del anillo de fotones y un segundo anillo más tenue se enciende justo por fuera. Al volver a tu mesa, lo ves de un vistazo. |
| 🧠 **Medidor de contexto sin números** | El halo crece a medida que se llena el contexto. Desde el 85% se vuelve rojo; desde el 90% palpita despacio, una invitación a compactar. |
| ⛽ **Tu límite de 5 horas es su combustible** | Cuanto más límite usas, más fino y tenue se vuelve el disco. Casi vacío, solo quedan los destellos más brillantes. Cuando se agota el límite de 5 horas o el semanal, el agujero colapsa en una estrella de neutrones con haces de púlsar que barren el espacio hasta que se reinicia. |
| 🕳️ **Los subagentes orbitan como pequeños agujeros negros** | Cada subagente en ejecución (hasta tres) rodea el agujero grande con su propio anillo de fotones y lente gravitacional. Al terminar, cae en espiral durante dos segundos, el anillo estalla, el halo se enciende y se propaga una onda gravitacional. |
| 💤 **La caché fría lo pone a dormir** | Una hora después de la última respuesta de Claude, la caché del prompt ha caducado: el disco se consume hasta quedar en un anillo lento y tenue de brasas, el anillo de fotones apenas respira y el sonido se apaga con él. Envía un mensaje y vuelve a encenderse con un destello. |
| 🪐 **Lanza planetas** | Mantén pulsado sobre el fondo vacío: aparece un planeta bajo el cursor. Suéltalo con suavidad y la gravedad real lo hace dar unas vueltas en una espiral cada vez más cerrada, estirado y enrojecido por las mareas. **Lánzalo rápido y saldrá disparado en una honda gravitacional.** Hasta tres a la vez, cada uno con un tenue rastro; se atraen entre sí, y los agujeros de los subagentes también tiran de ellos. Nunca se ve nada cruzar el horizonte: un planeta que cae se frena, se enrojece y se desvanece en el borde, tal como lo vería un observador lejano. |

<details>
<summary>Los otros 16 efectos</summary>

### Te muestra lo que hace Claude

| | |
|---|---|
| ⚙️ **Trabajando o en espera** | El disco gira rápido mientras Claude está ocupado y se vuelve una lenta deriva cuando te espera. |
| 🔥 **Cuanto más piensa, más arde** | A partir de los 30 segundos de un turno, el disco interior se calienta; tras cinco minutos brilla en blanco azulado. |
| 🎨 **Llamadas a herramientas en color** | Cada llamada a una herramienta envía un grumo de materia en espiral desde el borde, coloreado según su tipo: shell azul, escritura de archivos naranja, web verde, lectura gris, lo que sale hacia fuera rojo (git push, una release, un despliegue, un mensaje enviado), delegación morado. El anillo de fotones destella cuando cae. |
| 🌈 **Cada modelo tiene su luz** | Cuatro niveles, de menor a mayor: Haiku azul frío, Sonnet verde jade, Opus blanco dorado, Fable y superiores (también Mythos) rosa violáceo. Un modelo que no reconoce recibe la luz de Opus. Cambia de modelo y el disco cambia de color lentamente. |
| ⚠️ **Los errores disparan chorros** | Un turno que termina en error lanza dos chorros blanco azulados desde los polos. |
| 🗜️ **La compactación colapsa y rebota** | El agujero se encoge y devora su propio disco en menos de un segundo, luego rebota en un destello: una onda de choque ondula la luz de las estrellas hacia fuera y el disco vuelve a crecer desde dentro, más brillante que antes. |
| 📈 **Crece con la sesión** | Hasta un 25% más grande con 400 llamadas a herramientas. Una sesión nueva vuelve a empezar pequeña. |
| 🌀 **Cuanto más ocupado está, más rápido gira** | Los agujeros negros reales giran, y este también. Mientras Claude trabaja gira más rápido: la sombra se aplana en forma de D por un lado, como en un agujero negro en rotación (de Kerr), la luz de las estrellas se ve arrastrada a su alrededor y el borde interior del disco se acerca, dejando solo finos hilos cayendo por el hueco. |
| 💫 **Cada mensaje deja un punto caliente** | Cada mensaje que envías añade un punto brillante que orbita justo por fuera del borde interior del disco, como las llamaradas observadas alrededor de Sagitario A*. Se apaga al cabo de unos minutos; hasta tres a la vez. |
| 🔆 **A plena potencia se vuelve un cuásar** | Unas ocho llamadas a herramientas seguidas y el disco se inflama, dos largos chorros dorados salen disparados y todo alrededor se ilumina durante unos segundos. |
| 🌟 **Los hitos dejan una supernova** | En los turnos 5, 15, 50 y 100, una estrella lejana explota y deja una nebulosa que permanece el resto de la sesión. Cada una es mayor que la anterior. |

### Para jugar

| | |
|---|---|
| ⭐ **Lanza una estrella** | Doble clic: una estrella cae, se desgarra en un chorro incandescente a menos de tres radios, se enrolla y es engullida en un destello de disrupción de marea. |
| ⏳ **Dilatación del tiempo** | Pasa el cursor sobre el disco y el tiempo se ralentiza allí: gira más despacio y se enrojece alrededor del puntero. Un clic envía una onda gravitacional. |
| 💥 **Huevo de Pascua** | Aliméntalo con tres planetas en quince segundos. |

### Ambiente

| | |
|---|---|
| ☄️ **Cometas** | Cada medio minuto aproximadamente cruza la pantalla un cometa, con la trayectoria curvada por el agujero y la cola apuntando en sentido contrario. |
| 🌗 **Eclipse de la compañera** | Una estrella compañera da una vuelta cada dos minutos. Detrás del agujero se curva en arcos, y en un anillo completo cuando se alinea. |

</details>

## Galería: qué provoca qué

Capturas de la [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Los efectos del puntero (la luz de las estrellas curvándose alrededor del cursor, el tiempo que se ralentiza en el disco, la onda gravitacional al hacer clic) solo se ven en movimiento.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Cada modelo tiene su propia luz" width="100%"><br><b>Cada modelo tiene su propia luz</b><br><sub>De menor a mayor: Haiku azul frío, Sonnet verde jade, Opus blanco dorado, Fable+ rosa violeta</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="Esperándote" width="100%"><br><b>Esperándote</b><br><sub>Un permiso o una pregunta abiertos: el anillo respira</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Compactación" width="100%"><br><b>Compactación</b><br><sub>Se compacta el contexto: el disco es tragado y vuelve a crecer</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Contexto casi lleno" width="100%"><br><b>Contexto casi lleno</b><br><sub>Rojo desde el 85% del límite, late desde el 90%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Agujero en reposo" width="100%"><br><b>Agujero en reposo</b><br><sub>Una hora después de la última respuesta (caché caducada): brasas</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Subagente terminado" width="100%"><br><b>Subagente terminado</b><br><sub>Al terminar cae en espiral y el halo destella</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Cuásar" width="100%"><br><b>Cuásar</b><br><sub>Unas 8 llamadas a herramientas seguidas: chorros dorados</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Turnos 5, 15, 50 y 100: cada nebulosa, mayor que la anterior</sub></td></tr>
</table>

<details>
<summary>Más estados: Llamada a herramienta, Poco combustible, Turno largo, disco caliente, Crecimiento, Error, Planetas, Estrella, Cometa, Estrella de neutrones</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="Llamada a herramienta" width="100%"><br><b>Llamada a herramienta</b><br><sub>Cada llamada; el grumo toma el color del tipo (verde = web)</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="Poco combustible" width="100%"><br><b>Poco combustible</b><br><sub>Queda poco del límite de 5 h: disco fino y tenue</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="Turno largo, disco caliente" width="100%"><br><b>Turno largo, disco caliente</b><br><sub>Un turno de más de 30 s; blanco azulado a los 5 min</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="Crecimiento" width="100%"><br><b>Crecimiento</b><br><sub>Las llamadas suman masa: +25% a las 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Error" width="100%"><br><b>Error</b><br><sub>Un turno termina en error: chorros desde los polos</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planetas" width="100%"><br><b>Planetas</b><br><sub>Tú: mantén pulsado y suelta o lanza</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Estrella" width="100%"><br><b>Estrella</b><br><sub>Tú: doble clic; las mareas la desgarran</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="Cometa" width="100%"><br><b>Cometa</b><br><sub>Cada medio minuto más o menos, curvado por el agujero</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Estrella de neutrones" width="100%"><br><b>Estrella de neutrones</b><br><sub>El límite de 5 horas o el semanal se ha agotado</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## Cómo funciona

No se parchea nada de la aplicación. Todo es la API normal de plugins de Claude Code: un tema con un shader de GPU de siete pasadas, una línea de estado y hooks.

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the four ambience scenes and the dormant one, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, seven passes; only pass 3 touches every pixel
  pass 1  buffer (24×1)       disk phase and speed, turn length, neutron-star and dormant blends, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (480×300)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back → arcs → photon ring → trails → horizon / neutron star
                              → jets → disk front → subagent hole shadows → tone map
  pass 4  shapes (novae)      supernova remnants at turns 5, 15, 50 and 100
  pass 5  shapes (spots)      hot spots, one per message
  pass 6  shapes (bodies)     planets, the star and the comet head
  pass 7  shapes (minis)      rings and halos of the subagent holes
  passes 4–7 draw only small squares around what they show, which is why it runs on any GPU
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Los cuerpos vuelan con gravedad real.** Las posiciones y velocidades viven en el búfer y se integran en cada fotograma: dos subpasos de Euler semiimplícito, una atracción 1/r² suavizada del agujero principal y de cada agujero de subagente, y un poco de rozamiento para que las órbitas lentas decaigan en espiral.
- **Ocho números es el límite** que un shader puede recibir de su mod, así que varias señales se empaquetan en una y se desempaquetan en la GPU.
- **La lente gravitacional** es una deflexión analítica de masa puntual, no una integración de geodésicas. La estrella compañera se dibuja en la coordenada deformada por la lente, de modo que sus arcos y el anillo de Einstein salen gratis de la misma fórmula.
- **La rotación del disco** es kepleriana, con dos capas de textura que se funden entre sí, por lo que nunca se enrolla en anillos finos, ni siquiera tras horas.
- **El sonido son números, no archivos.** El ambiente y los motivos se declaran en el tema, así que la aplicación los sintetiza y su propio menú de altavoz los controla. Los únicos dos archivos de audio son extras opcionales (merge chirp, wake chord).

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
| Caché fría | Escena con corrimiento al rojo | **Entra en reposo: el disco se consume hasta quedar en brasas** |
| Límite agotado | Nada | **Colapsa en una estrella de neutrones** |
| Sonido | Nada | **Cuatro escenas de ambiente y motivos de órgano desde el menú de altavoz de la aplicación** |
| Línea de estado | Nada | **Equipo · límite de 5h · contexto · cuenta atrás de la caché** |

El original traza cada rayo de luz con exactitud en el espacio-tiempo de Schwarzschild y ofrece cinco vistas de cámara; para eso, usa el original. Este mantiene una sola vista compuesta y va a lo ancho: más fenómenos físicos y una escena que cambia con cada estado de tu sesión.

## Instalación

> <i>“We’ll find a way… We always have.”</i><br>
> Encontraremos la manera. Siempre lo hemos hecho<br>
> <sub><i>Interstellar</i> (2014)</sub>

Requisitos: Claude Code 2.1.287 o posterior y una GPU capaz de ejecutar shaders de tema. El fondo se ve en la pestaña Code de la aplicación de escritorio; puedes instalarlo desde la aplicación o desde la terminal.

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
| Vidrio esmerilado | activado | Un velo esmerilado suave entre el agujero y el chat; desactívalo para un cielo nítido |
| Línea de estado | activado | La línea bajo el cuadro de texto |
| Merge chirp | desactivado | Un breve pitido ascendente cuando se fusiona el agujero de un subagente. Suena por el altavoz del sistema, fuera del menú de altavoz de la aplicación |
| Ambience | deep space | Lo que suena de fondo mientras trabajas: deep space, focus, 432 resonance o 528 bright (ver [Escúchalo](#escúchalo)). Una elección del menú de clic derecho prevalece sobre esto |
| Done sound | classic | El motivo de órgano cuando Claude termina: classic (A E A E) o falling (E B A). También en el menú de clic derecho |
| Wake chord | desactivado | Un acorde de órgano cuando reavivas el agujero en reposo. Suena por el altavoz del sistema, fuera del menú de altavoz de la aplicación |

## Hoja de ruta

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> La humanidad nació en la Tierra. Nunca estuvo destinada a morir aquí<br>
> <sub><i>Interstellar</i> (2014)</sub>

Todo lo que ya existe mantiene la máxima valoración, «funciona en cualquier GPU». Las ideas más pesadas irán detrás de un ajuste de **alta calidad** para GPU rápidas, desactivado por defecto, para que nadie pague su coste con su portátil.

**Renderizado más pesado (opcional, GPU rápidas)**

- [ ] Trazado de rayos real: integrar los caminos de la luz por la [métrica de Kerr](https://en.wikipedia.org/wiki/Kerr_metric) de un agujero que gira en lugar de la lente analítica, como hizo el [renderizador DNGR de Interstellar](https://arxiv.org/abs/1502.03808)
- [ ] Anillos de fotones de orden superior (la segunda y la tercera imagen del disco, cada vez más finas)
- [ ] Color relativista completo: el corrimiento al rojo gravitacional y el [beaming Doppler](https://en.wikipedia.org/wiki/Relativistic_beaming) como un desplazamiento del espectro, no como un tinte
- [ ] Un disco turbulento, de mayor resolución y con bloom
- [ ] Ángulos de cámara que derivan despacio, de frente a de canto

**Más fenómenos cósmicos**

- [ ] Planetas que chocan entre sí: se fusionan o se rompen en un anillo de escombros
- [ ] Caos de [tres cuerpos](https://en.wikipedia.org/wiki/Three-body_problem): planetas y agujeros de subagentes que tiran unos de otros hasta que uno sale despedido
- [ ] Espiral de acercamiento de un [agujero negro binario](https://en.wikipedia.org/wiki/Binary_black_hole): dos subagentes que terminan a la vez giran cada vez más rápido uno alrededor del otro y se fusionan con un chirrido más fuerte
- [ ] [Kilonova](https://en.wikipedia.org/wiki/Kilonova): la estrella de neutrones sin combustible se traga un agujero de subagente
- [ ] [Ergosfera](https://en.wikipedia.org/wiki/Ergosphere) y [proceso de Penrose](https://en.wikipedia.org/wiki/Penrose_process): un planeta roza el agujero que gira y se va más rápido de lo que llegó
- [ ] Erupciones de [magnetar](https://en.wikipedia.org/wiki/Magnetar) en la estrella de neutrones
- [ ] [Microlentes](https://en.wikipedia.org/wiki/Gravitational_microlensing): las estrellas del fondo se iluminan al pasar por detrás del agujero
- [ ] Chorros que precesan con el giro
- [ ] [Radiación de Hawking](https://en.wikipedia.org/wiki/Hawking_radiation) como un tenue destello en el horizonte (en la realidad es demasiado débil, y ese es el chiste)
- [ ] Un huevo de Pascua de [agujero de gusano](https://en.wikipedia.org/wiki/Wormhole)

**Ajustes**

- [ ] Elegir el límite de contexto por modelo

Las ideas y los pull requests son bienvenidos en [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues).

## Créditos y licencia

- **Autor**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Código**: MIT, © 2026 Bruce Po Shu King. Consulta [LICENSE](../../LICENSE).
- **Idea original**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) de Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: un agujero negro detrás de la app de escritorio de Claude y un indicador de contexto alrededor de su sombra. Todo lo demás de este repositorio es original.
- **Física**: la curvatura de la luz alrededor de un agujero negro de [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) (Karl Schwarzschild, 1916), el giro de un agujero negro de [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) (Roy Kerr, 1963), los puntos calientes observados alrededor de [Sagitario A*](https://en.wikipedia.org/wiki/Sagittarius_A*) y los [eventos de disrupción de marea](https://en.wikipedia.org/wiki/Tidal_disruption_event). La lente es una aproximación analítica, no un trazado completo de geodésicas. Referencias visuales: representaciones científicas públicas de discos de acreción finos, como la [visualización de agujeros negros de la NASA](https://svs.gsfc.nasa.gov/13326).
- **Inspiración**: la película [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), dirigida por [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), con [banda sonora](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) de [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) y el físico [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) como asesor científico. Su agujero negro, Gargantúa, hizo que toda una generación se imaginara uno. Aquí no se usa ninguna imagen, metraje, música ni otro material de la película, y este proyecto no tiene relación alguna con la película ni con sus creadores.
- **Tipografía**: la marca de agua, la vista previa social y el título del panel de la demo están compuestos en [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), una tipografía de código abierto encargada por la [Agencia Espacial de Taiwán](https://www.tasa.org.tw/en-US) y diseñada por [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), bajo la SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: ayudante de color del kit de creación de plugins de Claude Code.
- **Hecho con** Claude (Anthropic) y Gemini (Google). Gemini redactó partes de los efectos de giro, arrastre de marcos y compactación, y revisó el shader.

## Enlaces

- **Este proyecto**: [repositorio](https://github.com/MrBruceKing/claude-black-hole-theme) · [demo web en vivo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [versiones](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [libro de visitas](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **El original**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [plugins](https://code.claude.com/docs/en/plugins) · [marketplaces de plugins](https://code.claude.com/docs/en/plugin-marketplaces) · [descubrir e instalar plugins](https://code.claude.com/docs/en/discover-plugins)
- **La ciencia**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: agujeros negros](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **La película**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
