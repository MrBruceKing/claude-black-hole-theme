// Ambience scenes, chosen in /config or from the right-click menu on a message.
// Quiet (the default), Deep Space and Focus play as they are; 432 Hz Resonance and 528 Hz Bright each have three close variants
// that take turns every 3 to 5 minutes (the app fades the new one in over the old).
// In those two, the drone breathes slowly (it never goes silent), and the singing bowls are a separate line:
// struck bowls and rubbed rims, each at its own random times and pitches, centered on E.
// Everything is synthesized by the app from these numbers; nothing here is a recording.
export const AMBIENCES = ['quiet', 'deep space', 'focus', '432 resonance', '528 bright']

// Quiet: no drone at all, only now and then a faint, high point of starlight (about one every 50 s: the app's
// slowest scatter is 0.02 hits a second, so it is one line, not two). For people who want the cues and almost nothing else
const QUIET = {
  layers: [
    { wave: 'bell', notes: ['E6', 'A6', 'B6', 'E7'], scatter: 0.02, gain: 0.013, attack: 0.08, release: 3 },
  ],
  reverb: 0.8,
}

const tone = (wave, notes, gain, hz, tremolo, pan) => ({
  wave, notes, drone: true, gain, filter: { type: 'lowpass', hz }, ...(tremolo ? { tremolo } : {}), ...(pan ? { pan } : {}),
})

// Deep Space: A = 440, in tune with the done and ask motifs. The E2 layer brightens and darkens over 16 s,
// a little brown noise underneath, and two starlight bell lines left and right that stay clear of the motif's A4 and E5
const DEEP_SPACE = {
  layers: [
    tone('sine', [55], 0.16, 180, { hz: 0.07, depth: 0.4 }),
    { wave: 'triangle', notes: [82.41], drone: true, gain: 0.05, pan: -0.3, filter: { type: 'lowpass', hz: 260, to: 600 }, tremolo: { hz: 0.11, depth: 0.6 } },
    // An octave above the hum, so laptop speakers (which can't play 55 Hz) still carry it
    tone('sine', [110], 0.05, 400, { hz: 0.07, depth: 0.4 }, 0.3),
    { wave: 'brown', drone: true, gain: 0.08, filter: { type: 'lowpass', hz: 200 }, tremolo: { hz: 0.05, depth: 0.5 } },
    // Quiet, soft-edged and rare: both lines together average one chime every 25 s or so
    { wave: 'bell', notes: ['A5', 'E6'], scatter: 0.02, gain: 0.02, attack: 0.06, release: 2.5, pan: -0.5 },
    { wave: 'bell', notes: ['B5', 'F#6'], scatter: 0.02, gain: 0.02, attack: 0.06, release: 2.5, pan: 0.5 },
  ],
  reverb: 0.7,
}

// Focus: brown noise in two lines, left and right, slowly brightening and darkening in opposite directions,
// over a faint low A from the 432 world; no melody, no bowls
const FOCUS = {
  layers: [
    { wave: 'brown', drone: true, gain: 0.25, pan: -0.5, filter: { type: 'lowpass', hz: 420, to: 650 } },
    { wave: 'brown', drone: true, gain: 0.25, pan: 0.5, filter: { type: 'lowpass', hz: 650, to: 420 } },
    tone('sine', [54, 108], 0.05, 150, { hz: 0.1, depth: 0.1 }),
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
// (attack + release + 3 x reverb); 16 s more when reverb > 0. Run `node ../scripts/check-ambience.mjs` after any change here.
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
export const variantCount = name => (name === '432 resonance' ? AMB_432.length : name === '528 bright' ? AMB_528.length : 1)

export const ambienceFor = (name, variant) => {
  if (name === 'quiet') return QUIET
  if (name === 'focus') return FOCUS
  if (name === '432 resonance') return AMB_432[variant % AMB_432.length]
  if (name === '528 bright') return AMB_528[variant % AMB_528.length]
  return DEEP_SPACE
}

/** How long until the next variant: 3 to 5 minutes, at random */
export const nextSwapMs = () => (3 + Math.random() * 2) * 60_000
