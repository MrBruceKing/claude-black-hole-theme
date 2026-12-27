// Ambience scenes, chosen in /config or from the right-click menu on a message.
// Quiet (the default), Deep Space and Focus play as they are; Voyager, 432 Hz Resonance and 528 Hz Bright each have
// three close variants that take turns every 3 to 5 minutes (the app fades the new one in over the old).
// Everything is synthesized by the app from these numbers; nothing here is a recording.
export const AMBIENCES = ['quiet', 'deep space', 'voyager', 'focus', '432 resonance', '528 bright']

// Quiet: no drone at all, only now and then a faint, high point of starlight (about one every 50 s: the app's
// slowest scatter is 0.02 hits a second, so it is one line, not two). For people who want the cues and almost nothing else
const QUIET = {
  layers: [
    { wave: 'bell', notes: ['E6', 'A6', 'B6', 'E7'], scatter: 0.02, gain: 0.013, attack: 0.08, release: 3 },
  ],
  reverb: 0.8,
}

const tone = (wave, notes, gain, hz, tremolo, pan) => ({
  wave,
  notes,
  drone: true,
  gain,
  filter: typeof hz === 'object' ? { type: 'lowpass', ...hz } : { type: 'lowpass', hz },
  ...(tremolo ? { tremolo } : {}),
  ...(pan !== undefined ? { pan } : {}),
})

// Deep Space: A = 440, in tune with the done and ask motifs.
// Cold, vast, minimal: a deep A1 + E2 open-fifth hum with slowly breathing vacuum brown noise and two
// soft distant starlight lines left and right (averaging one chime every ~25 s). No warm mid-pad, keeping
// a clear contrast with Voyager.
const DEEP_SPACE = {
  layers: [
    tone('sine', [55], 0.18, 150, { hz: 0.065, depth: 0.35 }),
    tone('triangle', [82.41], 0.055, { hz: 140, to: 340 }, { hz: 0.09, depth: 0.5 }, -0.35),
    // An octave above the hum, so laptop speakers (which can't play 55 Hz) still carry it
    tone('sine', [110], 0.055, 320, { hz: 0.065, depth: 0.35 }, 0.35),
    { wave: 'brown', drone: true, gain: 0.09, filter: { type: 'lowpass', hz: 130, to: 260 }, tremolo: { hz: 0.05, depth: 0.45 } },
    // Quiet, soft-edged and rare: both lines together average one chime every ~25 s
    { wave: 'bell', notes: ['A5', 'E6'], scatter: 0.02, gain: 0.018, attack: 0.08, release: 2.8, pan: -0.5 },
    { wave: 'bell', notes: ['B5', 'F#6'], scatter: 0.02, gain: 0.018, attack: 0.08, release: 2.8, pan: 0.5 },
  ],
  reverb: 0.85,
}

// Voyager: pure warm analog space pad in A = 440, no noise, no bells, no bowls, no beat.
// Three slowly rotating open-fifth and open-ninth chords (Dsus2 -> Am9 -> Gadd9) carved by low-pass filters
// and gentle stereo micro-detuning, with slow-attack warm swells that stay clear of the done cues.
const VOY_SUB = { hz: 0.072, depth: 0.35 }
const VOY_PAD = { hz: 0.088, depth: 0.46 }
const VOY_SWELL = [
  { wave: 'sine', notes: [293.66, 329.63, 440, 587.33], scatter: 0.055, gain: 0.028, attack: 1.5, release: 2.3, pan: 0.36 },
]
const VOYAGER = [
  // 1: Dsus2 warm nebula (balanced warmth, stereo detuned pad)
  {
    layers: [
      tone('sine', [73.42], 0.135, 165, VOY_SUB),
      tone('sine', [146.83], 0.075, 300, VOY_SUB),
      tone('triangle', [110], 0.055, { hz: 260, to: 580 }, VOY_PAD, -0.4),
      tone('triangle', [147.22], 0.048, { hz: 320, to: 680 }, VOY_PAD, 0.4),
      tone('sine', [220, 329.63], 0.026, { hz: 440, to: 780 }, VOY_PAD, -0.2),
      ...VOY_SWELL,
    ],
    reverb: 1,
  },
  // 2: Am9 deep warmth (intimate analog chord)
  {
    layers: [
      tone('sine', [55], 0.138, 160, VOY_SUB),
      tone('sine', [110], 0.076, 290, VOY_SUB),
      tone('triangle', [164.81], 0.048, { hz: 300, to: 620 }, VOY_PAD, -0.4),
      tone('triangle', [165.18], 0.048, { hz: 330, to: 680 }, VOY_PAD, 0.4),
      tone('sine', [220, 246.94], 0.022, { hz: 420, to: 760 }, VOY_PAD, 0.22),
      ...VOY_SWELL,
    ],
    reverb: 1,
  },
  // 3: Gadd9 luminous drift (airier open ninth, wider brightness)
  {
    layers: [
      tone('sine', [49.0], 0.115, 155, VOY_SUB),
      tone('sine', [98.0], 0.072, 320, VOY_SUB),
      tone('triangle', [146.83], 0.048, { hz: 360, to: 780 }, VOY_PAD, -0.45),
      tone('triangle', [196.0], 0.04, { hz: 420, to: 880 }, VOY_PAD, 0.45),
      tone('sine', [220, 293.66], 0.026, { hz: 500, to: 940 }, VOY_PAD, -0.22),
      tone('sine', [329.63], 0.016, { hz: 560, to: 980 }, VOY_PAD, 0.28),
      ...VOY_SWELL,
    ],
    reverb: 1,
  },
]

// Focus: brown noise in two lines, left and right, slowly brightening and darkening in opposite directions,
// over a faint low A (55 / 110 Hz + a whisper of E3) tuned to A = 440 so it sits in tune with the cues; no melody, no bells
const FOCUS = {
  layers: [
    { wave: 'brown', drone: true, gain: 0.25, pan: -0.5, filter: { type: 'lowpass', hz: 420, to: 650 } },
    { wave: 'brown', drone: true, gain: 0.25, pan: 0.5, filter: { type: 'lowpass', hz: 650, to: 420 } },
    tone('sine', [55, 110], 0.05, 150, { hz: 0.1, depth: 0.12 }),
    tone('sine', [164.81], 0.012, 200, { hz: 0.08, depth: 0.2 }),
  ],
  reverb: 0.6,
}

// Beating ring: one tone in each ear, 5.4 Hz apart, a slow shimmer like a singer's vibrato
const ring = (f, breath) => [
  tone('sine', [f], 0.014, 900, breath, -0.65),
  tone('sine', [f + 5.4], 0.014, 900, breath, 0.65),
]

// Singing bowls: a struck bowl (bell) and a rubbed rim (a slow swell with a 5.4 Hz shimmer), each on its own,
// not breathing with the drone. Attack plus release has to stay under 4 s: at exactly 4.0 the app refuses the whole ambience
const bowls = (strike, rim) => [
  { wave: 'bell', notes: strike, scatter: 0.03, gain: 0.045, attack: 0.01, release: 3.6, pan: -0.35 },
  { wave: 'sine', notes: rim, scatter: 0.02, gain: 0.035, attack: 1.4, release: 2.4, pan: 0.4, tremolo: { hz: 5.4, depth: 0.2 } },
]

// 432: just intonation on A = 432 (A216 B243 C259.2 D288 E324; the bowls also an octave down).
// One breath every 10 s; at its quietest about 8 dB down
const B432 = { hz: 0.1, depth: 0.6 }
// No repeated notes in a list: the app renders every note ahead of time and refuses an ambience past 256 s of audio.
// How the app counts (Claude Code 2.1.335): each drone note 16 s; each scatter note (attack + release) plus
// (attack + release + 3 x reverb); 16 s more when reverb > 0.
// E sits in two octaves so it comes up more often
const S432_NO_C = [162, 324, 108, 216, 243, 288] // the variant with OM (136.1 Hz, a C#) leaves out C
const S432_FULL = [...S432_NO_C, 259.2]
const R432 = [162, 108, 121.5]

const AMB_432 = [
  // 1: A1, A2, E3 and OM at 136.1 Hz; the beating ring on E4
  { layers: [tone('sine', [54], 0.09, 150, B432), tone('sine', [108], 0.06, 300, B432), tone('triangle', [161.8], 0.035, 480, B432), tone('sine', [136.1], 0.03, 300, B432), ...ring(323.6, B432), ...bowls(S432_NO_C, R432)], reverb: 1 },
  // 2: octaves and fifths stacked, plus OM; the ring down on A3
  { layers: [tone('sine', [54, 108], 0.09, 150, B432), tone('triangle', [81, 162], 0.03, 320, B432, -0.25), tone('sine', [216, 324], 0.012, 700, B432, 0.25), tone('sine', [136.1], 0.03, 300, B432), ...ring(216, B432), ...bowls(S432_NO_C, R432)], reverb: 1 },
  // 3: no OM, mostly fifths and octaves; C kept very quiet, just a hint of minor color (a full minor chord sounded too sad).
  // 2026-12-06: E4 left out of the quiet octave pair and the rim back to three notes: with both it came to 274 s (the cap is 256),
  // so the app refused it every time the rotation reached it. E is still in the E3 drone and the struck bowls, C in the bowls
  { layers: [tone('sine', [54, 108], 0.09, 150, B432), tone('triangle', [81, 162], 0.03, 320, B432, -0.25), tone('sine', [216], 0.01, 700, B432, 0.25), tone('sine', [259.2], 0.005, 500, B432, 0.25), ...ring(216, B432), ...bowls(S432_FULL, R432)], reverb: 1 },
]

// 528: just intonation on C = 264 (A220 B247.5 C264 D297 E330). One breath every 12 s, shallower (about 6 dB),
// so it feels lighter than 432
const B528 = { hz: 0.083, depth: 0.5 }
const S528 = [165, 330, 110, 220, 247.5, 264, 297]
const R528 = [165, 110, 132]

const AMB_528 = [
  // 1: C2, C3, G2; the beating ring on 264
  { layers: [tone('sine', [66], 0.09, 150, B528), tone('sine', [132], 0.06, 300, B528), tone('triangle', [99], 0.035, 480, B528), ...ring(264, B528), ...bowls(S528, R528)], reverb: 1 },
  // 2: octaves and fifths stacked
  { layers: [tone('sine', [66, 132], 0.09, 150, B528), tone('triangle', [99, 198], 0.03, 320, B528, -0.25), tone('sine', [264, 396], 0.012, 700, B528, 0.25), ...ring(264, B528), ...bowls(S528, R528)], reverb: 1 },
  // 3: C major, with the bright E kept very quiet, more overtone than chord (a full major triad sounded like a film score)
  { layers: [tone('sine', [66, 132], 0.09, 150, B528), tone('triangle', [99, 198], 0.03, 320, B528, -0.25), tone('sine', [165, 330], 0.005, 600, B528, 0.25), ...ring(264, B528), ...bowls(S528, R528)], reverb: 1 },
]

// Dormant (the prompt cache has expired): nothing like the working scenes, so you can tell it is asleep:
// no hum, no bells, only a low, dark breath of noise rising and falling about every 16 s, over a very faint E1.
// Quiet enough to leave on for an hour
export const DORMANT = {
  layers: [
    { wave: 'brown', drone: true, gain: 0.06, filter: { type: 'lowpass', hz: 120, to: 240 }, tremolo: { hz: 0.06, depth: 0.8 } },
    { wave: 'sine', notes: ['E1'], drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 120 }, tremolo: { hz: 0.06, depth: 0.6 } },
  ],
  reverb: 0.5,
}

// Played as the "message sent" cue only while the hole is dormant, so it goes through the app's speaker menu
// (heard only when the sound is on there): an organ-like A chord in open fifths, swelling in and dying away
export const WAKE_CUE = {
  layers: [
    { wave: 'sine', notes: ['A2', 'E3', 'A3', 'E4'], attack: 0.8, release: 2.6, gain: 0.24 },
    { wave: 'triangle', notes: ['A3', 'E4'], attack: 1, release: 2.4, gain: 0.06, filter: { type: 'lowpass', hz: 1200 } },
  ],
  reverb: 0.6,
}

export const toAmbienceName = v => (AMBIENCES.includes(String(v)) ? String(v) : 'quiet')

/** How many variants the scene rotates through (1 = no rotation) */
export const variantCount = name =>
  name === 'voyager'
    ? VOYAGER.length
    : name === '432 resonance'
      ? AMB_432.length
      : name === '528 bright'
        ? AMB_528.length
        : 1

export const ambienceFor = (name, variant) => {
  if (name === 'quiet') return QUIET
  if (name === 'voyager') return VOYAGER[variant % VOYAGER.length]
  if (name === 'focus') return FOCUS
  if (name === '432 resonance') return AMB_432[variant % AMB_432.length]
  if (name === '528 bright') return AMB_528[variant % AMB_528.length]
  return DEEP_SPACE
}

/** How long until the next variant: 3 to 5 minutes, at random */
export const nextSwapMs = () => (3 + Math.random() * 2) * 60_000
