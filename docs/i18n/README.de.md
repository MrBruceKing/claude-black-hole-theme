<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>Geh nicht gelassen in die gute Nacht<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Ein Claude-Code-Plugin, das ein lebendiges, von Interstellar inspiriertes Schwarzes Loch hinter die Claude-Desktop-App setzt. Es liest, was Claude gerade tut (arbeiten, auf dich warten, welches Modell, wie viel von deinem Limit übrig ist), und verwandelt es in Schwerkraft und Licht. Subagenten umkreisen es, Fehler feuern Jets, und du kannst Planeten und Sterne hineinwerfen.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#leistung)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | **Deutsch** | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Im Browser ausprobieren" width="520"></a>

Dieselbe Szene als Webseite, mit Schaltflächen, die Claudes Arbeit simulieren.

[![Claude arbeitet vor dem Schwarzen Loch: Tool-Aufrufe fallen in die Scheibe, Subagenten kreisen darum](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

Wenn dich Gargantua aus *Interstellar* nicht mehr losgelassen hat, ist das hier für dich. Lass den Zeiger auf der Scheibe ruhen und die Zeit verlangsamt sich, ein bisschen wie auf Millers Planet.

> Eine erweiterte Variante von [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). Dieselbe Idee, ein Schwarzes Loch, vor dem du arbeitest, ausgebaut zu einer vollständigeren Version: mehr echte Physik (der D-förmige Schatten eines rotierenden Lochs, Frame-Dragging, der Photonenring, Gezeitenzerrissenheit, Hotspots, Jets, gravitative Rotverschiebung am Horizont), und jeder Effekt folgt dem, was Claude gerade tut. Keine Bedienelemente zum Lernen: Alles steckt im Hintergrund, in der Statuszeile, im Lautsprechermenü der App und in einem Rechtsklick-Menü für den Ton.

## Die Statuszeile

Unter dem Eingabefeld vier Werte auf einen Blick: welcher Rechner, was vom 5-Stunden-Limit übrig ist, die Kontextgröße und der Zug-Timer, der nach Claudes Antwort zum Cache-Countdown wird, mit einem Hinweis, wenn noch 5 Minuten bleiben.

![Die Statuszeile unter dem Eingabefeld, jedes Feld beschriftet](../../docs/status-line.jpg)

## Hören

Schalte den Ton über das **Lautsprechermenü in der Titelleiste der App** ein (Lautstärke Low / Mid / High, plus ein eigener Schalter für die Ambience). Klicke dann mit der rechten Maustaste auf eine beliebige Nachricht oder öffne `/config`, um eine Ambience und einen Done sound auszuwählen:

| Ambience | Was du hörst |
|---|---|
| **Deep Space** (Standard) | Ein tiefer Bordunton auf A mit einer Schicht eine Oktave höher (damit auch Laptop-Lautsprecher ihn übertragen), einer Schicht, die langsam heller und dunkler wird, etwas braunem Rauschen und etwa alle 25 Sekunden einem sanften hohen Glöckchen, links oder rechts im Panorama. |
| **Focus** | Braunes Rauschen auf beiden Kanälen mit gegenläufig wandernden Filtern über einem schwachen tiefen A. Reine Textur: keine Melodie, keine Glöckchen. |
| **432 Hz Resonance** (432-Hz-Resonanz) | Ein durchgehender Bordunton auf A = 432, der etwa alle 10 Sekunden anschwillt, ein dezentes Stereo-Schimmern und Klangschalen, angeschlagen oder angerieben, zu ihren eigenen zufälligen Momenten. Drei eng verwandte Varianten wechseln alle 3 bis 5 Minuten. |
| **528 Hz Bright** (528 Hz Hell) | Derselbe Aufbau rund um 528 Hz (drei wechselnde Varianten, zufällige Klangschalen), leichter und heller, mit einem flacheren, langsameren Anschwellen (etwa alle 12 Sekunden). |

| Done sound | |
|---|---|
| **Classic** (Standard) | A E A E, ein langsamer Orgel-Ruf und eine Antwort |
| **Falling** | E B A, absteigend nach A aufgelöst |

**Weitere Signale und Ruhezustand:** Eine Frage oder Berechtigungsanfrage steigt an und bleibt stehen (B E); beim Verdichten des Kontexts sinkt der Ton über einem tiefen Anschwellen um zwei Oktaven ab. Nach einer Stunde Abwesenheit geht der Ton zusammen mit dem Loch in den Ruhezustand (zwei tiefe Töne, die langsam wiegen, hin und wieder ein Glöckchen) und kehrt zurück, sobald du eine Nachricht schickst.

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

Probiere alle vier Ambiences und beide Done sounds in der [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) aus: Schalte 🔊 ein, und die Auswahl erscheint.

<details>
<summary>Wie der Ton entstanden ist</summary>

- **Gemacht, um vergessen zu werden.** Kein Beat, nichts Plötzliches, Glöckchen selten und leise. Der Test war, ob man ihn eher bemerkt, wenn er aufhört, als während er läuft.
- **Eine Palette, unabhängige Schichten.** Die Ambiences bauen auf denselben wenigen Tönen auf wie die Signale (A B C D E, wobei E am häufigsten vorkommt), sodass ein Signal innerhalb der Ambience landet statt obenauf. In Deep Space liegen die Glöckchen eine Oktave oder mehr über dem Done-Motiv, damit man eines nie damit verwechselt, dass Claude fertig ist. In 432 und 528 ignorieren die Klangschalen das Anschwellen des Borduntons, wie ein zweiter Spieler im Raum.
- **Nichts ist aufgenommen.** Jede Schicht ist eine Handvoll Zahlen (Wellenform, Töne, Lautstärke, Filter, Tremolo, Panorama), die die App in Echtzeit synthetisiert. Das Plugin liefert kein Ambience-Audio mit, und das eigene Lautsprechermenü der App steuert Lautstärke und Stummschaltung.
- **Nach Gehör abgestimmt.** Etwa fünfzig kurze Entwürfe, jeder angehört und gekürzt, bis nichts darin mehr um Aufmerksamkeit bat.
- **Einfach eine Frage der Stimmung.** 432 Hz und 528 Hz sind alternative Stimmtonhöhen, die eine wärmer, die andere heller. Nimm einfach die, die für dich am besten klingt.

</details>

## Highlights

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Früher blickten wir zum Himmel und fragten uns nach unserem Platz zwischen den Sternen<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Es ruft dich, wenn es dich braucht** | Solange eine Berechtigungsabfrage oder eine Frage auf dich wartet, dimmt die Scheibe ab, ein warmes bernsteinfarbenes Glühen pulsiert um den Photonenring und direkt außerhalb leuchtet ein schwächerer zweiter Ring auf. Zurück am Schreibtisch siehst du es auf einen Blick. |
| 🧠 **Kontextanzeige ohne Zahl** | Der Halo wächst mit dem Kontext. Ab 85 % wird er rot, ab 90 % pulsiert er langsam: ein Hinweis zum Verdichten. |
| ⛽ **Dein 5-Stunden-Limit ist sein Treibstoff** | Je mehr vom Limit du verbrauchst, desto dünner und dunkler die Scheibe. Fast leer bleiben nur die hellsten Streifen. Wenn das 5-Stunden- oder Wochenlimit aufgebraucht ist, kollabiert das Loch zu einem Neutronenstern mit kreisenden Pulsarstrahlen, bis es sich zurücksetzt. |
| 🕳️ **Subagenten kreisen als kleine Schwarze Löcher** | Jeder laufende Subagent (bis zu drei) umkreist das große Loch mit eigenem Photonenring und eigener Linsenwirkung. Ist er fertig, stürzt er in zwei Sekunden spiralförmig hinein, der Ring flammt auf, der Halo lodert und eine Gravitationswelle rollt hinaus. |
| 💤 **Ein kalter Cache legt es schlafen** | Eine Stunde nach Claudes letzter Antwort ist der Prompt-Cache abgelaufen: Die Scheibe brennt zu einem langsamen, schwachen Ring aus Glut herunter, der Photonenring atmet kaum noch und der Ton wird mit ihm leise. Schick eine Nachricht, und es flammt mit einem Blitz wieder auf. |
| 🪐 **Planeten werfen** | Auf dem leeren Hintergrund gedrückt halten: Ein Planet erscheint unter deinem Cursor. Lass sanft los, und echte Schwerkraft zieht ihn ein paar Runden in eine sich verengende Spirale, von den Gezeiten gedehnt und gerötet. **Schleudere ihn schnell, und er katapultiert sich davon.** Bis zu drei gleichzeitig, jeder mit einer schwachen Spur; sie ziehen einander an, und auch Subagenten-Löcher ziehen an ihnen. Nichts ist je beim Überqueren des Horizonts zu sehen: Ein fallender Planet wird am Rand langsamer, rötet sich und verblasst, genau wie aus Sicht eines fernen Beobachters. |

<details>
<summary>Alle 16 weiteren Effekte</summary>

### Es zeigt dir, was Claude gerade tut

| | |
|---|---|
| ⚙️ **Arbeit oder Leerlauf** | Die Scheibe dreht sich schnell, solange Claude beschäftigt ist, und driftet langsam, wenn es auf dich wartet. |
| 🔥 **Je länger es denkt, desto heißer glüht es** | Ab 30 Sekunden in einem Durchgang heizt sich die innere Scheibe auf; nach fünf Minuten glüht sie blauweiß. |
| 🎨 **Tool-Aufrufe in Farbe** | Jeder Tool-Aufruf schickt einen Materieklumpen vom Rand spiralförmig nach innen, gefärbt nach Art: Shell blau, Dateischreiben orange, Web grün, Lesen grau, alles, was rausgeht, rot (git push, Release, Deploy, gesendete Nachricht), Delegation violett. Beim Einfallen blitzt der Photonenring auf. |
| 🌈 **Jedes Modell hat sein eigenes Licht** | Vier Stufen, von niedrig nach hoch: Haiku kaltblau, Sonnet jadegrün, Opus goldweiß, Fable und darüber (auch Mythos) violettrosa. Ein unbekanntes Modell bekommt das Licht von Opus. Wechselst du das Modell, ändert die Scheibe langsam ihre Farbe. |
| ⚠️ **Fehler feuern Jets** | Ein Durchgang, der mit einem Fehler endet, schießt zwei blauweiße Jets aus den Polen. |
| 🗜️ **Verdichtung kollabiert und schnellt zurück** | Das Loch schrumpft und verschluckt seine eigene Scheibe in unter einer Sekunde, schnellt dann in einem Blitz zurück: Eine Stoßwelle lässt das Sternenlicht nach außen kräuseln, und die Scheibe wächst von innen wieder nach, heller als zuvor. |
| 📈 **Es wächst mit der Sitzung** | Bis zu 25 % größer bei 400 Tool-Aufrufen. Eine neue Sitzung beginnt wieder klein. |
| 🌀 **Je beschäftigter, desto schneller rotiert es** | Echte Schwarze Löcher rotieren, und dieses tut es auch. Während Claude arbeitet, dreht es sich schneller: Der Schatten flacht auf einer Seite zu einem D ab, wie bei einem rotierenden (Kerr-)Schwarzen Loch, Sternenlicht wird mitgerissen, und der innere Rand der Scheibe rückt nach innen, sodass nur dünne Ströme über die Lücke fallen. |
| 💫 **Jede Nachricht hinterlässt einen Hotspot** | Jede Nachricht, die du sendest, fügt einen hellen Fleck hinzu, der direkt außerhalb des inneren Scheibenrands kreist, wie die Flares um Sagittarius A*. Er verblasst über ein paar Minuten; bis zu drei gleichzeitig. |
| 🔆 **Volle Leistung macht es zum Quasar** | Etwa acht Tool-Aufrufe kurz hintereinander und die Scheibe flammt auf, zwei lange goldene Jets schießen heraus und die Umgebung leuchtet für ein paar Sekunden auf. |
| 🌟 **Meilensteine hinterlassen eine Supernova** | Beim 5., 15., 50. und 100. Durchgang explodiert ein ferner Stern und hinterlässt einen Nebel, der für den Rest der Sitzung bleibt. Jeder ist größer als der vorige. |

### Zum Spielen

| | |
|---|---|
| ⭐ **Einen Stern werfen** | Doppelklick: Ein Stern fällt hinein, wird innerhalb von drei Radien zu einem glühenden Strom zerrissen, wickelt sich um das Loch und wird in einem Gezeitenzerreißungs-Blitz verschluckt. |
| ⏳ **Zeitdilatation** | Fahre über die Scheibe, und die Zeit verlangsamt sich dort: Sie dreht sich langsamer und rötet sich um deinen Zeiger. Ein Klick sendet eine Gravitationswelle. |
| 💥 **Easter Egg** | Füttere es mit drei Planeten innerhalb von fünfzehn Sekunden. |

### Atmosphäre

| | |
|---|---|
| ☄️ **Kometen** | Etwa alle halbe Minute zieht ein Komet über den Bildschirm, seine Bahn vom Loch gekrümmt, sein Schweif vom Loch weg gerichtet. |
| 🌗 **Begleiter-Finsternis** | Alle zwei Minuten umkreist ein Begleitstern das Loch. Dahinter wird er zu Bögen verbogen, bei Ausrichtung zu einem vollen Ring. |

</details>

## Galerie: was was auslöst

Aufnahmen aus der [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/). Zeiger-Effekte (Sternenlicht, das sich um den Cursor biegt, verlangsamte Zeit auf der Scheibe, die Gravitationswelle beim Klick) sieht man nur in Bewegung.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Jedes Modell hat sein eigenes Licht" width="100%"><br><b>Jedes Modell hat sein eigenes Licht</b><br><sub>Von niedrig nach hoch: Haiku kaltblau, Sonnet jadegrün, Opus goldweiß, Fable+ violettrosa</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="Wartet auf dich" width="100%"><br><b>Wartet auf dich</b><br><sub>Eine Freigabe oder Frage ist offen: der Ring atmet</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Kompaktierung" width="100%"><br><b>Kompaktierung</b><br><sub>Der Kontext wird kompaktiert: die Scheibe wird verschluckt und wächst nach</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Kontext fast voll" width="100%"><br><b>Kontext fast voll</b><br><sub>Rot ab 85 % des Limits, pulsierend ab 90 %</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Ruhendes Loch" width="100%"><br><b>Ruhendes Loch</b><br><sub>Eine Stunde nach der letzten Antwort (Cache abgelaufen): Glut</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Subagent fertig" width="100%"><br><b>Subagent fertig</b><br><sub>Er stürzt spiralförmig hinein, der Halo flammt auf</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Etwa 8 Tool-Aufrufe kurz hintereinander: goldene Jets</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>5., 15., 50. und 100. Runde: jeder Nebel größer als der vorige</sub></td></tr>
</table>

<details>
<summary>Weitere Zustände: Tool-Aufruf, Wenig Treibstoff, Langer Turn, heiße Scheibe, Wachstum, Fehler, Planeten, Stern, Komet, Neutronenstern</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="Tool-Aufruf" width="100%"><br><b>Tool-Aufruf</b><br><sub>Jeder Aufruf; der Klumpen ist nach Art gefärbt (grün = Web)</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="Wenig Treibstoff" width="100%"><br><b>Wenig Treibstoff</b><br><sub>Wenig vom 5-Stunden-Limit übrig: dünne, matte Scheibe</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="Langer Turn, heiße Scheibe" width="100%"><br><b>Langer Turn, heiße Scheibe</b><br><sub>Ein Turn über 30 s; nach 5 min blauweiß</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="Wachstum" width="100%"><br><b>Wachstum</b><br><sub>Tool-Aufrufe bringen Masse: +25 % bei 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Fehler" width="100%"><br><b>Fehler</b><br><sub>Ein Turn endet mit Fehler: Jets aus den Polen</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planeten" width="100%"><br><b>Planeten</b><br><sub>Du: gedrückt halten, dann loslassen oder schleudern</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Stern" width="100%"><br><b>Stern</b><br><sub>Du: Doppelklick; Gezeiten zerreißen ihn</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="Komet" width="100%"><br><b>Komet</b><br><sub>Etwa alle halbe Minute, vom Loch abgelenkt</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Neutronenstern" width="100%"><br><b>Neutronenstern</b><br><sub>Das 5-Stunden- oder Wochenlimit ist aufgebraucht</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## Funktionsweise

An der App wird nichts gepatcht. Alles läuft über die normale Plugin-API von Claude Code: ein Theme mit einem GPU-Shader in sieben Durchgängen, eine Statuszeile und Hooks.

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

- **Körper fliegen nach echter Gravitation.** Positionen und Geschwindigkeiten liegen im Buffer und werden pro Frame integriert: zwei semi-implizite Euler-Teilschritte, ein weichgezeichneter 1/r²-Zug vom Hauptloch und von jedem Subagenten-Loch, ein wenig Reibung, damit langsame Bahnen zur Spirale zerfallen.
- **Acht Zahlen sind das Limit**, das ein Shader von seiner Mod übernehmen darf. Deshalb sind mehrere Signale in eine gepackt und werden auf der GPU entpackt.
- **Die Linsenwirkung** ist eine analytische Punktmassen-Ablenkung, keine Geodäten-Integration. Der Begleitstern wird an der gelinsten Koordinate gezeichnet, sodass seine Bögen und der Einstein-Ring aus derselben Formel gratis entstehen.
- **Die Scheibenrotation** ist keplersch, mit zwei überblendenden Texturschichten, damit sie sich auch nach Stunden nicht zu dünnen Ringen aufwickelt.
- **Ton sind Zahlen, keine Dateien.** Die Ambience und die Motive sind im Theme deklariert, sodass die App sie synthetisiert und ihr eigenes Lautsprechermenü sie steuert. Die einzigen zwei Audiodateien sind optionale Extras (Merge chirp, Wake chord).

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
| Kalter Cache | Szene rotverschoben | **Geht in den Ruhezustand: Die Scheibe brennt zu Glut herunter** |
| Limit aufgebraucht | Nichts | **Kollabiert zum Neutronenstern** |
| Ton | Nichts | **Vier Ambience-Szenen und Orgelmotive über das Lautsprechermenü der App** |
| Statuszeile | Nichts | **Rechner · 5-Stunden-Limit · Kontext · Cache-Countdown** |

Das Original verfolgt jeden Lichtstrahl exakt in der Schwarzschild-Raumzeit und bietet fünf Kameraansichten; dafür nimm das Original. Dieses hier bleibt bei einer komponierten Ansicht und geht in die Breite: mehr physikalische Phänomene und ein Bild, das sich mit jedem Zustand deiner Sitzung ändert.

## Installation

> <i>“We’ll find a way… We always have.”</i><br>
> Wir finden einen Weg. Das haben wir immer<br>
> <sub><i>Interstellar</i> (2014)</sub>

Voraussetzungen: Claude Code 2.1.287 oder neuer und eine GPU, die Theme-Shader abspielt. Der Hintergrund erscheint im Code-Tab der Desktop-App; installieren lässt er sich in der App oder im Terminal.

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
| Comets | an | Etwa alle halbe Minute ein Komet |
| Companion eclipse | an | Der Begleitstern und seine gelinsten Bögen |
| Planet trails | an | Schwache Spuren hinter fliegenden Planeten |
| Frosted glass | an | Eine leichte Milchglasschicht zwischen Loch und Chat; aus für einen gestochen scharfen Himmel |
| Status line | an | Die Zeile unter dem Eingabefeld |
| Merge chirp | aus | Ein kurzes ansteigendes Zirpen, wenn das Loch eines Subagenten verschmilzt. Läuft über den Systemlautsprecher, unabhängig vom Lautsprechermenü der App |
| Ambience | deep space | Was im Hintergrund während deiner Arbeit läuft: deep space, focus, 432 resonance oder 528 bright (siehe [Hören](#hören)). Eine Auswahl im Rechtsklickmenü hat Vorrang vor dieser Einstellung |
| Done sound | classic | Das Orgelmotiv, wenn Claude fertig ist: classic (A E A E) oder falling (E B A). Auch im Rechtsklickmenü |
| Wake chord | aus | Ein Orgelakkord, wenn du das ruhende Loch wieder entfachst. Läuft über den Systemlautsprecher, unabhängig vom Lautsprechermenü der App |

## Roadmap

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> Die Menschheit wurde auf der Erde geboren. Sie war nie dazu bestimmt, hier zu sterben<br>
> <sub><i>Interstellar</i> (2014)</sub>

Alles, was bisher dabei ist, behält die Bestnote „läuft auf jeder GPU“. Schwerere Ideen kommen hinter eine Einstellung **Hohe Qualität** für schnelle GPUs, standardmäßig aus, damit niemandes Laptop dafür zahlt.

**Aufwendigeres Rendering (optional, schnelle GPUs)**

- [ ] Echtes Raytracing: Lichtwege durch die [Kerr-Metrik](https://en.wikipedia.org/wiki/Kerr_metric) eines rotierenden Lochs integrieren statt der analytischen Linse, so wie es der [DNGR-Renderer hinter Interstellar](https://arxiv.org/abs/1502.03808) getan hat
- [ ] Photonenringe höherer Ordnung (das zweite und dritte Bild der Scheibe, jeweils dünner)
- [ ] Volle relativistische Farbe: Gravitationsrotverschiebung und [Doppler-Beaming](https://en.wikipedia.org/wiki/Relativistic_beaming) als Verschiebung des Spektrums, nicht als Tönung
- [ ] Eine turbulente, höher aufgelöste Scheibe mit Bloom
- [ ] Langsam driftende Kamerawinkel, von frontal bis seitlich

**Mehr kosmische Phänomene**

- [ ] Planeten, die ineinander krachen: Sie verschmelzen oder zersplittern zu einem Trümmerring
- [ ] [Dreikörper](https://en.wikipedia.org/wiki/Three-body_problem)-Chaos: Planeten und Subagenten-Löcher zerren aneinander, bis eines hinausgeschleudert wird
- [ ] Spiralbewegung eines [Doppel-Schwarzlochs](https://en.wikipedia.org/wiki/Binary_black_hole): Zwei Subagenten, die gleichzeitig fertig werden, kreisen immer schneller umeinander und verschmelzen dann mit einem lauteren Chirp
- [ ] [Kilonova](https://en.wikipedia.org/wiki/Kilonova): Der Neutronenstern ohne Treibstoff verschluckt ein Subagenten-Loch
- [ ] [Ergosphäre](https://en.wikipedia.org/wiki/Ergosphere) und [Penrose-Prozess](https://en.wikipedia.org/wiki/Penrose_process): Ein Planet streift das rotierende Loch und verlässt es schneller, als er kam
- [ ] [Magnetar](https://en.wikipedia.org/wiki/Magnetar)-Ausbrüche auf dem Neutronenstern
- [ ] [Mikrolinsen](https://en.wikipedia.org/wiki/Gravitational_microlensing): Hintergrundsterne werden heller, wenn sie hinter dem Loch vorbeiziehen
- [ ] Jets, die mit der Rotation präzedieren
- [ ] [Hawking-Strahlung](https://en.wikipedia.org/wiki/Hawking_radiation) als schwaches Flimmern am Horizont (in Wirklichkeit viel zu schwach, das ist der Witz)
- [ ] Ein [Wurmloch](https://en.wikipedia.org/wiki/Wormhole)-Easter-Egg

**Einstellungen**

- [ ] Kontextlimit pro Modell wählen

Ideen und Pull Requests sind in den [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) willkommen.

## Danksagung und Lizenz

- **Autor**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Code**: MIT, © 2026 Bruce Po Shu King. Siehe [LICENSE](../../LICENSE).
- **Ursprüngliche Idee**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) von Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: ein Schwarzes Loch hinter der Claude-Desktop-App und eine Kontextanzeige rund um seinen Schatten. Alles andere in diesem Repository ist original.
- **Physik**: die Lichtbeugung um ein [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric)-Schwarzes-Loch (Karl Schwarzschild, 1916), die Rotation eines [Kerr](https://en.wikipedia.org/wiki/Kerr_metric)-Schwarzen-Lochs (Roy Kerr, 1963), die heißen Flecken rund um [Sagittarius A*](https://en.wikipedia.org/wiki/Sagittarius_A*) und [Gezeitenzerreißungsereignisse](https://en.wikipedia.org/wiki/Tidal_disruption_event). Die Linse ist eine analytische Näherung, kein vollständiges Geodäten-Raytracing. Visuelle Vorbilder: öffentliche wissenschaftliche Darstellungen dünner Akkretionsscheiben, etwa die [Schwarzes-Loch-Visualisierung der NASA](https://svs.gsfc.nasa.gov/13326).
- **Inspiration**: der Film [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014) unter der Regie von [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), mit der [Filmmusik](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) von [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) und dem Physiker [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) als wissenschaftlichem Berater. Sein Schwarzes Loch Gargantua hat einer ganzen Generation ein Bild davon gegeben. Hier werden weder Bilder, Filmmaterial, Musik noch sonstiges Material aus dem Film verwendet, und dieses Projekt steht in keiner Verbindung zum Film oder seinen Machern.
- **Schrift**: Wasserzeichen, Social-Vorschau und der Panel-Titel der Demo sind in [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter) gesetzt, einer Open-Source-Schrift im Auftrag der [taiwanischen Raumfahrtagentur](https://www.tasa.org.tw/en-US), gestaltet von [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), unter der SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: Farbhelfer aus dem Plugin-Entwicklungskit von Claude Code.
- **Entstanden mit** Claude (Anthropic) und Gemini (Google). Gemini hat Teile der Effekte für Rotation, Rahmenmitführung und Kompaktierung entworfen und den Shader geprüft.

## Links

- **Dieses Projekt**: [Repository](https://github.com/MrBruceKing/claude-black-hole-theme) · [Live-Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [Releases](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [Gästebuch](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **Das Original**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [Plugins](https://code.claude.com/docs/en/plugins) · [Plugin-Marktplätze](https://code.claude.com/docs/en/plugin-marketplaces) · [Plugins finden und installieren](https://code.claude.com/docs/en/discover-plugins)
- **Die Wissenschaft**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: Schwarze Löcher](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **Der Film**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
