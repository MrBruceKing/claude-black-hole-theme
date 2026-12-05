<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**A Claude Code plugin that puts a live, Interstellar-inspired black hole behind the Claude desktop app.**

It reads what Claude is doing (working, waiting for you, which model, how much of your limit is left) and turns it into gravity and light. Subagents orbit it, errors fire jets, and you can throw planets and stars at it.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.5.2-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#performance)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

**English** | [繁體中文](README.zh-TW.md) | [简体中文](docs/i18n/README.zh-CN.md) | [日本語](docs/i18n/README.ja.md) | [한국어](docs/i18n/README.ko.md) | [Español](docs/i18n/README.es.md) | [Français](docs/i18n/README.fr.md) | [Deutsch](docs/i18n/README.de.md) | [Português](docs/i18n/README.pt-BR.md) | [Русский](docs/i18n/README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="docs/demo-button.png" alt="▶ Try it in your browser" width="520"></a>

The same scene running live on the web, with controls to simulate Claude at work.

[![Claude at work in front of the black hole: tool calls fall into the disk while subagents orbit it](docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

If Gargantua in *Interstellar* stayed with you long after the credits, this one is for you. Rest your pointer on the disk and time slows down, a little like Miller's planet.

> A black hole you work in front of, with more of the real physics (a spinning hole's D-shaped shadow, frame dragging, the photon ring, tidal disruption, hot spots, jets, gravitational redshift at the horizon), and every effect driven by what Claude is actually doing. No buttons to learn: everything lives in the backdrop, the status line, the app's own speaker menu and a right-click menu for the sound.

## The status line

Under the prompt box, four readings at a glance: which machine, the 5-hour limit left, context size, and the turn timer that turns into the cache countdown once Claude answers, with a toast when 5 minutes are left.

![The status line under the prompt box, labeled](docs/status-line.jpg)

## Hear it

Turn sound on from the **speaker menu in the app's title bar** (Low / Mid / High volume, plus a separate ambience switch). Then right-click any message, or open `/config`, to pick an ambience and a done sound:

| Ambience | What you hear |
|---|---|
| **Quiet** (default) | For people who want the cues and almost nothing else. No drone, only a faint point of starlight every minute or so. It is the default because the best background sound is often almost none. |
| **Deep Space** | Space itself is silent. This is what it might sound like if it weren't: a low hum arriving from very far away, and now and then a glint of starlight, left or right. The sound of sitting at a viewport, watching the disk turn. |
| **Focus** | Brown noise: deeper and softer than white noise, like a distant waterfall or the hum of an airliner cabin. It covers the small sounds around you without asking for attention, which is why so many people study and code to it. No melody, nothing to follow. |
| **432 Hz Resonance** | A low, full resonance, like standing next to a great bell. The deep drone swells and settles about every 10 seconds but never goes silent; two long tones a hair apart, one left and one right, beat against each other in a fine shimmer. Now and then a singing bowl is struck, or its rim slowly rubbed into sound.<br>The story: tuned to A = 432, a little below today's standard 440. Some call it "Verdi's A"; some believe it is the frequency of the universe. |
| **528 Hz Bright** | Lighter and brighter than 432. The drone sits higher, its breath shallower and slower (about every 12 seconds), and the bowls ring clearer. For when you want a little light without being disturbed.<br>The story: 528 Hz comes from the Solfeggio legend, where it is called the "love frequency", said to bring calm and renewal. |

| Done sound | |
|---|---|
| **Classic** (default) | A E A E. An organ asking and answering, like a station chime: the work is done, come and look. The organ, because it is the instrument closest to space itself making a sound. |
| **Falling** | E B A. Three notes coming down to rest on A, like a landing after the mission. Quieter than Classic, more of a full stop. |

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

Try every ambience and both done sounds in the [web demo](https://mrbruceking.github.io/claude-black-hole-theme/web/): turn on 🔊 and the choices appear.

<details>
<summary>The story behind the sound</summary>

It started with one question: what do you want to hear while you work with Claude for hours? Not music; music pulls you along. A room. A sense of space around the work.

- **Made to be forgotten.** No beat, nothing sudden, the starlight rare and soft. The test was simple: you should notice it more when it stops than while it plays.
- **One palette.** Every ambience is built from the same few notes as the cues (A B C D E, with E coming up most), so when Claude finishes, the done sound lands inside the ambience instead of on top of it. The starlight sits an octave above the done motif, so it is never mistaken for Claude finishing.
- **Alive, not looped.** 432 and 528 each come in three close variants that take turns every 3 to 5 minutes, and the singing bowls keep their own time, like a second player in the room. Hours in, it still doesn't repeat.
- **Not a single recording.** Every layer is written like a line in a score (wave, pitch, volume, filter, tremolo, pan), and the app performs it live. There is no ambience audio file in the plugin; the app's own speaker menu sets the volume.
- **Carved by ear.** About fifty short drafts and two rounds of critique with Gemini as a second pair of ears, each one listened to and cut until nothing left in it asked for attention.
- **Lore, not medicine.** The stories around 432 and 528 are part of their charm; no health claims are made here. Pick the one your ears like.

</details>

## Highlights

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **It calls you when it needs you** | While a permission prompt or a question waits for you, the disk dims, a warm amber glow pulses around the photon ring and a fainter second ring lights up just outside it. Back at your desk, you see it at a glance. |
| 🧠 **Context gauge without a number** | The halo grows as the context fills. At 85% it turns red and starts a slow pulse, a nudge to compact. |
| ⛽ **Your 5-hour limit is its fuel** | The more of the limit you use, the thinner and dimmer the disk. Near empty, only the brightest streaks remain. When the 5-hour or weekly limit runs out, the hole collapses into a neutron star with sweeping pulsar beams until it resets. |
| 🕳️ **Subagents orbit as small black holes** | Each running subagent (up to three) circles the big hole with its own photon ring and lensing. When it finishes it spirals in over two seconds, the ring flares, the halo blazes and a gravitational wave rolls out. |
| 💤 **A cold cache puts it to sleep** | An hour after Claude's last answer, the prompt cache has expired: the disk burns down to a still, dim ring of embers, the photon ring and the halo sink to a faint, steady glow, and the sound turns to a low, dark breath. Send a message and it relights with a flash (and an organ chord, when the sound is on). |
| 🪐 **Throw planets** | Press and hold on the empty backdrop: a planet appears under your cursor. Let go gently and real gravity takes it round a few times in a tightening spiral, stretched and reddened by the tides. **Fling it fast and it slingshots away.** Up to three at once, each leaving a faint trail; they pull on each other, and subagent holes pull on them too. Nothing is ever seen crossing the horizon: a falling planet slows, reddens and fades at the edge, as a distant observer would see it. |

<details>
<summary>All 17 other effects: model colors, the gold edge light, quasars, supernovae, compaction rebound, throwing stars and an easter egg</summary>

### It shows you what Claude is doing

| | |
|---|---|
| ⚙️ **Working or idle** | The disk turns fast while Claude is busy and slows to a drift while it waits for you. |
| 🔥 **The longer it thinks, the hotter it burns** | From 30 seconds into a turn the inner disk heats up; after five minutes it glows blue-white. |
| ✨ **A gold light runs round the window** | While Claude works, a gold light travels slowly round the edge of the whole window, about once every 12 seconds, slowing as it passes the hole as if dragged by its gravity. While Claude waits for you it stops, and the whole frame breathes with the photon ring. |
| 🎨 **Tool calls in color** | Every tool call sends a clump of matter spiraling in from the rim, colored by kind: shell blue, file writes orange, web green, reads gray, shipping out red (git push, a release, a deploy, a message sent), delegation purple. The photon ring flashes as the clump falls in. |
| 🌈 **Each model has its own light** | Four tiers, low to high: Haiku cold blue, Sonnet jade green, Opus gold-white, Fable and above (Mythos too) violet-pink. A model it does not recognize gets Opus's light. Switch models and the disk slowly changes color. |
| ⚠️ **Errors fire jets** | A turn that ends in an error shoots two blue-white jets out of the poles. |
| 🗜️ **Compaction collapses and rebounds** | The hole shrinks and swallows its own disk in under a second, then rebounds in a flash: a shock wave ripples the starlight outward and the disk grows back from the inside, brighter than before. |
| 📈 **It grows with the session** | Up to 25% larger at 400 tool calls. A new session starts small again. |
| 🌀 **The busier it is, the faster it spins** | Real black holes spin, and so does this one. While Claude works it turns faster: the shadow flattens into a D on one side, as a spinning (Kerr) black hole's does, starlight is dragged around it, and the disk's inner edge moves in, leaving only thin streams falling across the gap. |
| 💫 **Every message leaves a hot spot** | Each message you send adds a bright spot circling just outside the disk's inner edge, like the flares seen around Sagittarius A*. It fades over a few minutes; up to three at once. |
| 🔆 **Full power turns it into a quasar** | About eight tool calls in quick succession and the disk flares, two long golden jets shoot out and the neighborhood lights up for a few seconds. |
| 🌟 **Milestones leave a supernova** | On the 5th, 15th, 50th and 100th turn, a distant star explodes and leaves a nebula that stays for the rest of the session. Each one is twice the size of the last. |

### Things to play with

| | |
|---|---|
| ⭐ **Throw a star** | Double-click: a star falls in, is torn into a glowing stream within three radii, wraps around and is swallowed in a tidal disruption flare. |
| ⏳ **Time dilation** | Hover over the disk and time slows down: the disk spins more slowly and reddens around your pointer. A click sends a gravitational wave. |
| 💥 **Easter egg** | Feed it three planets within fifteen seconds. |

### Atmosphere

| | |
|---|---|
| ☄️ **Comets** | Every three minutes or so a comet crosses the screen, its path bent by the hole, its tail pointing away from it. |
| 🌗 **Companion eclipse** | A companion star circles every two minutes. Behind the hole it is bent into arcs, and into a full ring when aligned. |

</details>

## Gallery: what triggers what

Captured from the [web demo](https://mrbruceking.github.io/claude-black-hole-theme/web/). Pointer effects (stars bending around your cursor, time slowing on the disk, the gravitational wave on click) only show in motion.

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/models.webp" alt="Each model has its own light" width="100%"><br><b>Each model has its own light</b><br><sub>Low to high: Haiku cold blue, Sonnet jade, Opus gold-white, Fable+ violet-pink</sub></td><td width="50%" valign="top"><img src="docs/gallery/waiting.webp" alt="Waiting for you" width="100%"><br><b>Waiting for you</b><br><sub>A permission prompt or question is open: the ring breathes</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="Compaction" width="100%"><br><b>Compaction</b><br><sub>Context is compacted: the disk is swallowed, then regrows</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.webp" alt="Context nearly full" width="100%"><br><b>Context nearly full</b><br><sub>Context at 85% of the limit: turns red and pulses right away</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/dormant.webp" alt="Dormant hole" width="100%"><br><b>Dormant hole</b><br><sub>An hour after the last answer (cache expired): still embers</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="Subagent done" width="100%"><br><b>Subagent done</b><br><sub>A subagent finishes: it spirals in, halo flares</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>About 8 tool calls in quick succession: golden jets</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Turns 5, 15, 50, 100: each nebula twice the size of the last</sub></td></tr>
</table>

<details>
<summary>More states: Error, Planets, Star, Neutron star</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="Error" width="100%"><br><b>Error</b><br><sub>A turn ends in an error: jets from the poles</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="Planets" width="100%"><br><b>Planets</b><br><sub>Press and hold, then let go or fling</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="Star" width="100%"><br><b>Star</b><br><sub>Double-click: it is torn into a stream</sub></td><td width="50%" valign="top"><img src="docs/gallery/neutron.webp" alt="Neutron star" width="100%"><br><b>Neutron star</b><br><sub>The 5-hour or weekly limit is used up</sub></td></tr>
</table>

</details>

## How it works

Nothing in the app is patched. It is all the regular Claude Code plugin API: a theme with an eight-pass GPU shader, a status line and hooks.

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the five ambience scenes, the dormant one and the wake chord, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, eight passes; only pass 3 touches every pixel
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
  pass 8  shapes (edge)       the gold edge light: four thin strips along the window's sides
  passes 4–8 draw only small squares or thin strips around what they show, which is why it runs on any GPU
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Bodies fly on real gravity.** Positions and velocities live in the buffer and are integrated every frame: two semi-implicit Euler substeps, a softened 1/r² pull from the main hole and from each subagent hole, a little drag so slow orbits decay into a spiral.
- **A shader can take at most eight numbers** from its plugin, so several signals are packed into one and unpacked on the GPU.
- **Lensing** is an analytic point-mass deflection, not a geodesic integration. The companion star is drawn at the lensed coordinate, so its arcs and Einstein ring come out of the same formula for free.
- **Disk rotation** is Keplerian with two cross-fading texture layers, so it never winds into thin rings even after hours.
- **Sound is numbers, not files.** The ambiences, the motifs and the wake chord are declared in the theme, so the app synthesizes them and its own speaker menu controls them. The only audio file is an opt-in extra (the merge chirp).

## Performance

`claude plugin validate` rates it **"runs on any GPU at 30 fps"**, its top tier. With Reduce Motion on, on mobile, or on a GPU that can't keep up, the app falls back to a matching still image.

## Install

> <i>“We’ll find a way… We always have.”</i><br>
> <sub><i>Interstellar</i> (2014)</sub>

Requirements: Claude Code 2.1.287 or later, and a GPU that can run theme shaders. The backdrop shows in the desktop app's Code tab; you can install it from the app or from the terminal.

**Desktop app**: click **+** next to the prompt box → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. Quit and reopen the app.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

The theme applies itself at the start of every session; `/blackhole` re-applies it. For sound, click the speaker in the title bar.

It is a regular Claude Code plugin and does not modify the app itself. Pick another theme to switch it off, or remove it with `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>Installed it but see no black hole?</summary>

- Check the version: `claude --version` should be 2.1.287 or later.
- The backdrop shows in the desktop app's **Code** tab, not in the chat tab or the terminal.
- With **Reduce Motion** turned on in your system settings, or on a GPU that can't keep up, the app shows a still image instead.
- Quit and reopen the app after installing, then type `/blackhole` to apply the theme again.
- No sound? Click the speaker in the title bar; the theme is silent until you turn it on there.

</details>

**Privacy**: everything runs on your computer and the plugin makes no network requests. It only sees event signals (tool names and counts, the model, context size and limits), never your prompts, your files or Claude's replies.

**Disclaimer**: a personal, unofficial plugin. It is not made, endorsed or supported by Anthropic.

## Settings

Asked at install, changeable any time in `/config`:

| Setting | Default | What it does |
|---|---|---|
| Context limit | 400,000 | Context size treated as full (halo size; red and pulsing from 85%) |
| Comets | on | A comet every three minutes or so |
| Companion eclipse | on | The companion star and its lensed arcs |
| Planet trails | on | Faint trails behind flying planets |
| Frosted glass | on | A light frosted pane between the hole and the chat; off for a crisp sky |
| Status line | on | The line under the prompt box |
| Merge chirp | off | A short rising chirp when a subagent's hole merges. It plays through your system speaker, outside the app's speaker menu |
| Ambience | quiet | What plays behind your work: quiet, deep space, focus, 432 resonance or 528 bright (see [Hear it](#hear-it)). A pick from the right-click menu overrides this |
| Done sound | classic | The organ motif when Claude finishes: classic (A E A E) or falling (E B A). Also in the right-click menu |
| Wake chord | on | An organ chord when you relight the dormant hole. It plays through the app's speaker menu, so you hear it only when the sound is on there |

## Roadmap

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> <sub><i>Interstellar</i> (2014)</sub>

Everything shipped so far keeps the top rating, "runs on any GPU". Heavier ideas will go behind a **High quality** setting for fast GPUs, off by default, so nobody's laptop pays for them.

**Heavier rendering (opt-in, fast GPUs)**

- [ ] Real ray tracing: integrate light paths through the [Kerr metric](https://en.wikipedia.org/wiki/Kerr_metric) of a spinning hole instead of the analytic lensing, the way the [DNGR renderer behind Interstellar](https://arxiv.org/abs/1502.03808) did
- [ ] Higher-order photon rings (the second and third images of the disk, thinner each time)
- [ ] Full relativistic color: gravitational redshift and [Doppler beaming](https://en.wikipedia.org/wiki/Relativistic_beaming) as a shift of the spectrum, not a tint
- [ ] A turbulent, higher-resolution disk with bloom
- [ ] Slowly drifting camera angles, from face-on to edge-on

**More cosmic phenomena**

- [ ] Planets colliding with each other: they merge, or shatter into a debris ring
- [ ] [Three-body](https://en.wikipedia.org/wiki/Three-body_problem) chaos: planets and subagent holes tugging each other until one is flung out
- [ ] [Binary black hole](https://en.wikipedia.org/wiki/Binary_black_hole) inspiral: two subagents that finish together circle each other faster and faster, then merge with a louder chirp
- [ ] [Kilonova](https://en.wikipedia.org/wiki/Kilonova): the out-of-fuel neutron star swallows a subagent hole
- [ ] [Ergosphere](https://en.wikipedia.org/wiki/Ergosphere) and the [Penrose process](https://en.wikipedia.org/wiki/Penrose_process): a planet skims the spinning hole and leaves faster than it came
- [ ] [Magnetar](https://en.wikipedia.org/wiki/Magnetar) flares on the neutron star
- [ ] [Microlensing](https://en.wikipedia.org/wiki/Gravitational_microlensing): background stars brighten as they slip behind the hole
- [ ] Jets that precess with the spin
- [ ] [Hawking radiation](https://en.wikipedia.org/wiki/Hawking_radiation) as a faint shimmer at the horizon (far too weak in reality, which is the joke)
- [ ] A [wormhole](https://en.wikipedia.org/wiki/Wormhole) easter egg

**Settings**

- [ ] Pick the context limit per model

Ideas and pull requests are welcome in [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues). Or just say hi in the [guestbook](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1).

## Credits and license

- **Author**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Code**: MIT, © 2026 Bruce Po Shu King. See [LICENSE](LICENSE).
- **Original idea**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) by Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: a black hole behind the Claude desktop app, and a context gauge around its shadow. Everything else in this repository is original.
- **Physics**: light bending around a [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) black hole (Karl Schwarzschild, 1916), the spin of a [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) black hole (Roy Kerr, 1963), the hot spots seen around [Sagittarius A*](https://en.wikipedia.org/wiki/Sagittarius_A*) and [tidal disruption events](https://en.wikipedia.org/wiki/Tidal_disruption_event). The lensing is an analytic approximation, not a full geodesic ray trace. Visual references: public scientific renderings of thin accretion disks, such as [NASA's black hole visualization](https://svs.gsfc.nasa.gov/13326).
- **Inspiration**: the film [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), directed by [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), with its [score](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) by [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) and physicist [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) as scientific advisor. Its black hole, Gargantua, is what made a whole generation picture one. No image, footage, music or other material from the film is used here, and this project has no connection with the film or its makers.
- **Font**: the watermark, the social preview and the demo's panel title are set in [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), an open-source typeface commissioned by the [Taiwan Space Agency](https://www.tasa.org.tw/en-US) and designed by [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), under the SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: color helper from Claude Code's plugin-authoring kit.
- **Built with** Claude (Anthropic) and Gemini (Google). Gemini drafted parts of the spin, frame dragging and compaction effects and reviewed the shader.

## Links

- **This project**: [repository](https://github.com/MrBruceKing/claude-black-hole-theme) · [live web demo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [releases](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [guestbook](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](CHANGELOG.md)
- **Inspired by**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [plugins](https://code.claude.com/docs/en/plugins) · [plugin marketplaces](https://code.claude.com/docs/en/plugin-marketplaces) · [discover and install plugins](https://code.claude.com/docs/en/discover-plugins)
- **The science**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: black holes](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **The film**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
