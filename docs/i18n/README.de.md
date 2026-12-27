<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>Geh nicht gelassen in die gute Nacht<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Ein Claude-Code-Plugin, das ein lebendiges, von Interstellar inspiriertes Schwarzes Loch hinter die Claude-Desktop-App setzt.**

Es liest, was Claude gerade tut (arbeiten, auf dich warten, welches Modell, wie viel von deinem Limit übrig ist), und verwandelt es in Schwerkraft und Licht. Subagenten umkreisen es, Fehler feuern Jets, und du kannst Planeten und Sterne hineinwerfen.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.6.3-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#kosten-und-grenzen)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)
[![validates](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-validates.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)
[![reach](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-reach.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | **Deutsch** | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Im Browser ausprobieren" width="520"></a>

Dieselbe Szene als Webseite, mit Schaltflächen, die Claudes Arbeit simulieren.

[![Claude arbeitet vor dem Schwarzen Loch: Tool-Aufrufe fallen in die Scheibe, Subagenten kreisen darum](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

> **Neu in 1.6: ein großes visuelles Upgrade.** Es sieht jetzt aus wie ein echtes Schwarzes Loch, nicht wie ein dunkler Stern. Die ferne Seite der Scheibe wird über den Schatten gebogen und legt sich wie ein Hut eng darum, die Unterseite der Scheibe glimmt schwach darunter, der Photonenring ist eine feine Linie, und die Seite der Scheibe, die auf dich zukommt, ist deutlich heller als die, die sich entfernt. Alle Effekte bleiben, und es läuft weiter auf jeder GPU. [Was sich geändert hat](../../CHANGELOG.md)

![Vorher und nachher: links 1.5, rechts 1.6](../compare-1.5-1.6.jpg)

Wenn dich Gargantua aus *Interstellar* nicht mehr losgelassen hat, ist das hier für dich. Lass den Zeiger auf der Scheibe ruhen und die Zeit verlangsamt sich, ein bisschen wie auf Millers Planet.

> Ein Schwarzes Loch, vor dem du arbeitest, mit mehr echter Physik (der D-förmige Schatten eines rotierenden Lochs, Frame-Dragging, der Photonenring, Gezeitenzerreißung, Hotspots, Jets, gravitative Rotverschiebung am Horizont), und jeder Effekt folgt dem, was Claude gerade tut. Keine Bedienelemente, die du erst lernen müsstest: Alles steckt im Hintergrund, in der Statuszeile, im Lautsprechermenü der App und in einem Rechtsklickmenü für den Ton.

## Die Statuszeile

Unter dem Eingabefeld vier Werte auf einen Blick: welcher Rechner, was vom 5-Stunden-Limit übrig ist, die Kontextgröße und der Durchgangs-Timer, der nach Claudes Antwort zum Cache-Countdown wird, mit einem Hinweis, wenn noch 5 Minuten bleiben.

![Die Statuszeile unter dem Eingabefeld, jedes Feld beschriftet](../../docs/status-line.jpg)

## Hören

Schalte den Ton über das **Lautsprechermenü in der Titelleiste der App** ein (Lautstärke Low / Mid / High, plus ein eigener Schalter für die Ambience). Klicke dann mit der rechten Maustaste auf eine beliebige Nachricht oder öffne `/config`, um eine Ambience und einen Done sound auszuwählen:

| Ambience | Was du hörst |
|---|---|
| **Quiet** (Stille, Standard) | Kein Bordun, nur etwa einmal pro Minute ein leiser Lichtpunkt. |
| **Deep Space** | Ein weites, tiefes Summen über langsam atmendem Vakuumrauschen und ab und zu ein fernes Sternenfunkeln links oder rechts. |
| **Voyager** | Ein warmes analoges Space-Pad aus offenen Quinten und Nonen. Ohne Glocken, Klangschalen oder Takt. |
| **Focus** | Braunes Rauschen, wie ein ferner Wasserfall, das die kleinen Geräusche um dich zudeckt. |
| **432 Hz Resonance** (432-Hz-Resonanz) | Ein tiefer, voller Bordun, der langsam an- und abschwillt, dazu ab und zu eine Klangschale. |
| **528 Hz Bright** (528 Hz Hell) | Ein höherer, leichterer Bordun mit Klangschalen, die klar und hell klingen. |

| Done sound | |
|---|---|
| **Classic** (Standard) | A E A E. Eine Orgel, die fragt und antwortet, wie der Gong einer Raumstation: Die Arbeit ist fertig, komm schauen. Die Orgel, weil sie dem Klang des Weltraums selbst am nächsten kommt. |
| **Falling** | E B A. Drei Töne, die sich auf A niederlassen, wie eine Landung nach der Mission. Leiser als Classic, eher ein Schlusspunkt. |

Du arbeitest an zwei Computern gleichzeitig? Gib jedem einen anderen Done sound, dann hörst du sofort, welcher dich gerade zurückruft.

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

Probiere alle Ambiences und beide Done sounds in der [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) aus: 🔊 einschalten, dann erscheinen die Optionen.

Warum jede Klangwelt so klingt (Deep Space, Voyager, Focus, 432, 528) und wie der Klang entworfen wurde → [../design.md](../design.md)

## Highlights

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Früher blickten wir zum Himmel und fragten uns nach unserem Platz zwischen den Sternen<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Es ruft dich, wenn es dich braucht** | Solange eine Berechtigungsabfrage oder eine Frage auf dich wartet, dimmt die Scheibe ab, ein warmes bernsteinfarbenes Glühen pulsiert um den Photonenring und direkt außerhalb leuchtet ein schwächerer zweiter Ring auf. Zurück am Schreibtisch siehst du es auf einen Blick. |
| 🧠 **Kontextanzeige ohne Zahl** | Der Halo wächst mit dem Kontext. Bei 85 % wird er rot und beginnt langsam zu pulsieren: ein Hinweis zum Verdichten. |
| ⛽ **Dein 5-Stunden-Limit ist sein Treibstoff** | Je mehr vom Limit du verbrauchst, desto dünner und dunkler die Scheibe. Fast leer bleiben nur die hellsten Streifen. Wenn das 5-Stunden- oder Wochenlimit aufgebraucht ist, kollabiert das Loch zu einem Neutronenstern mit kreisenden Pulsarstrahlen, bis das Limit zurückgesetzt wird. |
| 🕳️ **Subagenten kreisen als kleine Schwarze Löcher** | Jeder laufende Subagent (bis zu drei) umkreist das große Loch mit eigenem Photonenring und eigener Linsenwirkung. Ist er fertig, stürzt er in zwei Sekunden spiralförmig hinein, der Ring flammt auf, der Halo lodert und eine Gravitationswelle rollt hinaus. |
| 💤 **Ein kalter Cache legt es schlafen** | Eine Stunde nach Claudes letzter Antwort ist der Prompt-Cache abgelaufen: Die Scheibe brennt zu einem stillen, schwachen Ring aus Glut herunter, Photonenring und Halo sinken auf ein leises, gleichmäßiges Leuchten, und der Ton wird zu einem tiefen, dunklen Atem. Schick eine Nachricht, und es flammt mit einem Blitz wieder auf (und mit einem Orgelakkord, wenn der Ton an ist). |
| 🪐 **Planeten werfen** | Auf dem leeren Hintergrund gedrückt halten: Ein Planet erscheint unter deinem Cursor. Lass sanft los, und echte Schwerkraft zieht ihn ein paar Runden in eine sich verengende Spirale, von den Gezeiten gedehnt und gerötet. **Schleudere ihn schnell, und er katapultiert sich davon.** Bis zu drei gleichzeitig, jeder mit einer schwachen Spur; sie ziehen einander an, und auch Subagenten-Löcher ziehen an ihnen. Nichts ist je beim Überqueren des Horizonts zu sehen: Ein fallender Planet wird am Rand langsamer, rötet sich und verblasst, genau wie aus Sicht eines fernen Beobachters. |

<details>
<summary>Alle 16 weiteren Effekte: Farben je Modell, das goldene Randlicht, Quasare, Supernovae, Rückprall nach dem Verdichten, Sterne werfen und ein Easter Egg</summary>

### Es zeigt dir, was Claude gerade tut

| | |
|---|---|
| ⚙️ **Arbeit oder Leerlauf** | Die Scheibe dreht sich schnell, solange Claude beschäftigt ist, und driftet langsam, wenn Claude auf dich wartet. |
| 🔥 **Je länger Claude nachdenkt, desto heißer glüht es** | Ab 30 Sekunden in einem Durchgang heizt sich die innere Scheibe auf; nach fünf Minuten glüht sie blauweiß. |
| ✨ **Ein goldenes Licht läuft um das Fenster** | Während Claude arbeitet, kreist ein goldenes Licht am Fensterrand, sodass du auf einen Blick siehst, dass es noch läuft. Wenn du dran bist oder Claude auf deine Entscheidung wartet, atmet stattdessen der Rahmen langsam. Bei geöffneter Seitenleiste läuft das Licht links hinter ihr durch. |
| 🎨 **Tool-Aufrufe in Farbe** | Jeder Tool-Aufruf schickt einen Materieklumpen vom Rand spiralförmig nach innen, gefärbt nach Art: Shell blau, Dateischreiben orange, Web grün, Lesen grau, alles, was rausgeht, rot (git push, Release, Deploy, gesendete Nachricht), Delegation violett. Beim Einfallen blitzt der Photonenring auf. |
| 🌈 **Jedes Modell hat sein eigenes Licht** | Vier Stufen, von niedrig nach hoch: Haiku kaltblau, Sonnet jadegrün, Opus goldweiß, Fable und darüber (auch Mythos) violettrosa. Ein unbekanntes Modell bekommt das Licht von Opus. Wechselst du das Modell, ändert die Scheibe langsam ihre Farbe. |
| ⚠️ **Fehler feuern Jets** | Ein Durchgang, der mit einem Fehler endet, schießt zwei blauweiße Jets aus den Polen. |
| 🗜️ **Verdichtung kollabiert und schnellt zurück** | Das Loch schrumpft und verschluckt seine eigene Scheibe in unter einer Sekunde, schnellt dann in einem Blitz zurück: Eine Stoßwelle lässt das Sternenlicht nach außen kräuseln, und die Scheibe wächst von innen wieder nach, heller als zuvor. |
| 📈 **Es wächst mit der Sitzung** | Bis zu 25 % größer bei 400 Tool-Aufrufen. Eine neue Sitzung beginnt wieder klein. |
| 🌀 **Je beschäftigter, desto schneller rotiert es** | Echte Schwarze Löcher rotieren, und dieses tut es auch. Während Claude arbeitet, dreht es sich schneller: Der Schatten flacht auf einer Seite zu einem D ab, wie bei einem rotierenden (Kerr-)Schwarzen Loch, Sternenlicht wird mitgerissen, und der innere Rand der Scheibe rückt nach innen, sodass nur dünne Ströme über die Lücke fallen. |
| 💫 **Jede Nachricht hinterlässt einen Hotspot** | Jede Nachricht, die du sendest, fügt einen hellen Fleck hinzu, der direkt außerhalb des inneren Scheibenrands kreist, wie die Flares um Sagittarius A*. Er verblasst über ein paar Minuten; bis zu drei gleichzeitig. |
| 🔆 **Volle Leistung macht es zum Quasar** | Etwa acht Tool-Aufrufe kurz hintereinander und die Scheibe flammt auf, zwei lange goldene Jets schießen heraus und die Umgebung leuchtet für ein paar Sekunden auf. |
| 🌟 **Meilensteine hinterlassen eine Supernova** | Beim 5., 15., 50. und 100. Durchgang explodiert ein ferner Stern und hinterlässt einen Nebel, der für den Rest der Sitzung bleibt. Jeder ist doppelt so groß wie der vorige. |

### Zum Spielen

| | |
|---|---|
| ⭐ **Einen Stern werfen** | Doppelklick: Ein Stern fällt hinein, wird innerhalb von drei Radien zu einem glühenden Strom zerrissen, wickelt sich um das Loch und wird in einem Gezeitenzerreißungs-Blitz verschluckt. |
| ⏳ **Zeitdilatation** | Fahre über die Scheibe, und die Zeit verlangsamt sich dort: Sie dreht sich langsamer und rötet sich um deinen Zeiger. Ein Klick sendet eine Gravitationswelle. |

### Atmosphäre

| | |
|---|---|
| ☄️ **Kometen** | Etwa alle drei Minuten zieht ein Komet über den Bildschirm, seine Bahn vom Loch gekrümmt, sein Schweif vom Loch weg gerichtet. |
| 🌗 **Begleiter-Finsternis** | Alle zwei Minuten umkreist ein Begleitstern das Loch. Dahinter wird er zu Bögen verbogen, bei exakter Ausrichtung zu einem vollen Ring. |

</details>

## Galerie: was was auslöst

Aufnahmen aus der [Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/). Zeiger-Effekte (Sternenlicht, das sich um den Cursor biegt, verlangsamte Zeit auf der Scheibe, die Gravitationswelle beim Klick) sieht man nur in Bewegung.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Jedes Modell hat sein eigenes Licht" width="100%"><br><b>Jedes Modell hat sein eigenes Licht</b><br><sub>Von niedrig nach hoch: Haiku kaltblau, Sonnet jadegrün, Opus goldweiß, Fable+ violettrosa</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="Wartet auf dich" width="100%"><br><b>Wartet auf dich</b><br><sub>Eine Freigabe oder Frage ist offen: der Ring atmet</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Kompaktierung" width="100%"><br><b>Verdichtung</b><br><sub>Der Kontext wird verdichtet: die Scheibe wird verschluckt und wächst nach</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Kontext fast voll" width="100%"><br><b>Kontext fast voll</b><br><sub>Kontext bei 85 % des Limits: sofort rot und pulsierend</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Ruhendes Loch" width="100%"><br><b>Ruhendes Loch</b><br><sub>Eine Stunde nach der letzten Antwort (Cache abgelaufen): stille Glut</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Subagent fertig" width="100%"><br><b>Subagent fertig</b><br><sub>Er stürzt spiralförmig hinein, der Halo flammt auf</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Etwa 8 Tool-Aufrufe kurz hintereinander: goldene Jets</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Durchgänge 5, 15, 50, 100: jeder Nebel doppelt so groß wie der vorige</sub></td></tr>
</table>

<details>
<summary>Weitere Zustände: Fehler, Planeten, Stern, Neutronenstern</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Fehler" width="100%"><br><b>Fehler</b><br><sub>Ein Durchgang endet mit Fehler: Jets aus den Polen</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planeten" width="100%"><br><b>Planeten</b><br><sub>Du: gedrückt halten, dann loslassen oder schleudern</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Stern" width="100%"><br><b>Stern</b><br><sub>Du: Doppelklick; Gezeiten zerreißen ihn</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Neutronenstern" width="100%"><br><b>Neutronenstern</b><br><sub>Das 5-Stunden- oder Wochenlimit ist aufgebraucht</sub></td></tr>
</table>

</details>

## Funktionsweise

An der App wird nichts gepatcht. Alles läuft über die normale Plugin-API von Claude Code: ein Theme mit einem GPU-Shader in acht Durchgängen, eine Statuszeile und Hooks. Wie es gebaut ist → [../design.md](../design.md)

## Kosten und Grenzen

- `claude plugin validate`: **läuft auf jeder GPU mit 30 fps**. Bei aktivierter Bewegungsreduzierung, auf Mobilgeräten oder auf einer zu langsamen GPU zeigt die App stattdessen das passende Standbild.
- Getestet auf macOS (Apple Silicon) und Windows (integrierte / Einsteiger-Laptop-GPU).
- Solange das Fenster sichtbar ist, läuft ein GPU-Shader, daher kann es auf einem Laptop mehr Akku verbrauchen.
- Es ist ein normales Claude-Code-Plugin und verändert die App selbst nicht. Ein anderes Theme wählen schaltet es ab, entfernen mit `claude plugin uninstall black-hole-theme@black-hole-theme`.
- Nach einem Update der Claude-App kann ein Effekt eine Weile falsch aussehen, bis das Plugin nachzieht.

## Was es nicht tut

- Keine Datensammlung und keine Netzwerkanfragen.
- Keine Änderungen am Chat-Layout, und es liest nie deine Prompts, deine Dateien oder Claudes Antworten.
- Keine eigene Farbauswahl: Jede Farbe bedeutet etwas (das Modell, das Werkzeug, der Kontext, der rot wird), eigene Farben würden diese Signale verwischen.
- Keine Heilversprechen für die Klänge.

## Installation

> <i>“We’ll find a way… We always have.”</i><br>
> Wir finden einen Weg. Das haben wir immer<br>
> <sub><i>Interstellar</i> (2014)</sub>

Voraussetzungen: Claude Code 2.1.287 oder neuer und eine GPU, die Theme-Shader ausführt. Der Hintergrund erscheint im Code-Tab der Desktop-App; installieren lässt er sich in der App oder im Terminal.

**Desktop-App**: Klicke auf **+** neben dem Eingabefeld → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. App beenden und neu öffnen.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

Das Theme wird zu Beginn jeder Sitzung automatisch angewendet; `/blackhole` wendet es erneut an. Für Ton klicke auf den Lautsprecher in der Titelleiste.

<details>
<summary>Installiert, aber kein Schwarzes Loch zu sehen?</summary>

- Prüfe die Version: `claude --version` sollte 2.1.287 oder neuer sein.
- Der Hintergrund erscheint im **Code**-Tab der Desktop-App, nicht im Chat-Tab und nicht im Terminal.
- Wenn in deinen Systemeinstellungen **Bewegung reduzieren** aktiv ist oder die GPU nicht mithält, zeigt die App stattdessen ein Standbild.
- Beende die App nach der Installation und öffne sie neu, dann gib `/blackhole` ein, um das Theme erneut anzuwenden.
- Kein Ton? Klicke auf den Lautsprecher in der Titelleiste; das Theme bleibt stumm, bis du es dort einschaltest.

</details>

**Datenschutz**: Alles läuft lokal auf deinem Rechner und das Plugin sendet keinerlei Netzwerkanfragen. Es sieht nur Ereignissignale (Tool-Namen und -Anzahl, das Modell, Kontextgröße und -limits), niemals deine Prompts, deine Dateien oder Claudes Antworten. Das einzige Programm, das es ausführt, ist `scutil --get ComputerName` (außerhalb von macOS `hostname`), einmal pro Sitzung, um den Rechnernamen in der Statuszeile anzuzeigen.

**Hinweis**: Ein persönliches, inoffizielles Plugin. Es wird weder von Anthropic entwickelt noch unterstützt oder empfohlen.

## Einstellungen

Werden bei der Installation abgefragt und lassen sich jederzeit in `/config` ändern:

| Einstellung | Standard | Wirkung |
|---|---|---|
| Context limit | 400.000 | Kontextgröße, die als voll gilt (Halo-Größe; ab 85 % rot und pulsierend) |
| Comets | an | Etwa alle drei Minuten ein Komet |
| Companion eclipse | an | Der Begleitstern und seine durch den Linseneffekt gekrümmten Bögen |
| Planet trails | an | Schwache Spuren hinter fliegenden Planeten |
| Frosted glass | an | Eine leichte Milchglasschicht zwischen Loch und Chat; aus für einen gestochen scharfen Himmel |
| Message opacity (%) | 80 | Deckkraft der Nachrichtenkarten über dem Loch, frei wählbar von 0 (volltransparent) bis 100 (deckend) |
| Status line | an | Die Zeile unter dem Eingabefeld |
| Merge chirp | aus | Ein kurzes ansteigendes Zirpen, wenn das Loch eines Subagenten verschmilzt. Läuft über den Systemlautsprecher, unabhängig vom Lautsprechermenü der App |
| Ambience | quiet | Was im Hintergrund während deiner Arbeit läuft: quiet, deep space, voyager, focus, 432 resonance oder 528 bright (siehe [Hören](#hören)). Eine Auswahl im Rechtsklickmenü hat Vorrang vor dieser Einstellung |
| Done sound | classic | Das Orgelmotiv, wenn Claude fertig ist: classic (A E A E) oder falling (E B A). Auch im Rechtsklickmenü |
| Wake chord | an | Ein Orgelakkord, wenn du das ruhende Loch wieder entfachst. Läuft über das Lautsprechermenü der App, du hörst ihn also nur, wenn dort der Ton an ist |

## Roadmap

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> Die Menschheit wurde auf der Erde geboren. Sie war nie dazu bestimmt, hier zu sterben<br>
> <sub><i>Interstellar</i> (2014)</sub>

Alles, was bisher dabei ist, behält die Bestnote „läuft auf jeder GPU“. Aufwendigere Ideen kommen hinter eine Einstellung **Hohe Qualität** für schnelle GPUs, standardmäßig aus, damit kein Laptop darunter leidet.

**Aufwendigeres Rendering (optional, schnelle GPUs)**

- [ ] Echtes Raytracing: Lichtwege durch die [Kerr-Metrik](https://en.wikipedia.org/wiki/Kerr_metric) eines rotierenden Lochs integrieren statt der analytischen Linse, so wie es der [DNGR-Renderer hinter Interstellar](https://arxiv.org/abs/1502.03808) getan hat
- [ ] Photonenringe höherer Ordnung (das zweite und dritte Bild der Scheibe, jeweils dünner)
- [ ] Volle relativistische Farbe: Gravitationsrotverschiebung und [Doppler-Beaming](https://en.wikipedia.org/wiki/Relativistic_beaming) als Verschiebung des Spektrums, nicht als Tönung
- [ ] Eine turbulente, höher aufgelöste Scheibe mit Bloom
- [ ] Langsam driftende Kamerawinkel, von frontal bis seitlich

**Mehr kosmische Phänomene**

- [ ] Planeten, die ineinander krachen: Sie verschmelzen oder zersplittern zu einem Trümmerring
- [ ] [Dreikörper](https://en.wikipedia.org/wiki/Three-body_problem)-Chaos: Planeten und Subagenten-Löcher zerren aneinander, bis eines hinausgeschleudert wird
- [ ] Spiralbewegung eines [binären Schwarzen Lochs](https://en.wikipedia.org/wiki/Binary_black_hole): Zwei Subagenten, die gleichzeitig fertig werden, kreisen immer schneller umeinander und verschmelzen dann mit einem lauteren Chirp
- [ ] [Kilonova](https://en.wikipedia.org/wiki/Kilonova): Der Neutronenstern ohne Treibstoff verschluckt ein Subagenten-Loch
- [ ] [Ergosphäre](https://en.wikipedia.org/wiki/Ergosphere) und [Penrose-Prozess](https://en.wikipedia.org/wiki/Penrose_process): Ein Planet streift das rotierende Loch und verlässt es schneller, als er kam
- [ ] [Magnetar](https://en.wikipedia.org/wiki/Magnetar)-Ausbrüche auf dem Neutronenstern
- [ ] [Mikrolinsen](https://en.wikipedia.org/wiki/Gravitational_microlensing): Hintergrundsterne werden heller, wenn sie hinter dem Loch vorbeiziehen
- [ ] Jets, die mit der Rotation präzedieren
- [ ] [Hawking-Strahlung](https://en.wikipedia.org/wiki/Hawking_radiation) als schwaches Flimmern am Horizont (in Wirklichkeit viel zu schwach, das ist der Witz)
- [ ] Ein [Wurmloch](https://en.wikipedia.org/wiki/Wormhole)-Easter-Egg

**Einstellungen**

- [ ] Kontextlimit pro Modell wählen

Ideen und Pull Requests sind in den [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) willkommen. Oder sag einfach Hallo im [Gästebuch](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1).

## Danksagung und Lizenz

- **Autor**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Code**: MIT, © 2026 Bruce Po Shu King. Siehe [LICENSE](../../LICENSE).
- **Ursprüngliche Idee**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) von Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: ein Schwarzes Loch hinter der Claude-Desktop-App und eine Kontextanzeige rund um seinen Schatten. Alles andere in diesem Repository ist Eigenentwicklung.
- **Physik**: die Lichtablenkung um ein [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric)-Loch (Karl Schwarzschild, 1916), die Rotation eines [Kerr](https://en.wikipedia.org/wiki/Kerr_metric)-Lochs (Roy Kerr, 1963), die Hotspots rund um [Sagittarius A*](https://en.wikipedia.org/wiki/Sagittarius_A*) und [Gezeitenzerreißungsereignisse](https://en.wikipedia.org/wiki/Tidal_disruption_event). Die Linse ist eine analytische Näherung, kein vollständiges Geodäten-Raytracing. Visuelle Vorbilder: öffentliche wissenschaftliche Darstellungen dünner Akkretionsscheiben, etwa die [Schwarzes-Loch-Visualisierung der NASA](https://svs.gsfc.nasa.gov/13326).
- **Visuelle Vorbilder für 1.6**: [Kerr Black Hole](https://threejs.cc/en/item/kerr-black-hole-fable-52/) und [Pocket Black Hole](https://threejs.cc/en/item/pocket-black-hole-fable-52/) ([Live-Demo](https://paulgegenyi.com/blackhole/)), beide auf threejs.cc. Screenshots wurden bei gleicher Neigung nebeneinander verglichen, mit Gemini als zweitem Paar Augen, um Hut, Ring und Helligkeit abzustimmen. Code oder Bilder daraus werden nicht verwendet. Wo die gebogene Scheibe landet, ist an die analytische Linsennäherung von [Beloborodov (2002)](https://arxiv.org/abs/astro-ph/0202199) angepasst.
- **Inspiration**: der Film [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014) unter der Regie von [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), mit der [Filmmusik](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) von [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) und dem Physiker [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) als wissenschaftlichem Berater. Sein Schwarzes Loch Gargantua hat einer ganzen Generation ein Bild davon gegeben. Hier werden weder Bilder, Filmmaterial, Musik noch sonstiges Material aus dem Film verwendet, und dieses Projekt steht in keiner Verbindung zum Film oder seinen Machern.
- **Schrift**: Wasserzeichen, Social-Vorschau und der Panel-Titel der Demo sind in [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter) gesetzt, einer Open-Source-Schrift im Auftrag der [taiwanischen Raumfahrtagentur](https://www.tasa.org.tw/en-US), gestaltet von [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), unter der SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: Farbhelfer aus dem Plugin-Entwicklungskit von Claude Code.
- **Entstanden mit** Claude (Anthropic) und Gemini (Google). Gemini hat Teile der Effekte für Rotation, Frame-Dragging und Verdichtung entworfen und den Shader geprüft.

## Links

- **Dieses Projekt**: [Repository](https://github.com/MrBruceKing/claude-black-hole-theme) · [Live-Web-Demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [Releases](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [Gästebuch](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **Inspiriert von**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [Plugins](https://code.claude.com/docs/en/plugins) · [Plugin-Marktplätze](https://code.claude.com/docs/en/plugin-marketplaces) · [Plugins finden und installieren](https://code.claude.com/docs/en/discover-plugins)
- **Die Wissenschaft**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: Schwarze Löcher](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **Der Film**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
