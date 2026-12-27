# Changelog

All notable changes to Black Hole Theme. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [1.7.0] - 2026-12-27

A sound upgrade: six ambience scenes now, with a new pure warm analog space pad (**Voyager**), a deeper, cleaner contrast for **Deep Space**, and a retuned **Focus** bed.

### Added
- **Voyager ambience (6th scene).** A pure warm analog space pad tuned to A = 440, with no noise, no bells, no bowls and no beat. Three open-fifth and open-ninth chords (`Dsus2` → `Am9` → `Gadd9`) fade slowly into one another every 3 to 5 minutes, shaped by sweeping low-pass filters and gentle stereo micro-detuning.

### Changed
- **Deep Space sharpened for contrast.** Deepened the A1 / E2 open-fifth hum and gave the vacuum brown noise a slow low-pass breath (130 to 260 Hz) alongside soft left/right distant starlight, keeping it cold and vast against Voyager's warm analog chords.
- **Focus retuned to match the cues.** Shifted its faint underlying low A from 54 / 108 Hz to 55 / 110 Hz (with a whisper of 164.81 Hz), so the done and ask motifs land cleanly in tune over the brown noise.
- **Design notes (EN & zh-TW)** expanded with the principles behind the sound and visuals: ambient & generative music, spectral carving, open-fifth/ninth harmony, subtractive synthesis with micro-detuning, and Calm Technology.

## [1.6.3] - 2026-12-25

The hole now follows what is really going on. It used to change only when something happened, so a state could get stuck when the event that ends it never came. Every 5 seconds it now also checks what the engine says (local reads: no tokens, no network) and redraws only on a change.

### Fixed
- **Still red after a compaction.** The halo shrinks back within seconds instead of staying red until the next reply.
- **Never red on models with a smaller context window.** Full is now the `Context limit` setting or the model's own window, whichever is smaller. The status line's ⚠ follows.
- **Still a neutron star after the limit reset.** It turns back at the reset time, and the 5-hour figure returns to 100%.
- **A 5-minute prompt cache counted as an hour.** The countdown and the dormant hole use the expiry the engine gives.
- A message that was blocked no longer leaves the disk spinning fast and the timer running.
- Changing the model while idle recolors the hole at once, not at the next message.
- A subagent that was killed no longer stays in orbit, and a background subagent stays when you stop the main turn.
- `/clear` starts the size, the countdown and the dormancy over, sound included. `/resume` picks up that conversation's own countdown.
- After you switch to another theme, the hole no longer takes the screen back when it goes dormant, changes ambience or reloads. `/blackhole` brings it back.
- Reloading the plugin in the middle of a turn no longer shows it idle (if the turn was waiting on a subagent, from its next tool call).
- After a laptop sleep past the cache expiry, the countdown no longer freezes at the old time.
- A 5-hour figure the engine no longer reports is taken off the status line.

### Added
- Tests for these cases: `claude plugin test .`

## [1.6.2] - 2026-12-14

### Changed
- **`Message opacity` now accepts any value from `0` to `100`** (default `80`) instead of four fixed presets, so you can tune message card transparency freely in `/config` (0 = fully transparent, 100 = solid).

## [1.6.1] - 2026-12-14

### Added
- **Translucent message cards (`Message opacity` in `/config`).** Message cards (assistant replies, user messages, and tool blocks) now default to 80% opacity so the black hole stays visible behind long conversations while text remains crisp. Adjustable to `70%`, `80%`, `90%`, or `100%` (solid) in `/config`.

### Changed
- README (all ten languages): added `mods.aidojo.si` catalogue badges (`validates` and `reach`), documented the new `Message opacity` setting, and noted verified cross-platform testing on macOS (Apple Silicon) and Windows (integrated / entry-level laptop GPU).

## [1.6.0] - 2026-12-13

A big visual upgrade: the hole now looks like a real black hole, not a dark star. Every effect works as before, and it still runs on any GPU.

### Changed
- **The far side of the disk wraps over the shadow.** Gravity bends the light from behind the hole up and over it, so the back of the disk now sits on top of the shadow like a hat that hugs it, instead of a flat ellipse with a thin arc. Tool clumps follow the bend.
- **The underside glows below.** Under the shadow, where the near disk does not cover, the disk's underside shows as a soft glow with no streaks, so it reads as gas, not glass.
- **A finer photon ring.** The ring is a thin line now, and the two subrings outside it are fainter. It still flares on tool calls, merges and the tidal disruption, and still breathes while waiting for you.
- **Left bright, right dim.** The side of the disk coming toward you is clearly brighter than the side moving away (Doppler beaming), and the halo, the ring and the hot spots follow.
- The near disk now hides the photon ring behind it more fully.
- The old thin arcs above and below the shadow are gone; the hat and the underside glow replace them.
- Web demo: the same look.
- README (all ten languages): a note on the upgrade, new pictures, and the visual references below.

### Credits
- Visual references: [Kerr Black Hole](https://threejs.cc/en/item/kerr-black-hole-fable-52/) and [Pocket Black Hole](https://threejs.cc/en/item/pocket-black-hole-fable-52/) ([live demo](https://paulgegenyi.com/blackhole/)) on threejs.cc, compared side by side at the same tilt, with Gemini reviewing. No code or images from them are used. The bend is fitted to the analytic lensing of [Beloborodov (2002)](https://arxiv.org/abs/astro-ph/0202199).

### Changed (since 1.5.4, README only)
- README (all ten languages): the privacy note now names the one program the plugin runs, `scutil --get ComputerName` (or `hostname`), once per session for the machine name in the status line.
- README (all ten languages): a tip under the done sounds: on two computers at once, give each a different done sound to tell by ear which one is calling.

## [1.5.4] - 2026-12-06

### Fixed
- **The gold edge light never showed in most windows.** Its draw declared too small an area, so in a window wider than about 1,100 points the app skipped it entirely. It now declares enough for windows up to about 2,700 points wide, in thinner strips, and still runs on any GPU.
- **432 Hz Resonance was refused every few minutes.** Its third variant came to 274 seconds of pre-rendered audio, over the app's 256-second cap, so each time the rotation reached it a toast appeared and the sound fell back to Deep Space. One quiet drone note and one rim note are gone (247 seconds); E and C are still in the drones and bowls.

### Changed
- The edge light runs round the window below the title bar, so the top edge is no longer hidden behind it. With the sidebar open, the light passes behind it on the left.
- A tighter, sharper line with a short halo, and the long sides no longer dimmed.
- The frame now also breathes when the turn is done and it is your move, not only while Claude waits for your OK; a dormant hole stays dark.
- Web demo: the edge light matches the app: a tighter line, and the frame also breathes when it is your turn (idle), not only while waiting for your OK.
- README (all ten languages): the edge light entry describes the above.

## [1.5.3] - 2026-12-06

### Fixed
- **The hole never went dormant after a plugin reload.** When `/reload-plugins` re-read the plugin (after an update, or an edit to a local copy), the time the last turn ended could come back empty: the status line lost its countdown and the hole stayed awake past the hour. That time is now also kept in the plugin's store, one entry per conversation, and restored at start and reload; entries older than three days are cleared.

### Changed
- Web demo: the tour button is now **Watch a session**, 35 seconds in five chapters in the order you meet them: waiting for your OK, subagents orbiting and merging, context turning red and compaction, the cache expiring and a message relighting the hole, and the limit running out (a neutron star).
- README (all ten languages): **Performance** becomes **Trade-offs and limits** (battery use, how to remove it, what an app update can do), and a new **Non-goals** section. The ambience descriptions are one line each; the full descriptions, the story behind the sound and the technical details of how it works move to [docs/design.md](docs/design.md) (English) and [docs/design.zh-TW.md](docs/design.zh-TW.md). The easter egg is no longer spelled out.

## [1.5.2] - 2026-12-06

### Added
- Web demo: a **Watch one turn** button at the top of the panel plays about 20 seconds of Claude at work (reading, a command, writing, two subagents, the disk heating up, waiting for your OK, the merges, a git push, the done sound), with a caption for each step at the top. Press it again to stop. On phones it stays visible when the panel is folded.

### Changed
- **Comets** come about every three minutes instead of every half minute, so they stay a surprise in a long session.
- README (all ten languages): the 432 Hz and 528 Hz ambiences now describe how they sound first, then tell their story.

## [1.5.1] - 2026-12-06

### Fixed
- The Quiet ambience was refused by the app (a scatter rate below its 0.02 minimum), so the theme fell back to Deep Space with a warning. It is now one line of starlight at the slowest rate the app takes, about one every 50 seconds.

## [1.5.0] - 2026-12-06

### Added
- **Edge light**: while Claude works, a gold light runs slowly round the edge of the whole window (about 12 s a lap, dragged slower as it passes the hole); while Claude waits for you it stops and the whole frame breathes with the photon ring. Drawn as four thin strips, so the shader still runs on any GPU.
- **Quiet ambience**, now the default: no drone at all, only a faint point of starlight now and then.

### Changed
- The **dormant hole** is now simply asleep: the ember ring is still, the photon ring and the halo sink to a steady faint glow instead of breathing.
- The **dormant sound** is now nothing like the working ambiences: a low, dark breath of noise over a faint E1, no hum and no starlight bells.
- The **wake chord** is on by default and plays through the app's speaker menu (as the "message sent" cue while the hole is dormant), so it is heard only when the theme's sound is on there. The ambience comes back about 3.5 s later, after the chord. `sounds/wake-chord.wav` is gone.
- **Context gauge**: at 85% the halo turns red and starts its slow pulse at once (it used to redden from 85% and pulse from 90%). The status line's ⚠ appears at 85% too.
- **Supernovae** grow exponentially: each milestone's nebula is twice the size of the last.
- Web demo: one "Limit used up" button (5-hour or weekly) instead of two; the cache-expired button clears the subagents, since nothing runs while the cache is cold; the dormant sound no longer carries the Deep Space hum and chimes; Quiet added and selected by default.
- README (all ten languages): the sound section now says why each ambience and done sound is the way it is, and how the sound was made; no more "compared with the original" section; the intro no longer describes the inspiring project (it stays credited in the badge, the credits and the links); the gallery's "more" section keeps four cells (error, planets, star, neutron star); new clips for waiting (three full breaths), context nearly full, the dormant hole (no subagents), supernovae and the quasar.

## [1.4.0] - 2026-12-06

### Added
- **Four ambience scenes**, picked in `/config` or from the right-click menu on a message: Deep Space (the default, a reworked hum with rarer, softer starlight chimes), Focus (brown noise), 432 Hz Resonance and 528 Hz Bright (slow-breathing drones with singing bowls; three close variants each, taking turns every 3 to 5 minutes). All synthesized by the app from numbers in `hooks/ambience.js`.
- **Done sound** setting: the classic A E A E again by default, or the falling E B A. Also in the right-click menu.
- **Dormant hole**: when the prompt cache expires (an hour after Claude's last answer) the disk burns down to a slow, dim ring of embers, the photon ring barely breathes and the ambience turns to a quiet dormant one. A message relights it with a flash.
- **Wake chord** setting (off by default): an organ chord when you relight the dormant hole, played through the system speaker.
- Web demo: a sound panel (turn on 🔊, then pick any of the four ambiences and either done sound), and buttons for the cache expiring and for the 5-hour or weekly limit running out.
- README (all ten languages): the sound section now describes each ambience and done sound, with notes on how the sound was made; a new gallery cell for the dormant hole.
- README (all ten languages): four *Interstellar* lines as epigraphs, one above the title and one each opening Highlights, Install and Roadmap, with a translation under each in the non-English versions.

### Changed
- The neutron star now means the **5-hour or weekly limit is used up** (it stays until the limit resets), instead of a cold cache.

## [1.3.4] - 2026-12-04

### Changed
- Red tool clumps now mean "shipping something out": besides messages, shell commands that leave the machine (`git push`, `gh pr create`, `npm publish`, `docker push`, deploys) glow red instead of shell blue.
- Web demo: tool buttons ordered by how often they come up (Read, Shell, Write, Agent, Web, Push / Send).
- Web demo opens with three subagents in orbit and "Waiting for you" on, so the first look already shows the hole reacting.

## [1.3.3] - 2026-12-04

### Fixed
- Tool-call and prompt hooks can no longer hold up a tool call or a prompt if the theme's bookkeeping fails.
- Turning frosted glass off and back on in `/config` restores it.
- The status line shows the machine name on Linux and Windows too (falls back to the hostname).
- Web demo: a planet dragged, held still and then released drops gently instead of being flung; the merge chirp lines up with the merger flash; a clear message when the browser has no WebGL2; the sound button label follows its state.
- README, all ten languages: "How it works" describes the shader's seven passes; install requirements and the GPU badge link fixed in the translations.
- Removed unused shader code.

## [1.3.2] - 2026-12-04

### Added
- **Frosted glass** setting: the pane between the black hole and the chat is lighter by default, and can be turned off in `/config` for a crisp, unblurred sky.
- A [guestbook](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1), linked from the README and the web demo.

### Changed
- README: a clearer opening line, a "Play the live demo" button, and the hero animation now opens the demo too.
- README: the "More states" gallery trimmed to eight cells.
- Author name in full: Bruce Po Shu King.

## [1.3.1] - 2026-12-04

### Changed
- Model light comes in four tiers, low to high: Haiku cold blue, Sonnet jade green, Opus gold-white, Fable and above (Mythos too) violet-pink. A model the theme does not recognize gets Opus's light.
- Each milestone supernova (turns 5, 15, 50, 100) leaves a bigger nebula than the last. Still rated "runs on any GPU".
- Web demo: model buttons ordered low to high.
- README, all ten languages: the eight featured gallery cells are now animations, in a new order; a full roadmap (heavier rendering behind an opt-in setting, more cosmic phenomena); new "Credits and license" and "Links" sections.

### Added
- This changelog.

## [1.3.0] - 2026-12-03

### Added
- Approximate spin: the shadow flattens into a D, starlight is dragged around, the inner disk edge moves in, with thin infalling filaments.
- A secondary photon ring; infalling bodies freeze and redden at the horizon.
- A hot spot on the disk for every message sent, fading over minutes.
- Quasar: a burst of tool calls (or three planets eaten in 15 seconds) fires long golden jets.
- Supernova milestones on turns 5, 15, 50 and 100, leaving a round nebula that stays.
- Compaction rebound: the hole swallows its disk, then a shock wave pushes the starlight out.
- Optional merge chirp when a subagent's hole merges (off by default).

### Changed
- Stronger halo, clumps and turn heat; planets orbit longer and pull on each other.
- Sound: a hum an octave up (audible on laptop speakers), the finish motif returns to the tonic, a compaction sound.

## [1.2.3] - 2026-12-03

### Changed
- Waiting for you: the disk dims and an amber glow breathes around the photon ring.
- Long turns now burn blue-white.

## [1.2.2] - 2026-12-03

### Changed
- Sonnet glows jade green, clearly apart from Opus gold.

## [1.2.1] - 2026-12-03

### Added
- First public release: a living black hole behind the Claude desktop app that reacts to Claude's work, model and limits; subagents in orbit, jets on errors, planets and stars to throw, a neutron star when the cache goes cold, a status line and space sound.

[1.3.3]: https://github.com/MrBruceKing/claude-black-hole-theme/compare/v1.3.2...v1.3.3
[1.3.2]: https://github.com/MrBruceKing/claude-black-hole-theme/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/MrBruceKing/claude-black-hole-theme/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/MrBruceKing/claude-black-hole-theme/releases/tag/v1.3.0
[1.2.3]: https://github.com/MrBruceKing/claude-black-hole-theme/commit/7e60687
[1.2.2]: https://github.com/MrBruceKing/claude-black-hole-theme/commit/05ab217
[1.2.1]: https://github.com/MrBruceKing/claude-black-hole-theme/commit/efdf355
