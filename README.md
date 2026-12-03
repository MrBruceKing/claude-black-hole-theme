<div align="center">

# Black Hole Theme

**A living black hole behind the Claude desktop app. It reads what Claude is doing (working, waiting for you, which model, how much of your limit is left) and turns it into gravity and light. Subagents orbit it, errors fire jets, and you can throw planets and stars at it.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.2.1-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#performance)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

**English** | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

**[▶ Try it in your browser](web/index.html)**: the same scene in a web page, with buttons to simulate Claude working.

![The black hole with its accretion disk, two subagent black holes orbiting on the right](docs/preview.jpg)

</div>

> A lighter, more playful take on [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). Same idea, a black hole you work in front of, rebuilt around **interaction and feedback** instead of physical accuracy. No buttons to learn: everything lives in the backdrop, the status line and the app's own speaker menu.

## Highlights

### It shows you what Claude is doing

| | |
|---|---|
| ⚙️ **Working or idle** | The disk turns fast while Claude is busy and slows to a drift while it waits for you. |
| 🔥 **The longer it thinks, the hotter it burns** | From 30 seconds into a turn the inner disk heats up; after five minutes it glows blue-white. |
| 🎨 **Tool calls in color** | Every tool call sends a clump of matter spiralling in from the rim, colored by kind: shell blue, file writes orange, web green, reads gray, outgoing messages red, delegation purple. The photon ring flashes as it falls in. |
| ✋ **It calls you when it needs you** | While a permission prompt or a question waits for you, the photon ring breathes slowly brighter and dimmer. Back at your desk, you see it at a glance. |
| 🧠 **Context gauge without a number** | The halo grows as the context fills. From 85% it turns red; from 90% it pulses slowly, a nudge to compact. |
| ⛽ **Your 5-hour limit is its fuel** | The more of the limit you use, the thinner and dimmer the disk. Near empty, only the brightest streaks remain. |
| 🌈 **Each model has its own light** | Opus burns gold-white, Sonnet amber, Haiku cold blue, Fable violet-pink. Switch models and the disk slowly changes color. |
| 🕳️ **Subagents orbit as small black holes** | Each running subagent (up to three) circles the big hole with its own photon ring and lensing. When it finishes it spirals in over two seconds, the ring flares, the halo blazes and a gravitational wave rolls out. |
| ⚠️ **Errors fire jets** | A turn that ends in an error shoots two blue-white jets out of the poles. |
| 🗜️ **Compaction eats the disk** | The whole disk is swallowed in under a second, then slowly grows back. |
| 📈 **It grows with the session** | Up to 25% larger at 400 tool calls. A new session starts small again. |
| ✴️ **Cold cache becomes a neutron star** | An hour after Claude's last answer, the prompt cache has expired: the hole collapses into a neutron star with sweeping pulsar beams. Send a message and it becomes a black hole again. |

### Things to play with

| | |
|---|---|
| 🪐 **Throw planets** | Press and hold on the empty backdrop: a planet appears under your cursor. Let go gently and real gravity takes it into a tightening spiral, stretched and reddened by the tides. **Fling it fast and it slingshots away.** Up to three at once, each leaving a faint trail, and subagent holes pull on them too. |
| ⭐ **Throw a star** | Double-click: a star falls in, is torn into a glowing stream within three radii, wraps around and is swallowed in a tidal disruption flare. |
| ⏳ **Time dilation** | Hover over the disk and time slows there: it turns slower and reddens around your pointer. A click sends a gravitational wave. |
| 💥 **Easter egg** | Feed it three planets within six seconds. |

### Atmosphere

| | |
|---|---|
| ☄️ **Comets** | Every half minute or so a comet crosses the screen, its path bent by the hole, its tail pointing away from it. |
| 🌗 **Companion eclipse** | A companion star circles every two minutes. Behind the hole it is bent into arcs, and into a full ring when aligned. |
| 🎵 **Space sound** | A deep hum with the odd starlight chime, plus a slow organ motif when Claude finishes (A E A E) or asks you something (B E). All through the **speaker menu in the app's title bar**, Low / Mid / High, with the hum switchable on its own. |
| 📊 **Status line** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`: your computer, the 5-hour limit left, context size, and a turn timer that becomes the cache countdown (toast at 5 minutes left). |

## Demo

| Subagents in orbit | Error jet | Compaction | Cache expired |
|---|---|---|---|
| ![Two small black holes orbiting the main one](docs/preview.jpg) | ![Blue-white jets from the poles](docs/error-jet.jpg) | ![The disk swallowed, only the ring left](docs/compact.jpg) | ![A neutron star with pulsar beams](docs/neutron.jpg) |

## Install

Requirements: Claude Code 2.1.287 or later (desktop app Code tab, or CLI), a GPU that plays theme shaders.

**Desktop app**: click **+** next to the prompt box → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. Quit and reopen the app.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
```

```bash
claude plugin install black-hole-theme@black-hole-theme
```

The theme applies itself at the start of every session; `/blackhole` re-applies it. For sound, click the speaker in the title bar.

## Settings

Asked at install, changeable any time in `/config`:

| Setting | Default | What it does |
|---|---|---|
| Context limit | 400,000 | Context size treated as full (halo size, red from 85%) |
| Comets | on | A comet every half minute or so |
| Companion eclipse | on | The companion star and its lensed arcs |
| Planet trails | on | Faint trails behind flying planets |
| Status line | on | The line under the prompt box |

## How it works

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
  pass 1  buffer (17×1)       disk phase and speed, turn length, neutron-star blend, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (240×150)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back → arcs → photon ring → trails → planets, star, comet
                              → horizon / neutron star → jets → disk front → subagent holes → tone map
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Bodies fly on real gravity.** Positions and velocities live in the buffer and are integrated every frame: two semi-implicit Euler substeps, a softened 1/r² pull from the main hole and from each subagent hole, a little drag so slow orbits decay into a spiral.
- **Eight numbers is the limit** a shader may take from its mod, so several signals are packed into one and unpacked on the GPU.
- **Lensing** is an analytic point-mass deflection, not a geodesic integration. The companion star is drawn at the lensed coordinate, so its arcs and Einstein ring come out of the same formula for free.
- **Disk rotation** is Keplerian with two cross-fading texture layers, so it never winds into thin rings even after hours.
- **Sound is numbers, not files.** The hum and the motif are declared in the theme, so the app synthesizes them and its own speaker menu controls them.

## Performance

`claude plugin validate`: **runs on any GPU at 30 fps**. Under Reduce Motion, on mobile, or on a GPU too slow for it, the app shows the matching still image instead.

## Compared with the original

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| Light paths | Ray-traced in Schwarzschild spacetime | Analytic lensing |
| Views | Five camera views, cycling | One composed view, plus a companion eclipse |
| Light mode | Photographic negative | Dark only, by design |
| Pointer | Time dilation; click feeds a stream | Time dilation; click sends a wave; **throw planets and stars** |
| Claude at work | Streams of matter, ring flashes | **Disk speed, turn heat, colored tool clumps** |
| Waiting for you | None | **Breathing photon ring** |
| Model / limits | None | **Disk color per model; disk thins as the 5-hour limit runs out** |
| Subagents | None | **Small black holes in orbit, merging when done** |
| Errors / compaction | None | **Polar jets / disk swallowed and regrown** |
| Cold cache | Scene redshifted | **Collapses into a neutron star** |
| Sound | None | **Space hum and organ motif via the app's speaker menu** |
| Status line | None | **Machine · 5h limit · context · cache countdown** |

If you want physical accuracy and many views, use the original. If you want something lighter that reacts to you, use this one.

## Roadmap

- [ ] Animated GIF for this README
- [ ] Planets colliding with each other
- [ ] Pick the context limit per model
- [ ] English comments throughout the shader

## Credits

- Concept, and the idea of a context gauge around the shadow: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) (MIT).
- Visual references: public scientific renderings of thin accretion disks around a Schwarzschild black hole.
- `hooks/make-colors.js` comes from Claude Code's plugin-authoring kit.
- Everything else in this repository is original.

## License

[MIT](LICENSE)
