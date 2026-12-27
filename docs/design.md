# Design notes

The parts of the [README](../README.md) that explain why and how. The README keeps what you need to choose and use.

## The sound

Each ambience in full, then the ideas behind them.

| Ambience | What you hear |
|---|---|
| **Quiet** (default) | For people who want the cues and almost nothing else. No drone, only a faint point of starlight every minute or so. It is the default because the best background sound is often almost none. |
| **Deep Space** | Space itself is silent. This is what it might sound like if it weren't: a vast, cold, deep open-fifth hum (A1 and E2) over slowly breathing vacuum noise, with rare glints of distant starlight left and right. The sound of sitting at a viewport, watching the disk turn. |
| **Voyager** | A pure warm analog space pad with no noise, no bells, no bowls and no beat. Three open-fifth and open-ninth chords (Dsus2 → Am9 → Gadd9) crossfade every 3 to 5 minutes, shaped by slow low-pass filter breathing, subtle stereo micro-detuning, and soft swells rising through the haze. Built as a warm counterpart to the cold vastness of Deep Space. |
| **Focus** | Brown noise: deeper and softer than white noise, like a distant waterfall or the hum of an airliner cabin. It covers the small sounds around you without asking for attention, with its faint underlying low A tuned to A = 440 so cues land cleanly in tune. No melody, nothing to follow. |
| **432 Hz Resonance** | A low, full resonance, like standing next to a great bell. The deep drone swells and settles about every 10 seconds but never goes silent; two long tones a hair apart, one left and one right, beat against each other in a fine shimmer. Now and then a singing bowl is struck, or its rim slowly rubbed into sound.<br>The story: tuned to A = 432, a little below today's standard 440. Some call it "Verdi's A"; some believe it is the frequency of the universe. |
| **528 Hz Bright** | Lighter and brighter than 432. The drone sits higher, its breath shallower and slower (about every 12 seconds), and the bowls ring clearer. For when you want a little light without being disturbed.<br>The story: 528 Hz comes from the Solfeggio legend, where it is called the "love frequency", said to bring calm and renewal. |

It started with one question: what do you want to hear while you work with Claude for hours? Not music; music pulls you along. A room. A sense of space around the work.

- **Made to be forgotten (Ambient Music).** Following Brian Eno's rule for ambient music: it must be *as ignorable as it is interesting*. No beat, nothing sudden, the starlight rare and soft. The test is simple: you should notice it more when it stops than while it plays.
- **One palette, separate lanes (Spectral Carving).** The sub and bass floor (49 to 200 Hz) carries Deep Space and Voyager; the midrange (A4 / B4 / E5) stays clear for the done and ask cues; the high octave (above 880 Hz) holds only rare distant starlight. Every ambience shares the cues' tuning (A B C D E, including Focus's faint 55 / 110 Hz hum), so when Claude finishes, the cue lands inside the room instead of clashing on top of it.
- **Alive, not looped (Generative Music).** Voyager, 432 and 528 each rotate through three close chord variants every 3 to 5 minutes. Volume breathing (10 to 15 s), filter sweeps (32 s) and scattered swells, starlight or bowls run on incommensurate cycles, so hours in it still never repeats.
- **Open fifths and ninths for neutral space.** In harmony, the third decides whether a chord feels happy or sad. Voyager leans on open fifths and open ninths (Dsus2, Gadd9), keeping any minor color to a whisper, so the room feels wide and luminous without imposing a mood.
- **Subtractive synthesis and micro-detuning, zero recordings.** Every layer is written like a line in a score (wave, pitch, volume, filter, tremolo, pan), and the app performs it live. Voyager carves rich triangle waves with slowly sweeping low-pass filters and ±5 cent (~0.35 Hz) stereo micro-detuning, giving warm analog width without a single audio file.
- **Carved by ear.** Refined across dozens of short drafts and spectral checks, listened to and trimmed until nothing left in it asked for attention.
- **Lore, not medicine.** The stories around 432 and 528 are part of their charm; no health claims are made here. Pick the one your ears like.

## Why it behaves this way: Calm Technology

Both the visuals and the sound follow Mark Weiser's **Calm Technology** principle: good tools spend most of their time quietly at the **periphery** of your attention, and slide smoothly into the **center** only when they need you.

- **Readable from the corner of your eye.** Disk speed, context redness, the amber waiting breath and the slow 12-second gold edge light are all designed to be felt without stopping to read text.
- **Silence as a signal.** When the prompt cache expires, the hole dims and the sound retreats into a dark low breath: the stillness itself tells you it is asleep, without a popup.
- **Low distraction by default.** Quiet is the default, comets pass once every three minutes, and there is no beat, all to protect hours of deep work.

## How it is built

Nothing in the app is patched. It is all the regular Claude Code plugin API: a theme with an eight-pass GPU shader, a status line and hooks.

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the six ambience scenes, the dormant one and the wake chord, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, eight passes; only pass 3 touches every pixel
  pass 1  buffer (25×1)       disk phase and speed, turn length, neutron-star and dormant blends, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (480×300)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back, bent into a hat → underside glow → photon ring → trails → horizon / neutron star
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
- **The hat (1.6).** Above the hole each pixel looks up the disk at the radius where gravity bends its light, so the far side of the disk wraps over the shadow; below it, the disk's underside shows as a soft glow. Where the light lands is a curve fitted offline to the analytic lensing of a thin disk (Beloborodov 2002), a few multiplications per pixel, still one disk lookup, so it stays within the any-GPU budget. Tool clumps follow the bend too.
- **Disk rotation** is Keplerian with two cross-fading texture layers, so it never winds into thin rings even after hours.
- **Sound is numbers, not files.** The ambiences, the motifs and the wake chord are declared in the theme, so the app synthesizes them and its own speaker menu controls them. The only audio file is an opt-in extra (the merge chirp).
