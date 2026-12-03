<div align="center">

# Black Hole Theme

**Ein lebendiges Schwarzes Loch hinter der Claude-Desktop-App. Es liest, was Claude gerade tut (arbeiten, auf dich warten, welches Modell, wie viel von deinem Limit übrig ist), und verwandelt es in Schwerkraft und Licht. Subagenten umkreisen es, Fehler feuern Jets, und du kannst Planeten und Sterne hineinwerfen.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.3.0-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#leistung)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | **Deutsch** | [Português](README.pt-BR.md) | [Русский](README.ru.md)

**[▶ Im Browser ausprobieren](https://mrbruceking.github.io/claude-black-hole-theme/web/)**: dieselbe Szene als Webseite, mit Schaltflächen, die Claudes Arbeit simulieren.

![Claude arbeitet vor dem Schwarzen Loch: Tool-Aufrufe fallen in die Scheibe, Subagenten kreisen darum](docs/preview.webp)

</div>

Wenn dich Gargantua aus *Interstellar* nicht mehr losgelassen hat, ist das hier für dich. Das Schwarze Loch sitzt hinter deinem Gespräch und zeigt dir still, was Claude gerade tut: Es dreht sich schneller, während Claude arbeitet, glüht bernsteinfarben, wenn Claude dich braucht, und hält deine Subagenten im Orbit. Lass den Zeiger auf der Scheibe ruhen und die Zeit verlangsamt sich, ein bisschen wie auf Millers Planet.

> Eine erweiterte, vollständigere Variante von [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). Dieselbe Idee, ein Schwarzes Loch, vor dem du arbeitest, aber ausgebaut: mehr echte Physik (der D-förmige Schatten eines rotierenden Lochs, Frame-Dragging, der Photonenring, Gezeitenzerrissenheit, Hotspots, Jets, gravitative Rotverschiebung am Horizont), und jeder Effekt folgt dem, was Claude gerade tut. Keine Bedienelemente zum Lernen: Alles steckt im Hintergrund, in der Statuszeile und im Lautsprechermenü der App.

## Highlights

### Es zeigt dir, was Claude gerade tut

| | |
|---|---|
| ⚙️ **Arbeit oder Leerlauf** | Die Scheibe dreht sich schnell, solange Claude beschäftigt ist, und driftet langsam, wenn es auf dich wartet. |
| 🔥 **Je länger es denkt, desto heißer glüht es** | Ab 30 Sekunden in einem Durchgang heizt sich die innere Scheibe auf; nach fünf Minuten glüht sie blauweiß. |
| 🎨 **Tool-Aufrufe in Farbe** | Jeder Tool-Aufruf schickt einen Materieklumpen vom Rand spiralförmig nach innen, gefärbt nach Art: Shell blau, Dateischreiben orange, Web grün, Lesen grau, ausgehende Nachrichten rot, Delegation violett. Beim Einfallen blitzt der Photonenring auf. |
| ✋ **Es ruft dich, wenn es dich braucht** | Solange eine Berechtigungsabfrage oder eine Frage auf dich wartet, dimmt die Scheibe ab, ein warmes bernsteinfarbenes Glühen pulsiert um den Photonenring und direkt außerhalb leuchtet ein schwächerer zweiter Ring auf. Zurück am Schreibtisch siehst du es auf einen Blick. |
| 🧠 **Kontextanzeige ohne Zahl** | Der Halo wächst mit dem Kontext. Ab 85 % wird er rot, ab 90 % pulsiert er langsam: ein Hinweis zum Verdichten. |
| ⛽ **Dein 5-Stunden-Limit ist sein Treibstoff** | Je mehr vom Limit du verbrauchst, desto dünner und dunkler die Scheibe. Fast leer bleiben nur die hellsten Streifen. |
| 🌈 **Jedes Modell hat sein eigenes Licht** | Opus glüht goldweiß, Sonnet jadegrün, Haiku kaltblau, Fable violettrosa. Wechselst du das Modell, ändert die Scheibe langsam ihre Farbe. |
| 🕳️ **Subagenten kreisen als kleine Schwarze Löcher** | Jeder laufende Subagent (bis zu drei) umkreist das große Loch mit eigenem Photonenring und eigener Linsenwirkung. Ist er fertig, stürzt er in zwei Sekunden spiralförmig hinein, der Ring flammt auf, der Halo lodert und eine Gravitationswelle rollt hinaus. |
| ⚠️ **Fehler feuern Jets** | Ein Durchgang, der mit einem Fehler endet, schießt zwei blauweiße Jets aus den Polen. |
| 🗜️ **Verdichtung kollabiert und schnellt zurück** | Das Loch schrumpft und verschluckt seine eigene Scheibe in unter einer Sekunde, schnellt dann in einem Blitz zurück: Eine Stoßwelle lässt das Sternenlicht nach außen kräuseln, und die Scheibe wächst von innen wieder nach, heller als zuvor. |
| 📈 **Es wächst mit der Sitzung** | Bis zu 25 % größer bei 400 Tool-Aufrufen. Eine neue Sitzung beginnt wieder klein. |
| ✴️ **Kalter Cache wird zum Neutronenstern** | Eine Stunde nach Claudes letzter Antwort ist der Prompt-Cache abgelaufen: Das Loch kollabiert zu einem Neutronenstern mit kreisenden Pulsarstrahlen. Schick eine Nachricht, und es wird wieder ein Schwarzes Loch. |
| 🌀 **Je beschäftigter, desto schneller rotiert es** | Echte Schwarze Löcher rotieren, und dieses tut es auch. Während Claude arbeitet, dreht es sich schneller: Der Schatten flacht auf einer Seite zu einem D ab, wie bei einem rotierenden (Kerr-)Schwarzen Loch, Sternenlicht wird mitgerissen, und der innere Rand der Scheibe rückt nach innen, sodass nur dünne Ströme über die Lücke fallen. |
| 💫 **Jede Nachricht hinterlässt einen Hotspot** | Jede Nachricht, die du sendest, fügt einen hellen Fleck hinzu, der direkt außerhalb des inneren Scheibenrands kreist, wie die Flares um Sagittarius A*. Er verblasst über ein paar Minuten; bis zu drei gleichzeitig. |
| 🔆 **Volle Leistung macht es zum Quasar** | Etwa acht Tool-Aufrufe kurz hintereinander und die Scheibe flammt auf, zwei lange goldene Jets schießen heraus und die Umgebung leuchtet für ein paar Sekunden auf. |
| 🌟 **Meilensteine hinterlassen eine Supernova** | Beim 5., 15., 50. und 100. Durchgang explodiert ein ferner Stern und hinterlässt einen kleinen Nebel, der für den Rest der Sitzung bleibt. |

### Zum Spielen

| | |
|---|---|
| 🪐 **Planeten werfen** | Auf dem leeren Hintergrund gedrückt halten: Ein Planet erscheint unter deinem Cursor. Lass sanft los, und echte Schwerkraft zieht ihn ein paar Runden in eine sich verengende Spirale, von den Gezeiten gedehnt und gerötet. **Schleudere ihn schnell, und er katapultiert sich davon.** Bis zu drei gleichzeitig, jeder mit einer schwachen Spur; sie ziehen einander an, und auch Subagenten-Löcher ziehen an ihnen. Nichts ist je beim Überqueren des Horizonts zu sehen: Ein fallender Planet wird am Rand langsamer, rötet sich und verblasst, genau wie aus Sicht eines fernen Beobachters. |
| ⭐ **Einen Stern werfen** | Doppelklick: Ein Stern fällt hinein, wird innerhalb von drei Radien zu einem glühenden Strom zerrissen, wickelt sich um das Loch und wird in einem Gezeitenzerreißungs-Blitz verschluckt. |
| ⏳ **Zeitdilatation** | Fahre über die Scheibe, und die Zeit verlangsamt sich dort: Sie dreht sich langsamer und rötet sich um deinen Zeiger. Ein Klick sendet eine Gravitationswelle. |
| 💥 **Easter Egg** | Füttere es mit drei Planeten innerhalb von fünfzehn Sekunden. |

### Atmosphäre

| | |
|---|---|
| ☄️ **Kometen** | Etwa alle halbe Minute zieht ein Komet über den Bildschirm, seine Bahn vom Loch gekrümmt, sein Schweif vom Loch weg gerichtet. |
| 🌗 **Begleiter-Finsternis** | Alle zwei Minuten umkreist ein Begleitstern das Loch. Dahinter wird er zu Bögen verbogen, bei Ausrichtung zu einem vollen Ring. |
| 🎵 **Weltraumklang** | Ein tiefes Brummen (mit einer Schicht eine Oktave höher, damit auch Laptop-Lautsprecher es übertragen) und gelegentliches Sternenlicht-Klingeln. Ein langsames Orgelmotiv, wenn Claude fertig ist (E B A, absteigend nach Hause) oder dich etwas fragt (B E, ansteigend), sowie ein absinkender Ton mit einer tiefen Glocke beim Verdichten des Kontexts. Gesteuert über das **Lautsprechermenü in der Titelleiste der App** (Low / Mid / High, plus ein eigener Schalter für das Brummen). |
| 📊 **Statuszeile** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`: dein Rechner, das verbleibende 5-Stunden-Limit, die Kontextgröße und ein Durchgangs-Timer, der zum Cache-Countdown wird (Hinweis bei 5 Minuten Rest). |

### Die Statuszeile

Unter dem Eingabefeld vier Werte auf einen Blick: welcher Rechner, was vom 5-Stunden-Limit übrig ist, die Kontextgröße und der Zug-Timer, der nach Claudes Antwort zum Cache-Countdown wird.

![Die Statuszeile unter dem Eingabefeld, jedes Feld beschriftet](docs/status-line.jpg)

### Hören

Ton an. Das Theme spielt über das Lautsprechermenü der App: ein tiefes Brummen während der Arbeit, ab und zu ein Sternenglöckchen und ein Orgelmotiv, wenn Claude fertig ist.

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

Die [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) hat denselben Klang hinter ihrem 🔊-Knopf.

## Galerie: was was auslöst

Aufnahmen aus der [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/). Zeiger-Effekte (Sternenlicht, das sich um den Cursor biegt, verlangsamte Zeit auf der Scheibe, die Gravitationswelle beim Klick) sieht man nur in Bewegung.

<table>
<tr><td width="50%" valign="top"><img src="docs/models.jpg" alt="Jedes Modell hat sein eigenes Licht" width="100%"><br><b>Jedes Modell hat sein eigenes Licht</b><br><sub>Opus goldweiß, Sonnet jadegrün, Haiku kaltblau, Fable violettrosa</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="Subagent fertig" width="100%"><br><b>Subagent fertig</b><br><sub>Er stürzt spiralförmig hinein, der Halo flammt auf</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="Kompaktierung" width="100%"><br><b>Kompaktierung</b><br><sub>Der Kontext wird kompaktiert: die Scheibe wird verschluckt und wächst nach</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.jpg" alt="Kontext fast voll" width="100%"><br><b>Kontext fast voll</b><br><sub>Rot ab 85 % des Limits, pulsierend ab 90 %</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Etwa 8 Tool-Aufrufe kurz hintereinander: goldene Jets</sub></td><td width="50%" valign="top"><img src="docs/gallery/fuel-low.jpg" alt="Wenig Treibstoff" width="100%"><br><b>Wenig Treibstoff</b><br><sub>Wenig vom 5-Stunden-Limit übrig: dünne, matte Scheibe</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/neutron.jpg" alt="Neutronenstern" width="100%"><br><b>Neutronenstern</b><br><sub>Eine Stunde nach der letzten Antwort (Cache abgelaufen)</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>5., 15., 50. und 100. Runde: ein Nebel, der bleibt</sub></td></tr>
</table>

<details>
<summary>Weitere Zustände: In der App, Tool-Aufruf, Wartet auf dich, Subagenten, Leerlauf, Langer Turn, heiße Scheibe, Rotation, Wachstum, Fehler, Planeten, Stern, Komet</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/in-the-app.jpg" alt="In der App" width="100%"><br><b>In der App</b><br><sub>Immer: der Hintergrund hinter deinem Gespräch</sub></td><td width="50%" valign="top"><img src="docs/gallery/tool-clump.jpg" alt="Tool-Aufruf" width="100%"><br><b>Tool-Aufruf</b><br><sub>Jeder Aufruf; der Klumpen ist nach Art gefärbt (grün = Web)</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/waiting.jpg" alt="Wartet auf dich" width="100%"><br><b>Wartet auf dich</b><br><sub>Eine Freigabe oder Frage ist offen: der Ring atmet</sub></td><td width="50%" valign="top"><img src="docs/gallery/subagents.jpg" alt="Subagenten" width="100%"><br><b>Subagenten</b><br><sub>Jeder laufende Subagent (bis zu 3) kreist als kleines Loch</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/idle.jpg" alt="Leerlauf" width="100%"><br><b>Leerlauf</b><br><sub>Claude wartet auf dich: die Scheibe treibt langsam</sub></td><td width="50%" valign="top"><img src="docs/gallery/hot.jpg" alt="Langer Turn, heiße Scheibe" width="100%"><br><b>Langer Turn, heiße Scheibe</b><br><sub>Ein Turn über 30 s; nach 5 min blauweiß</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/spin.jpg" alt="Rotation" width="100%"><br><b>Rotation</b><br><sub>Claude arbeitet: der Schatten wird zum D, der Innenrand rückt nach innen</sub></td><td width="50%" valign="top"><img src="docs/gallery/growth.jpg" alt="Wachstum" width="100%"><br><b>Wachstum</b><br><sub>Tool-Aufrufe bringen Masse: +25 % bei 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="Fehler" width="100%"><br><b>Fehler</b><br><sub>Ein Turn endet mit Fehler: Jets aus den Polen</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="Planeten" width="100%"><br><b>Planeten</b><br><sub>Du: gedrückt halten, dann loslassen oder schleudern</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="Stern" width="100%"><br><b>Stern</b><br><sub>Du: Doppelklick; Gezeiten zerreißen ihn</sub></td><td width="50%" valign="top"><img src="docs/gallery/comet.webp" alt="Komet" width="100%"><br><b>Komet</b><br><sub>Etwa alle halbe Minute, vom Loch abgelenkt</sub></td></tr>
</table>

</details>

## Funktionsweise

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

- **Körper fliegen nach echter Gravitation.** Positionen und Geschwindigkeiten liegen im Buffer und werden pro Frame integriert: zwei semi-implizite Euler-Teilschritte, ein weichgezeichneter 1/r²-Zug vom Hauptloch und von jedem Subagenten-Loch, ein wenig Reibung, damit langsame Bahnen zur Spirale zerfallen.
- **Acht Zahlen sind das Limit**, das ein Shader von seiner Mod übernehmen darf. Deshalb sind mehrere Signale in eine gepackt und werden auf der GPU entpackt.
- **Die Linsenwirkung** ist eine analytische Punktmassen-Ablenkung, keine Geodäten-Integration. Der Begleitstern wird an der gelinsten Koordinate gezeichnet, sodass seine Bögen und der Einstein-Ring aus derselben Formel gratis entstehen.
- **Die Scheibenrotation** ist keplersch, mit zwei überblendenden Texturschichten, damit sie sich auch nach Stunden nicht zu dünnen Ringen aufwickelt.
- **Ton sind Zahlen, keine Dateien.** Das Brummen und das Motiv sind im Theme deklariert, sodass die App sie synthetisiert und ihr eigenes Lautsprechermenü sie steuert.

## Leistung

`claude plugin validate`: **läuft auf jeder GPU mit 30 fps**. Bei aktivierter Bewegungsreduzierung, auf Mobilgeräten oder auf einer zu langsamen GPU zeigt die App stattdessen das passende Standbild.

## Vergleich mit dem Original

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| Lichtwege | Raytracing in Schwarzschild-Raumzeit | Analytische Linsenwirkung |
| Ansichten | Fünf Kameraansichten im Wechsel | Eine komponierte Ansicht, plus Begleiter-Finsternis |
| Heller Modus | Fotografisches Negativ | Nur dunkel, mit Absicht |
| Zeiger | Zeitdilatation; Klick füttert einen Strom | Zeitdilatation; Klick sendet eine Welle; **Planeten und Sterne werfen** |
| Claude bei der Arbeit | Materieströme, Ringblitze | **Scheibentempo, Durchgangshitze, farbige Tool-Klumpen** |
| Wartet auf dich | Nichts | **Atmender Photonenring** |
| Modell / Limits | Nichts | **Scheibenfarbe je Modell; Scheibe wird dünner, wenn das 5-Stunden-Limit schwindet** |
| Subagenten | Nichts | **Kleine Schwarze Löcher im Orbit, die bei Abschluss verschmelzen** |
| Fehler / Verdichtung | Nichts | **Polare Jets / Scheibe verschluckt und neu gewachsen** |
| Kalter Cache | Szene rotverschoben | **Kollabiert zum Neutronenstern** |
| Ton | Nichts | **Weltraumbrummen und Orgelmotiv über das Lautsprechermenü der App** |
| Statuszeile | Nichts | **Rechner · 5-Stunden-Limit · Kontext · Cache-Countdown** |

Das Original verfolgt jeden Lichtstrahl exakt in der Schwarzschild-Raumzeit und bietet fünf Kameraansichten; dafür nimm das Original. Dieses hier bleibt bei einer komponierten Ansicht und geht in die Breite: mehr physikalische Phänomene und ein Bild, das sich mit jedem Zustand deiner Sitzung ändert.

## Installation

Voraussetzungen: Claude Code 2.1.287 oder neuer (Code-Tab der Desktop-App oder CLI), eine GPU, die Theme-Shader abspielt.

**Desktop-App**: Klicke auf **+** neben dem Eingabefeld → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. App beenden und neu öffnen.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

Das Theme wird zu Beginn jeder Sitzung automatisch angewendet; `/blackhole` wendet es erneut an. Für Ton klicke auf den Lautsprecher in der Titelleiste.

Es ist ein normales Claude-Code-Plugin und verändert die App selbst nicht. Ein anderes Theme wählen schaltet es ab, entfernen mit `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>Installiert, aber kein Schwarzes Loch zu sehen?</summary>

- Prüfe die Version: `claude --version` sollte 2.1.287 oder neuer sein.
- Der Hintergrund erscheint im **Code**-Tab der Desktop-App, nicht im Chat-Tab und nicht im Terminal.
- Wenn in deinen Systemeinstellungen **Bewegung reduzieren** aktiv ist oder die GPU nicht mithält, zeigt die App stattdessen ein Standbild.
- Beende die App nach der Installation und öffne sie neu, dann gib `/blackhole` ein, um das Theme erneut anzuwenden.
- Kein Ton? Klicke auf den Lautsprecher in der Titelleiste; das Theme bleibt stumm, bis du es dort einschaltest.

</details>

**Datenschutz**: Alles läuft lokal auf deinem Rechner und das Plugin sendet keinerlei Netzwerkanfragen. Es sieht nur Ereignissignale (Tool-Namen und -Anzahl, das Modell, Kontextgröße und -Limits), niemals deine Prompts, deine Dateien oder Claudes Antworten.

**Hinweis**: Ein persönliches, inoffizielles Plugin. Es wird weder von Anthropic entwickelt noch unterstützt oder empfohlen.

## Einstellungen

Werden bei der Installation abgefragt und lassen sich jederzeit in `/config` ändern:

| Einstellung | Standard | Wirkung |
|---|---|---|
| Context limit | 400,000 | Kontextgröße, die als voll gilt (Halo-Größe, rot ab 85 %) |
| Comets | on | Etwa alle halbe Minute ein Komet |
| Companion eclipse | on | Der Begleitstern und seine gelinsten Bögen |
| Planet trails | on | Schwache Spuren hinter fliegenden Planeten |
| Status line | on | Die Zeile unter dem Eingabefeld |
| Merge chirp | off | Ein kurzes ansteigendes Zirpen, wenn das Loch eines Subagenten verschmilzt. Läuft über den Systemlautsprecher, unabhängig vom Lautsprechermenü der App |

## Roadmap

- [ ] Planeten, die miteinander kollidieren
- [ ] Kontextlimit pro Modell wählbar
- [ ] Englische Kommentare im gesamten Shader

## Danksagung

- Konzept und die Idee einer Kontextanzeige um den Schatten: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) (MIT).
- Visuelle Vorlagen: öffentliche wissenschaftliche Darstellungen dünner Akkretionsscheiben um ein Schwarzschild-Schwarzes-Loch.
- `hooks/make-colors.js` stammt aus dem Plugin-Authoring-Kit von Claude Code.
- Alles andere in diesem Repository ist original.
- Entwickelt mit Claude (Anthropic) und Gemini (Google). Gemini hat Teile der Rotations-, Frame-Dragging- und Komprimierungseffekte entworfen und den Shader geprüft.
- Wasserzeichen und Social-Vorschau sind in [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter) gesetzt, einer Open-Source-Schrift (SIL OFL 1.1), die die [taiwanische Raumfahrtagentur](https://www.tasa.org.tw/en-US) bei [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) in Auftrag gab. Kostenlos bei Google Fonts und wie gemacht für alles rund ums All.

## Lizenz

[MIT](LICENSE)
