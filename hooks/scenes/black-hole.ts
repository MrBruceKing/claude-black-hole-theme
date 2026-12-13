// Black hole: a deep starfield bent by gravitational lensing, a tilted accretion disk (inner rings turn faster than outer ones, Keplerian),
// the far side of the disk bent up over the shadow into a hat (1.6), its underside a soft glow below, a fine photon ring hugging the shadow;
// the side coming toward us is clearly brighter (Doppler beaming).
// The plugin sends in 8 numbers (8 is the limit, so several are packed together):
//   fill   context (full = the configured limit): the halo keeps growing; at 85% it turns red and slowly pulses
//   calls  tool calls: each call sends a clump of matter spiraling in from the rim, colored by tool kind; the photon ring flashes as it falls in
//   mode   = busy 1 + waiting for approval 2 + limit used up 4 + cache expired 8: busy spins faster and long turns heat the inner disk white;
//          waiting makes the photon ring breathe; a used-up 5-hour or weekly limit collapses the hole into a neutron star (blue-white ball,
//          two pulsar beams, cooled dull-red disk) until it resets; an expired cache puts the hole to sleep: the disk burns down to a still,
//          dim ember ring and the photon ring to a faint steady glow; a message relights it with a flash
//   agents subagents (up to 3): small holes in orbit; when one is done it spirals in over 2.2 s, ring flash, gravitational wave
//   evts   = errors % 32 + 32 × (compactions % 32): an error fires blue-white jets from the poles; compaction swallows the disk and regrows it
//   mass   tool calls so far this session: the hole slowly grows, up to 25% larger
//   fuel   5-hour limit left: the more is used, the thinner and dimmer the disk
//   look   = model (0 Opus gold-white, 1 Sonnet jade, 2 Haiku cold blue, 3 Fable and above violet-pink) + 4 × kind of the last tool + 28 × switched-off effects
// Interaction (all on the GPU, no plugin redraw):
//   the pointer is a small mass that bends nearby starlight; resting on the disk slows time there (slower, redder); a click sends a gravitational wave
//   press and hold to make a planet, let go and real gravity takes over: slow release spirals in, a fast fling slingshots away; up to 3, faint trails; subagent holes pull too
//   double-click throws a star: within 3R it is torn into a bright stream that wraps in; when swallowed it triggers a tidal disruption flare (disk flares, ring flashes three times)
// Since 1.3.0, no new numbers: everything below is derived on the GPU from the existing ones:
//   spin (approximate Kerr): busier spins faster; the near side of the shadow flattens into a D, the ring is brighter and thinner on that side, starlight is dragged, the inner edge moves in, leaving only falling streams inside it
//   two thin subrings outside the photon ring; the first one breathes along with it while waiting for approval
//   infall freeze: planets and tool clumps no longer vanish outright; they slow at the edge, redden and fade (nothing is seen crossing the horizon from outside)
//   hot spots: each message sent adds a bright spot circling the inner edge, fading over a few minutes (up to 3)
//   quasar: about 8+ tool calls within 30 s, or 3 planets eaten within 15 s: the disk flares, two long golden jets, the surroundings light up for a few seconds
//   supernova: at the 5th, 15th, 50th and 100th turn on this screen, a star explodes in the background and leaves a nebula that stays
//   compaction: the hole shrinks first and the disk is sucked in and dims, then it rebounds in a flash, a shock wave sweeps the starlight, and the disk regrows from the inside, brighter
// Atmosphere: every three minutes or so a comet crosses from the edge of the screen, bent by the hole, tail pointing away from it;
//   a companion star circles about every two minutes; behind the hole it is bent into arcs, and into a full ring when aligned (an eclipse).
// The y axis points up (point coordinates).
import {
  PI, abs, atan, step, buffer, clamp, cos, dot, dt, exp, floor, fract, int, length, max, min, mix, mod, normalize, picture, pointers, pow, shader, shapes, sin,
  size, smoothstep, sqrt, time, unsigned, values, vec2, vec3, vec4,
} from 'claude-code/shader'
import type { Buffer } from 'claude-code/shader'

const v = values({ fill: [0, 1], calls: [0, 1023], mode: [0, 15], agents: [0, 3], evts: [0, 1023], mass: [0, 1], fuel: [0, 1], look: [0, 255] })

const hash = (x: number, y: number) => {
  let h = int(int(x) * 0x27d4eb2d + int(y) * 0x165667b1 + 977)
  h = int(h ^ (h >>> 15))
  h = int(h * 0x2c1b3c6d)
  h = int(h ^ (h >>> 12))
  h = int(h * 0x297a2d39)
  return int(h ^ (h >>> 15))
}
const lo = (h: number) => unsigned(int(h & 0xffff)) / 65536
const hi = (h: number) => unsigned(int(h >>> 16)) / 65536
const sat = (x: number) => clamp(x, 0, 1)

// How much of a pointer there is: fades in on appear, fades out within a second after leaving, weaker over the app's text
const hold = (f: { gone: number; age: number; over: number }) =>
  (1 - smoothstep(0, 1, f.gone)) * smoothstep(0, 0.25, f.age) * (1 - 0.4 * f.over)

const CELL = 30

// Starfield: at most one star per cell, mostly faint, a few bright; twinkling is slow and small so it never reads as a flash
const starsAt = (q: vec2) => {
  const c = vec2(floor(vec2(q / CELL)))
  const h = hash(c.x, c.y)
  const h2 = hash(c.x + 101, c.y - 37)
  const there = smoothstep(0.55, 0.6, lo(h2))
  const at = vec2((c + vec2(0.2 + 0.6 * lo(h), 0.2 + 0.6 * hi(h))) * CELL)
  const b = hi(h2)
  const mag = 0.25 + 0.75 * b * b * b * b
  const rad = 0.7 + 1.1 * b
  const d = length(vec2(q - at))
  const tw = 0.85 + 0.15 * sin(time * (0.4 + 0.5 * lo(h2)) + 6.28 * b)
  const core = exp(-(d * d) / (rad * rad)) * mag * tw * there
  const tint = mix(vec3(0.75, 0.82, 1), vec3(1, 0.88, 0.72), lo(h))
  return vec3(tint * core)
}

// Deep-space background: near-black blue with two very faint nebulae
const spaceAt = (p: vec2) => {
  const u = vec2(p / size)
  const neb1 = exp(-dot(vec2(u - vec2(0.18, 0.78)), vec2(u - vec2(0.18, 0.78))) * 9)
  const neb2 = exp(-dot(vec2(u - vec2(0.42, 0.12)), vec2(u - vec2(0.42, 0.12))) * 7)
  return vec3(vec3(0.008, 0.009, 0.02) + vec3(0.05, 0.025, 0.09) * neb1 + vec3(0.015, 0.03, 0.06) * neb2)
}

// Streaks on the disk: all angular frequencies are integers so they wrap around without a seam
const streaks = (theta: number, rd: number) => {
  const a = sin(theta * 3 + rd * 4 + 1.7 * sin(theta * 2 - rd * 1.5))
  const b = sin(theta * 5 - rd * 6 + 0.8)
  const c = sin(theta * 11 + rd * 9 + 2.1 * sin(theta * 4))
  return 0.55 + 0.2 * a + 0.15 * b + 0.1 * c
}

// Color by temperature: dark red outside, amber mid, near white inside; hot shifts everything redder
const heat = (t: number, hot: number) => {
  const warm = mix(vec3(0.45, 0.07, 0.02), vec3(1, 0.55, 0.18), sat(t * 1.6))
  const white = mix(warm, vec3(1, 0.93, 0.82), smoothstep(0.55, 1, t))
  return vec3(mix(white, vec3(white * vec3(1.15, 0.55, 0.45)), hot))
}


// Bit n of a packed number (n = 1, 2, 4, 8…)
const bit = (x: number, n: number) => mod(floor(x / n), 2)

const radius = () => min(size.x, size.y) * 0.095 * (1 + 0.25 * v.mass)
const center = () => vec2(size.x * 0.75, size.y * 0.66)
const TILT = -0.16
// Position of a small hole on the tilted disk plane (orb = orbit radius, extra = extra angle)
const holeAt = (k: number, C: vec2, orb: number, extra: number) => {
  const a = time * 0.22 + k * 2.09 + extra
  const ex = cos(a) * orb
  const ey = sin(a) * orb * 0.33
  return vec2(C + vec2(ex * cos(TILT) - ey * sin(TILT), ex * sin(TILT) + ey * cos(TILT)))
}


// Small hole k: returns (center x, y, radius, presence); the merging one spirals into the big hole
const miniAt = (k: number) => {
  const R = radius()
  const C = center()
  const ev2 = clock.at(vec2(14, 0))
  const pres = clock.at(vec2(15, 0))
  const mA = time - ev2.y
  const mOn = step(0.5, ev2.y) * (1 - step(2.2 + 2, mA))
  const pk0 = k < 0.5 ? pres.x : k < 1.5 ? pres.y : pres.z
  const alive = step(k + 0.5, v.agents)
  const dying = (1 - step(0.5, abs(k - floor(v.agents + 0.5)))) * mOn * (1 - step(2.2, mA))
  const kd = sat(mA / 2.2)
  const kq = kd * kd
  const pk = max(pk0 * alive, dying)
  const sc = holeAt(k, C, R * mix(6.2, mix(6.2, 0.95, kq), dying), dying * kq * 4 * PI)
  const sz = mix(pk, 1 - smoothstep(0.85, 1, kd), dying)
  return vec4(sc.x, sc.y, max(R * 0.24 * sz, 0.5), pk)
}
// Halo boost for the merging one
const miniBoost = (k: number) => {
  const ev2 = clock.at(vec2(14, 0))
  const mA = time - ev2.y
  const mOn = step(0.5, ev2.y) * (1 - step(2.2 + 2, mA))
  const dying = (1 - step(0.5, abs(k - floor(v.agents + 0.5)))) * mOn * (1 - step(2.2, mA))
  const kd = sat(mA / 2.2)
  return 1 + 2.5 * dying * kd * kd
}

// Buffer clock (24×1); a time of 0 means it has not happened yet (the buffer starts as all zeros)
//  0 disk phase, disk speed, neutron-star blend, seconds busy this turn
//  1 last seen tool count, when this clump set off, the angle it spirals in from, its tool kind
//  2 next planet slot, index+1 of the planet being dragged, last press time, last double-click time
//  3–7 body positions (x, y, time of state change, state): 3–5 planets, 6 star, 7 comet
//      state 0 none, 1 dragged, 2 flying, 3 just eaten, 4 being torn by tides (star)
//  8–12 body velocities (x, y; comet: when it next appears)
//  13 last seen error count, jet start, last seen compaction count, disk swallow start
//  14 last seen subagent count, merge time, tidal disruption time, wake time (the dormant hole relit)
//  15 presence of the three small holes, dormant blend
//  16 model tint (rgb) and tint strength
//  17 busy last frame, turns so far, tool call rate (20 s decay), quasar time
//  18 the four supernova times (turns 5, 15, 50, 100)
//  19 when each of the three hot spots appeared, next slot
//  20–23 numbers shared by the whole picture, computed once per frame (so no pixel recomputes them):
//      20 photon ring flash, tidal disruption boost, spin amount, quasar brightness  21 compaction shrink, rebound, dimming, regrowth
//      22 merge flash, merge wave strength, compaction shock strength, error jet strength  23 how quasar-like the jet is, jet length, disk inflow, how far the disk is swallowed
//  24 disk numbers from the 5-hour limit: outer edge fade start, fade end, overall brightness, how sparse the streaks are
const POS = 3
const VEL = 8
const clock: Buffer = buffer({ size: [25, 1], float: 32, filter: 'nearest' }, (p): vec4 => {
  const ci = floor(p.cell.x + 0.1)
  const c0 = clock.at(vec2(0, 0))
  const c1 = clock.at(vec2(1, 0))
  const ctl = clock.at(vec2(2, 0))
  const R = radius()
  const C = center()
  const mode = floor(v.mode + 0.5)
  const look = floor(v.look + 0.5)
  const flags = floor(look / 28)

  let pressing = 0
  let fresh = 0
  let g = vec2(0, 0)
  let gv = vec2(0, 0)
  for (const f of pointers) {
    const live = f.down * (1 - step(0.0001, f.gone))
    if (live > 0.5) {
      pressing = 1
      g = vec2(f.at)
      gv = vec2((f.at - f.was) / max(dt, 0.004))
      if (f.age < 0.0001 && f.over < 0.5) fresh = 1
    }
  }

  if (ci < 0.5) {
    const busy = bit(mode, 1)
    const asleep = bit(mode, 8) * (1 - busy)
    const omega = mix(c0.y, mix(mix(0.3, 1.5, busy), 0.015, asleep), min(1, dt * mix(1.5, 0.4, asleep)))
    const ph = mod(c0.x + dt * omega * 2.2, PI * 200)
    const cm = mix(c0.z, bit(mode, 4), min(1, dt * 0.25))
    const bt = mix(c0.w * max(0, 1 - dt * 0.5), c0.w + dt, busy)
    return vec4(ph, omega, cm, bt)
  }
  if (ci < 1.5) {
    const now = floor(v.calls + 0.5)
    const fired = step(0.5, abs(now - c1.x))
    return vec4(now, mix(c1.y, time, fired), mix(c1.z, lo(hash(now, 53)) * 2 * PI, fired), mix(c1.w, mod(floor(look / 4), 7), fired))
  }
  if (ci < 2.5) {
    // A second press within 0.35 s is a double-click: no planet, throw a star instead
    const dbl = fresh * step(0.5, ctl.z) * (1 - step(0.35, time - ctl.z))
    if (dbl > 0.5) return vec4(ctl.x, 0, time, time)
    if (fresh > 0.5) return vec4(mod(ctl.x + 1, 3), ctl.x + 1, time, ctl.w)
    if (pressing < 0.5) return vec4(ctl.x, 0, ctl.z, ctl.w)
    return vec4(ctl)
  }
  if (ci > 23.5) {
    const fu = v.fuel
    return vec4(mix(2.4, 3.8, fu), mix(3.4, 5.6, fu), mix(0.35, 1, smoothstep(0, 0.5, fu)), smoothstep(0.1, 0.45, fu))
  }
  if (ci > 19.5) {
    const ev = clock.at(vec2(13, 0))
    const cA = time - ev.w
    const cOn = step(0.5, ev.w) * (1 - step(5.5, cA))
    if (ci > 21.5) {
      const ev2 = clock.at(vec2(14, 0))
      const c17 = clock.at(vec2(17, 0))
      const jA = time - ev.y
      const jEnv = step(0.5, ev.y) * (1 - step(3, jA)) * smoothstep(0, 0.25, jA) * (1 - smoothstep(1.2, 2.8, jA))
      if (ci > 22.5) {
        const qA = time - c17.w
        const qNow = step(0.5, c17.w) * smoothstep(0, 0.4, qA) * (1 - smoothstep(4, 7, qA))
        const qk = qNow / max(qNow + jEnv, 0.001)
        const jLf = mix(1.5 + 6.5 * smoothstep(0, 0.6, jA), 2 + 9 * smoothstep(0, 1, time - c17.w), qk)
        const cPull = cOn * smoothstep(0, 0.78, cA) * (1 - smoothstep(0.8, 1.3, cA))
        const redge = mix(5.6, mix(mix(5.6, 1.9, sat(cA / 0.8)), 5.6, smoothstep(0.8, 5, cA)), cOn)
        return vec4(qk, jLf, cPull, redge)
      }
      const mA = time - ev2.y
      const mHit = mA - 2.2
      const mOn = step(0.5, ev2.y) * (1 - step(4.2, mA))
      const mBoom = mOn * step(0, mHit) * (1 - smoothstep(0, 1.2, mHit))
      const mWave = 18 * mOn * step(0, mHit) * (1 - smoothstep(0.2, 2, mHit))
      const sA = cA - 0.85
      const cWave = 24 * cOn * step(0, sA) * (1 - smoothstep(0.2, 2.2, sA))
      return vec4(mBoom, mWave, cWave, jEnv)
    }
    if (ci > 20.5) {
      const sA = cA - 0.85
      const collapse = cOn * smoothstep(0, 0.8, cA) * (1 - smoothstep(0.85, 1, cA))
      const rebound = cOn * step(0, sA) * exp(-sA * 2.5)
      const cDim = 1 - 0.75 * cOn * sat(cA / 0.8) * sat(cA / 0.8) * (1 - smoothstep(0.76, 0.88, cA))
      const regrow = cOn * smoothstep(0.9, 1.5, cA) * (1 - smoothstep(2.5, 5.5, cA))
      return vec4(collapse, rebound, cDim, regrow)
    }
    const ev2 = clock.at(vec2(14, 0))
    const c17 = clock.at(vec2(17, 0))
    const age = time - c1.y
    let flash = smoothstep(1.6, 1.8, age) * (1 - smoothstep(1.8, 2.6, age)) * step(0.5, c1.y)
    for (let i = 0; i < 3; i++) {
      const P = clock.at(vec2(POS + i, 0))
      flash = max(flash, (1 - step(0.5, abs(P.w - 3))) * (1 - smoothstep(0, 0.8, time - P.z)))
    }
    const mHit = time - ev2.y - 2.2
    const mOn = step(0.5, ev2.y) * (1 - step(4.2, time - ev2.y))
    const mBoom = mOn * step(0, mHit) * (1 - smoothstep(0, 1.2, mHit))
    const tA = time - ev2.z
    const tOn = step(0.5, ev2.z) * (1 - step(3.5, tA))
    const tdePulse = exp(-((tA - 0.15) * (tA - 0.15)) / 0.006) + exp(-((tA - 0.6) * (tA - 0.6)) / 0.006) + exp(-((tA - 1.05) * (tA - 1.05)) / 0.006)
    flash = max(flash, max(tdePulse * tOn, cOn * exp(-((cA - 0.85) * (cA - 0.85)) / 0.02)))
    // Relit from dormancy: one bright flash of the ring
    const wA = time - ev2.w
    flash = max(flash, step(0.5, ev2.w) * (1 - step(2.5, wA)) * exp(-wA * 1.6) * 1.3)
    flash = max(flash, mBoom * 1.6)
    const tdeGlow = 1 + 1.3 * tOn * (1 - smoothstep(0, 3.5, tA))
    // Spin: busier is faster (0.3 to 0.9), plus a little more the longer the turn runs; no spin as a neutron star
    const sp = (0.3 + 0.6 * sat((c0.y - 0.3) / 1.2) + 0.1 * smoothstep(30, 300, c0.w)) * (1 - c0.z)
    const qA = time - c17.w
    const quasar = step(0.5, c17.w) * smoothstep(0, 0.4, qA) * (1 - smoothstep(4, 7, qA))
    return vec4(flash, tdeGlow, sp, quasar)
  }
  if (ci > 18.5) {
    // Hot spots: on the frame Claude turns busy (a message was sent), record the time in the next slot
    const c17 = clock.at(vec2(17, 0))
    const c19 = clock.at(vec2(19, 0))
    const started = bit(mode, 1) * (1 - step(0.5, c17.x))
    const k = c19.w
    return vec4(
      mix(c19.x, time + 1, started * (1 - step(0.5, k))),
      mix(c19.y, time + 1, started * (1 - step(0.5, abs(k - 1)))),
      mix(c19.z, time + 1, started * step(1.5, k)),
      mod(k + started, 3),
    )
  }
  if (ci > 17.5) {
    const turns = clock.at(vec2(17, 0)).y
    const c18 = clock.at(vec2(18, 0))
    return vec4(
      mix(c18.x, time, step(4.5, turns) * (1 - step(0.5, c18.x))),
      mix(c18.y, time + 0.6, step(14.5, turns) * (1 - step(0.5, c18.y))),
      mix(c18.z, time + 1.2, step(49.5, turns) * (1 - step(0.5, c18.z))),
      mix(c18.w, time + 1.8, step(99.5, turns) * (1 - step(0.5, c18.w))),
    )
  }
  if (ci > 16.5) {
    const c17 = clock.at(vec2(17, 0))
    const busyNow = bit(mode, 1)
    const ended = step(0.5, c17.x) * (1 - busyNow)
    const fired = step(0.5, abs(floor(v.calls + 0.5) - c1.x))
    const rateQ = c17.z * exp(-dt / 20) + fired
    // Easter egg: 3 planets eaten within 15 s
    let eaten = 0
    for (let i = 0; i < 3; i++) {
      const P = clock.at(vec2(POS + i, 0))
      const done = 1 - step(0.5, P.w) * (1 - step(2.5, P.w))
      eaten = eaten + done * step(0.5, P.z) * step(time - 15, P.z)
    }
    const go = max(step(5.5, rateQ), step(2.5, eaten)) * max(step(20, time - c17.w), 1 - step(0.5, c17.w))
    return vec4(busyNow, c17.y + ended, rateQ * (1 - go), mix(c17.w, time, go))
  }
  if (ci > 15.5) {
    const model = mod(look, 4)
    const tc = model < 0.5 ? vec3(1, 1, 1) : model < 1.5 ? vec3(0.45, 1.25, 0.95) : model < 2.5 ? vec3(0.32, 0.68, 1.55) : vec3(1.15, 0.5, 1.2)
    const amt = step(0.5, model) * (model > 0.5 && model < 1.5 ? 0.85 : 0.82)
    const c16 = clock.at(vec2(16, 0))
    const k = mix(min(1, dt * 0.5), 1, step(c16.x + c16.y + c16.z, 0.001))
    return vec4(mix(vec3(c16.x, c16.y, c16.z), tc, k), mix(c16.w, amt, k))
  }
  if (ci > 14.5) {
    const c15 = clock.at(vec2(15, 0))
    const cur = vec3(c15.x, c15.y, c15.z)
    const tg = vec3(step(0.5, v.agents), step(1.5, v.agents), step(2.5, v.agents))
    const rate = vec3(mix(vec3(dt * 3, dt * 3, dt * 3), vec3(dt * 0.7, dt * 0.7, dt * 0.7), step(cur, tg)))
    // Dormant blend: falls asleep over a few seconds, wakes faster; a message (busy) wakes it at once
    const md = floor(v.mode + 0.5)
    const sl = bit(md, 8) * (1 - bit(md, 1))
    return vec4(mix(cur, tg, min(vec3(1, 1, 1), rate)), mix(c15.w, sl, min(1, dt * mix(1.2, 0.35, sl))))
  }
  if (ci > 13.5) {
    const c14 = clock.at(vec2(14, 0))
    const na = floor(v.agents + 0.5)
    const merged = step(na + 0.5, c14.x)
    const S = clock.at(vec2(POS + 3, 0))
    const starEat = (1 - step(0.5, abs(S.w - 3))) * (1 - step(0.05, time - S.z))
    const tde = starEat * step(1, time - c14.z)
    // Woken: the dormant blend is still high but the hole is no longer asleep (at most once a second)
    const woke = step(0.5, clock.at(vec2(15, 0)).w) * (1 - bit(floor(v.mode + 0.5), 8)) * step(1, time - c14.w)
    return vec4(na, mix(c14.y, time, merged), mix(c14.z, time, tde), mix(c14.w, time, woke))
  }
  if (ci > 12.5) {
    const c13 = clock.at(vec2(13, 0))
    const ev = floor(v.evts + 0.5)
    const ne = mod(ev, 32)
    const nc = floor(ev / 32)
    const fe = step(0.5, abs(ne - c13.x))
    const fc = step(0.5, abs(nc - c13.z))
    return vec4(ne, mix(c13.y, time, fe), nc, mix(c13.w, time, fc))
  }

  // Bodies: position cells and velocity cells run the same code, each returns its own half
  const isVel = step(7.5, ci)
  const b = ci - POS - 5 * isVel
  const P = clock.at(vec2(POS + b, 0))
  const V = clock.at(vec2(VEL + b, 0))
  const isPlanet = 1 - step(2.5, b)
  const isStar = 1 - step(0.5, abs(b - 3))
  const isComet = 1 - step(0.5, abs(b - 4))
  const Rs = R * mix(1, 0.22, c0.z)
  const GM = 100 * R * R * R
  let pos = vec2(P.x, P.y)
  let vel = vec2(V.x, V.y)
  let t0 = P.z
  let st = P.w
  let aux = V.z
  const mine = (1 - step(0.5, abs(ctl.y - (b + 1)))) * pressing * isPlanet
  const starNew = isStar * step(0.5, ctl.w) * step(t0 + 0.01, ctl.w)
  const cometNew = isComet * (1 - step(0.5, st)) * step(aux, time) * step(4, time) * (1 - bit(flags, 1))
  // If a second press follows the planet made by the first, swap it for a star (the planet is removed)
  const absorbed = isPlanet * step(0.5, st) * (1 - step(2.5, st)) * step(t0, ctl.w) * (1 - step(0.5, ctl.w - t0))
  if (mine > 0.5) {
    t0 = mix(time, P.z, 1 - step(0.5, abs(st - 1)))
    vel = vec2(mix(vec2(0, 0), mix(vel, gv, 0.35), 1 - step(0.5, abs(st - 1))))
    pos = vec2(g)
    st = 1
  } else if (absorbed > 0.5) {
    st = 0
    t0 = -100
  } else if (starNew > 0.5) {
    pos = vec2(mix(vec2(C + vec2(-4 * R, 2 * R)), g, pressing))
    const d0 = vec2(pos - C)
    const r0 = max(length(d0), 1)
    vel = vec2(vec2(d0.y, -d0.x) / r0 * sqrt(GM / r0) * 0.75)
    st = 2
    t0 = time
  } else if (cometNew > 0.5) {
    const h = hash(floor(time * 7), 91)
    const fromTop = step(0.5, hi(h))
    pos = vec2(mix(vec2(-40, size.y * (0.2 + 0.6 * lo(h))), vec2(size.x * (0.1 + 0.45 * lo(h)), size.y + 40), fromTop))
    const aim = vec2(C + vec2(-1, 1) * R * (2.5 + 3 * hi(h)))
    const dd = vec2(aim - pos)
    vel = vec2(dd / max(length(dd), 1) * (sqrt((2 * GM) / max(length(vec2(pos - C)), 1)) + 280))
    st = 2
    t0 = time
    aux = time + 150 + 60 * hi(h)
  } else if (st > 0.5 && st < 1.5) {
    const d0 = vec2(pos - C)
    const r0 = max(length(d0), 1)
    const tang = vec2(vec2(d0.y, -d0.x) / r0)
    vel = vec2(mix(vel, tang * sqrt(GM / r0) * 0.9, 1 - step(120, length(vel))))
    st = 2
    t0 = time
  } else if ((st > 1.5 && st < 2.5) || st > 3.5) {
    const h = min(dt, 0.05) * 0.5
    const drag = mix(mix(0.05, 0, isComet), 0.6, step(3.5, st))
    for (let k = 0; k < 2; k++) {
      const dd = vec2(pos - C)
      const r2 = dot(dd, dd) + R * R * 0.05
      let acc = vec2(dd * (-GM / (r2 * sqrt(r2))))
      // Planets pull on each other a little too (three-body chaos)
      for (let j = 0; j < 3; j++) {
        const Q = clock.at(vec2(POS + j, 0))
        const od = vec2(pos - vec2(Q.x, Q.y))
        const o2 = dot(od, od) + R * R * 0.2
        const pull = isPlanet * step(0.5, abs(j - b)) * (1 - step(0.5, abs(Q.w - 2)))
        acc = vec2(acc + od * ((-GM * 0.04 * pull) / (o2 * sqrt(o2))))
      }
      // Small holes have gravity too (each about 12% of the big hole)
      for (let j = 0; j < 3; j++) {
        const hp = holeAt(j, C, R * 6.2, 0)
        const hd = vec2(pos - hp)
        const h2 = dot(hd, hd) + R * R * 0.09
        acc = vec2(acc + hd * ((-GM * 0.12 * step(j + 0.5, v.agents)) / (h2 * sqrt(h2))))
      }
      vel = vec2((vel + acc * h) * (1 - drag * h))
      pos = vec2(pos + vel * h)
    }
    const rr = length(vec2(pos - C))
    const outside = step(pos.x, -300) + step(size.x + 300, pos.x) + step(pos.y, -300) + step(size.y + 300, pos.y)
    if (time - t0 > 90) {
      st = 0
      t0 = -100
    } else if (rr < Rs * 1.02) {
      st = 3
      t0 = time
      // From outside it never gets through: only a slight sideways drift along the edge remains, slowing over time
      const dd0 = vec2(pos - C)
      const tn = vec2(vec2(-dd0.y, dd0.x) / max(length(dd0), 1))
      vel = vec2(tn * dot(vel, tn) * 0.25)
    } else if (outside > 0.5) {
      st = 0
      t0 = -100
    } else if (isStar > 0.5 && st < 2.5 && rr < R * 3.2) {
      st = 4
      t0 = time
    }
  } else if (st > 2.5 && st < 3.5) {
    pos = vec2(pos + vel * (exp(-(time - t0) * 2.2) * dt))
    const dF = vec2(pos - C)
    pos = vec2(C + dF * ((Rs * 1.02) / max(length(dF), 1)))
    if (time - t0 > mix(2.4, 0.9, isStar + isComet)) st = 0
  }
  return vec4(mix(vec4(pos.x, pos.y, t0, st), vec4(vel.x, vel.y, aux, 1), isVel))
})

// Trails (480×300, linear sampling; 1.1.0 used 240×150 and the tails were blurry): each cell keeps a little color and fades every frame; planets warm and faint, the star torn into a bright stream, the comet's blue tail pointing away from the hole
const TW = 480
const TH = 300
const trail: Buffer = buffer({ size: [480, 300], float: 16, filter: 'linear' }, (p): vec4 => {
  const prev = trail.at(p.cell)
  const R = radius()
  const C = center()
  const flags = floor(floor(v.look + 0.5) / 28)
  const wpt = vec2(vec2(p.cell + vec2(0.5, 0.5)) / vec2(TW, TH) * size)
  let add = vec3(0, 0, 0)
  for (let b = 0; b < 5; b++) {
    const P = clock.at(vec2(POS + b, 0))
    const flying = (1 - step(0.5, abs(P.w - 2))) + (1 - step(0.5, abs(P.w - 4)))
    const tearing = 1 - step(0.5, abs(P.w - 4))
    const at = vec2(P.x, P.y)
    const col = b < 2.5 ? vec3(0.5, 0.36, 0.25) * 0.5 * (1 - bit(flags, 4)) : b < 3.5 ? vec3(1, 0.72, 0.42) * mix(0.5, 2.2, tearing) : vec3(0.5, 0.75, 1) * 0.9
    const w = b < 2.5 ? R * 0.06 : b < 3.5 ? R * mix(0.08, 0.16, tearing) : R * 0.07
    const d = vec2(wpt - at)
    add = vec3(add + col * exp(-dot(d, d) / (w * w)) * flying)
    if (b > 3.5) {
      const away = vec2(vec2(at - C) / max(length(vec2(at - C)), 1))
      const tp = vec2(wpt - (at + away * R * 0.45))
      add = vec3(add + col * 0.7 * exp(-dot(tp, tp) / (R * R * 0.02)) * flying)
    }
  }
  return vec4(vec3(prev.x, prev.y, prev.z) * exp(-dt / 0.7) + add * min(1, dt * 20), 1)
})

// Tool kind colors: 1 shell blue, 2 write orange, 3 web green, 4 read gray, 5 shipping out red (messages, git push, releases, deploys), 6 delegation purple (0 = disk color)
const kindColor = (k: number) =>
  k < 1.5 ? vec3(0.35, 0.6, 1) : k < 2.5 ? vec3(1, 0.55, 0.15) : k < 3.5 ? vec3(0.35, 1, 0.5) : k < 4.5 ? vec3(0.82, 0.82, 0.88) : k < 5.5 ? vec3(1, 0.3, 0.25) : vec3(0.72, 0.45, 1)

const world = picture(p => {
  // Compaction: shrink first, disk sucked in and dimmed; rebound flash and shock wave at 0.85 s
  const ev = clock.at(vec2(13, 0))
  const cA = time - ev.w
  const cOn = step(0.5, ev.w) * (1 - step(5.5, cA))
  const sA = cA - 0.85
  const sh = clock.at(vec2(20, 0))
  const sh2 = clock.at(vec2(21, 0))
  const collapse = sh2.x
  const rebound = sh2.y
  const R = radius() * (1 - 0.14 * collapse + 0.1 * rebound)
  const quasar = sh.w
  const C = center()
  const mode = floor(v.mode + 0.5)
  const waiting = bit(mode, 2)
  const flags = floor(floor(v.look + 0.5) / 28)
  const hot = smoothstep(0.845, 0.855, v.fill)
  const c0 = clock.at(vec2(0, 0))
  const ph = c0.x
  const cm = c0.z
  // Dormant (cache expired): embers instead of a disk
  const dz = clock.at(vec2(15, 0)).w
  const Rs = R * mix(1, 0.22, cm)
  // The longer this turn runs, the hotter: starts at 30 s, peaks at 5 minutes
  const heatX = smoothstep(30, 300, c0.w)
  const tint = clock.at(vec2(16, 0))
  const fall = clock.at(vec2(1, 0))
  const age = time - fall.y
  const inFlight = step(0, age) * (1 - step(3.2, age)) * step(0.5, fall.y)
  const flash = sh.x
  const ev2 = clock.at(vec2(14, 0))
  const MERGE = 2.2
  const mA = time - ev2.y
  const sh3 = clock.at(vec2(22, 0))
  const sh4 = clock.at(vec2(23, 0))
  const mHit = mA - MERGE
  const mBoom = sh3.x
  const tdeGlow = sh.y

  // Gravitational waves: from a click and from a subagent merging
  let pt = vec2(p.point)
  let bend = vec2(0, 0)
  let dil = 0
  const dm = vec2(p.point - C)
  const dmL = length(dm)
  // Rare effects: one condition for the whole picture, the whole block is skipped while off (no GPU divergence)
  if (sh3.y > 0.001) {
    const km = (dmL - max(mHit, 0) * 650) / 70
    pt = vec2(pt + vec2(dm / max(dmL, 1)) * (sh3.y * -2 * km * exp(-km * km)))
  }
  let ksG = 0
  if (cOn > 0.5) {
    const ks = (dmL - max(sA, 0) * 700) / (40 + max(sA, 0) * 30)
    ksG = exp(-ks * ks)
    pt = vec2(pt + vec2(dm / max(dmL, 1)) * (sh3.z * -2 * ks * ksG))
  }
  // Each click is a new slot; looking only at the last two dropped waves on rapid clicks (tried in 1.2.0), so check them all
  for (const f of pointers) {
    const dp = vec2(p.point - f.at)
    const dist = length(dp)
    const dir = vec2(dp / max(dist, 1))
    const k = (dist - f.age * 560) / 46
    const amp = 13 * f.down * (1 - smoothstep(0.1, 1, f.age))
    pt = vec2(pt + dir * (amp * -2 * k * exp(-k * k)))
    const m = 30 * hold(f)
    bend = vec2(bend - dp * ((m * m) / (dot(dp, dp) + m * m * 4)))
    dil = max(dil, exp(-dot(dp, dp) / (R * R * 2.6)) * hold(f) * (1 - f.down))
  }

  const d = vec2(pt - C)
  const r = length(d)
  const rE = R * 1.45 * (1 - 0.65 * cm)
  const sp = sh.z
  // Frame dragging: the closer to the shadow, the further starlight is pulled sideways (1/r³, no trig; from Gemini's draft)
  const fd = (sp * 0.38 * (R * R * R)) / max(r * r * r, R * R * R * 0.5)
  const q0 = vec2(C + d * (1 - (rE * rE) / max(r * r, 1)) + vec2(-d.y, d.x) * fd + bend)

  // Spin flattens the near side of the shadow into a D: r(φ) = 1 − 0.22(−cos φ)³, a perfect circle when not spinning (from Gemini's draft)
  const e = vec2(d.x * cos(TILT) + d.y * sin(TILT), -d.x * sin(TILT) + d.y * cos(TILT))
  const eK = vec2(e - vec2(0.11 * sp * R, 0))
  const rK = length(eK) / R
  const exK = eK.x / max(rK * R, 1)
  const kL = max(-exK, 0)
  const rn2 = rK / (1 - 0.22 * sp * kL * kL * kL)
  const s21 = sin(time * 2.1)
  const haloR = R * (2.4 + 4.4 * v.fill) * (1 - 0.6 * collapse)
  const out = max(rn2 - 1, 0) * R / haloR
  const pulse = 1 + 0.3 * hot * s21
  const halo = exp(-out * out) * (0.05 + 0.36 * v.fill) * pulse * (1 + 3 * rebound) * (1 - 0.6 * dz) * (1 - 0.45 * exK)

  const ct = cos(TILT)
  const st = sin(TILT)
  // Small holes (subagents)
  // Rings and halos are drawn in minis (shapes); only lensing and the dark shadow stay here
  let sDark = 0
  let sLens = vec2(0, 0)
  for (let k = 0; k < 3; k++) {
    const m = miniAt(k)
    const sd = vec2(pt - vec2(m.x, m.y))
    const rs = length(sd)
    const on = step(0.02, m.w)
    sLens = vec2(sLens - sd * ((m.z * m.z * 2.2 * on) / max(rs * rs, 1)))
    sDark = max(sDark, (1 - smoothstep(m.z - 1, m.z + 1, rs)) * on)
  }
  const ql = vec2(q0 + sLens)
  let col = vec3(spaceAt(p.point) + starsAt(ql))

  // Companion star: about 2 minutes per orbit; behind the hole it is drawn at the lensed coordinate, so it naturally becomes arcs or a full ring
  const th = time * 0.052 + 1.3
  const behind = step(0, sin(th))
  const comp = vec2(C + vec2(cos(th) * R * 8.5, sin(th) * R * 0.4 + R * 0.12))
  const cq = vec2(mix(p.point, ql, behind) - comp)
  const cr = R * 0.11
  const cqq = dot(cq, cq) / (cr * cr)
  const compI = (exp(-cqq) * 2.4 + exp(-cqq * 0.06) * 0.2) * (1 - bit(flags, 2))
  col = vec3(col + vec3(1, 0.93, 0.82) * compI)

  col = vec3(col + mix(vec3(1, 0.5, 0.16), vec3(1, 0.18, 0.08), hot) * halo * tdeGlow * (1 + 2.5 * mBoom + 2.5 * quasar))

  // Accretion disk
  let dc = vec2(e.x, e.y / 0.21)
  let rd = length(dc) / R
  const ang = atan(dc.y, dc.x)
  // 1.6.0 real-looking hole: behind the hole the far disk is drawn where gravity bends its light (a hat over the shadow);
  //   below it, where the near disk does not cover, the far disk's underside shows as a soft glow with no streaks (gas, not glass).
  //   Still one disk lookup per pixel, only its coordinates change, so tool clumps follow the bend too.
  // Inner edge of the disk (ISCO): moves in as spin rises; between it and the shadow only sparse falling streams remain
  const isco = mix(1.95, 1.35, sp)
  let hatW = 0
  let lowGlow = 0
  if (rn2 > 1 && cm < 0.5) {
    const eb = vec2(eK / max(length(eK), 0.0001))
    if (e.y >= 0) {
      // Above: the far disk is drawn where gravity bends its light (a hat over the shadow), blended in over half a radius.
      //   Where each pixel lands on the disk is fitted to the analytic lensing curve (Beloborodov plus a strong-field log term,
      //   tabulated offline): the radius grows from 0.65 R at the shadow edge, faster toward the top; the direction stays the pixel's own.
      const x = rn2 - 1
      const sq = sqrt(eb.y)
      const rL = 0.65 + (0.95 + 0.8 * sq) * x + 0.4 * eb.y * x * x
      hatW = smoothstep(0, 0.5, e.y / R)
      // The bent image keeps the pixel's own direction on the disk, only its radius changes, so no new angle is needed
      const rdH = mix(rd, min(rL, 40), hatW)
      dc = vec2(dc * (rdH / max(rd, 0.0001)))
      rd = rdH
    } else {
      // Below: the far disk's underside as a soft glow, no streaks (gas, not glass). Its image radius is fitted the same way
      //   (it squeezes toward the shadow, more so near the sides); the side coming toward us is brighter, as on the disk
      //   Worked in log radius: k = ln(rL / 0.6), the glow is a soft band around rL ≈ 3 R (k ≈ 1.6)
      const k = (2.5 * (rn2 - 1)) / (0.35 - 0.65 * eb.y) - 1.6
      lowGlow = exp(-k * k * 3) * smoothstep(0, 0.6, -e.y / R) * (1 - 0.85 * eb.x)
    }
  }

  const rate = 1.5 / (rd * sqrt(rd) * 0.6 + 0.4)
  const phL = ph * (1 - 0.6 * dil)
  const c1 = fract(phL / (2 * PI))
  const c2 = fract(phL / (2 * PI) + 0.5)
  const w1 = 1 - abs(2 * c1 - 1)
  // During compaction the streaks are really pulled inward (not just clipped)
  const cPull = sh4.z
  const rdS = rd + cPull * 1.15
  const swirl = mix(
    w1 * streaks(ang + phL * 0.5 + c1 * 2 * PI * rate, rdS) + (1 - w1) * streaks(ang + phL * 0.5 + c2 * 2 * PI * rate, rdS),
    0.62,
    0.45 * hatW,
  )
  const redge = sh4.w
  const eatM = mix(1, 1 - smoothstep(redge - 0.4, redge, rd), cOn)
  const cFront =
    cOn * smoothstep(redge - 0.9, redge - 0.25, rd) * (1 - smoothstep(redge - 0.25, redge + 0.1, rd)) * smoothstep(0.8, 1.1, cA) * (1 - smoothstep(3.8, 5, cA))
  const cDim = sh2.z
  const regrow = sh2.w
  // Fuel (5-hour limit): the more is used, the more the outer edge shrinks and dims; near empty, only the brightest streaks remain
  const fuel = v.fuel
  const fz4 = clock.at(vec2(24, 0))
  const outer = 1 - smoothstep(fz4.x, fz4.y, rd)
  const sparse = mix(smoothstep(0.62, 0.9, swirl), 1, fz4.w)
  // In the hat the inner edge sits close to the shadow, as in a real hole (the bent far disk hugs it)
  const iscoH = mix(isco, 1.1, hatW)
  const inner = smoothstep(iscoH - 0.15, iscoH + 0.15, rd)
  const gap = (1 - inner) * smoothstep(1.0, 1.12, rn2) * (1 - hatW)
  const fil = smoothstep(0.78, 0.95, swirl) * gap * (0.35 + 0.3 * sp)
  const t = sat((5.4 - rd) / 3.6)
  // Doppler beaming: the side coming toward us (left) is clearly brighter, the receding side dimmer
  const bm = 0.5 - 0.5 * cos(ang)
  const beam = 0.3 + 1.5 * bm * sqrt(bm)
  const lively = (0.85 + 0.3 * bit(mode, 1)) * (1 + 1.0 * heatX * t)
  const diskI =
    (inner * swirl + fil) * outer * sparse * beam * (0.55 + 1.1 * t * t) * lively * eatM * fz4.z *
      (1 - 0.7 * cm) * (1 - 0.25 * dil) * tdeGlow * (1 + 0.5 * regrow + 1.2 * quasar) * cDim * mix(1, 0.13 + 0.25 * smoothstep(0.55, 0.95, t), dz) +
    cFront * 0.6 * outer * beam * inner
  let diskC = heat(sat(t * (1 - 0.6 * cm) * (1 - 0.35 * dil) * (1 + 0.3 * heatX + 0.5 * quasar)), max(hot, cm))
  // Model tint: keep brightness, change hue; long turns shift toward blue-white
  const lum = dot(diskC, vec3(0.3, 0.55, 0.15))
  diskC = vec3(mix(diskC, vec3(tint.x, tint.y, tint.z) * lum, tint.w * (1 - cm)))
  diskC = vec3(mix(diskC, vec3(0.72, 0.88, 1.4) * lum * 1.35, min(0.92, heatX * (0.35 + 0.65 * t))))
  // While waiting for you the disk dims so the breathing ring stands out
  diskC = vec3(diskC * (1 - 0.3 * waiting))
  // Dormant: a thin, dull-red ember ring, brightest at its inner edge
  diskC = vec3(mix(diskC, vec3(0.85, 0.2, 0.05) * (0.6 + 0.8 * t * t), dz * 0.9))
  const arcC = vec3(mix(heat(0.78, hot), vec3(tint.x, tint.y, tint.z) * 0.8, tint.w * (1 - cm)))

  // The clump a tool call sends in: colored by tool kind; at the inner edge it freezes, reddens and fades
  const kb = sat(age / 1.8)
  const kk = kb * kb
  const fz = sat((age - 1.8) / 1.4)
  const bA = fall.z - kk * 3 * PI - 0.7 * (1 - 1 / (1 + max(age - 1.8, 0) * 2.5))
  const bd = vec2(dc / R - vec2(cos(bA), sin(bA)) * mix(4.8, isco - 0.05, kk))
  const blob = exp(-dot(bd, bd) / (0.16 + 0.2 * (1 - kb) - 0.08 * fz)) * inFlight * (1.2 + 2.2 * kk) * (1 - fz) * (1 - fz)
  const blobC = mix(mix(diskC, kindColor(fall.w), step(0.5, fall.w)), vec3(0.7, 0.084, 0.028), fz)
  // Hot spots are drawn in spots (shapes)

  const shadow = (1 - smoothstep(R - 1.2, R + 1.2, rn2 * R)) * (1 - cm) + (1 - smoothstep(Rs - 1.2, Rs + 1.2, r)) * cm
  const back = smoothstep(-2, 2, e.y)
  col = vec3(col + (diskC * diskI + blobC * blob) * back * (1 - shadow))

  col = vec3(col + arcC * lowGlow * 0.32 * (1 - 0.82 * dz) * (1 - 0.3 * waiting) * mix(0.4, 1, smoothstep(0, 0.4, fuel)) * tdeGlow)

  // Photon ring; while waiting for approval it breathes about every 3 s
  const breathe = 1 + 3.2 * waiting * (0.5 + 0.5 * s21)
  // Photon ring: while spinning the near side is brighter and thinner; two thin subrings outside (light that went round once and twice more), the first breathes while waiting
  const appr = kL * sp
  const ring = exp(-((rn2 - 1.035) * (rn2 - 1.035)) / (0.00011 * (1 - 0.45 * appr))) * (1 + 0.7 * appr) * (1 - 0.6 * exK)
  const u1 = sat(1 - abs(rn2 - 1.07) / max(0.012, 1.3 / R))
  const u2 = sat(1 - abs(rn2 - 1.105) / max(0.009, 1.0 / R))
  const sub1 = u1 * u1 * u1
  const sub2 = u2 * u2 * u2
  const wb = waiting * (0.5 + 0.5 * s21)
  // Dormant: the photon ring sinks to a faint, steady glow
  const sleepy = mix(1, 0.26, dz)
  col = vec3(col + vec3(1, 0.9, 0.75) * ring * (0.75 + 2.4 * flash) * breathe * (1 + 0.7 * heatX) * (1 - cm) * sleepy)
  col = vec3(col + vec3(1, 0.86, 0.66) * ((sub1 * (0.14 + 2.6 * wb) + sub2 * (0.06 + 0.5 * wb)) * (1 + 0.5 * appr) * (1 - cm)))
  // Shock wave running outward after the compaction rebound
  col = vec3(col + vec3(0.875, 0.8, 0.725) * (ksG * ksG * ksG * 0.3 * cOn * step(0, sA) * (1 - smoothstep(0.2, 1.4, sA))))
  col = vec3(col + vec3(1, 0.66, 0.28) * exp(-max(rn2 - 1, 0) / 0.9) * 0.75 * wb * (1 - cm))

  // Trails, star debris, comet tail
  const tr = trail.at(vec2(p.point / size * vec2(TW, TH) - vec2(0.5, 0.5)))
  col = vec3(col + vec3(tr.x, tr.y, tr.z))

  // Planets, the star and the comet head are drawn in bodies (shapes): only their own small squares are computed, not every pixel

  // Event horizon: pure black
  col = vec3(col * (1 - shadow))

  // Neutron star
  const nsCore = 1 - smoothstep(Rs * 0.85, Rs * 1.05, r)
  const nsGlow = exp(-r / (Rs * 1.6)) * 0.55
  const ba = 1.25 + 0.45 * sin(time * 2.5)
  const bu = vec2(cos(ba), sin(ba))
  const along = dot(d, bu)
  const across = abs(d.x * bu.y - d.y * bu.x)
  const bw = Rs * 0.35 + abs(along) * 0.09
  const beams = exp(-(across * across) / (bw * bw)) * exp(-abs(along) / (R * 4.5)) * step(Rs, r) * (0.55 + 0.25 * sin(time * 5))
  col = vec3(col + (vec3(0.75, 0.88, 1) * (nsCore * 2.2 + nsGlow + beams)) * cm)

  // Error jets
  const nrm = vec2(-st, ct)
  const maj = vec2(ct, st)
  const jAl = dot(d, nrm)
  const jAc = dot(d, maj)
  // An error gives short blue-white jets, a quasar long golden ones: they share one jet formula
  const jEnv = sh3.w
  const qk = sh4.x
  const jw = R * mix(0.12, 0.1, qk) + abs(jAl) * mix(0.06, 0.045, qk)
  const jL = R * sh4.y
  const jet = exp(-(jAc * jAc) / (jw * jw)) * exp(-abs(jAl) / jL) * smoothstep(R * 0.9, R * 1.4, abs(jAl)) * (jEnv * 1.6 + quasar * 1.4)
  col = vec3(col + mix(vec3(0.55, 0.75, 1), vec3(1, 0.85, 0.6), qk) * jet)


  // Front half of the disk
  const front = 1 - back
  const nearH = 1 - smoothstep(R * 1.05, R * 1.5, r)
  col = vec3(col * (1 - sat(diskI * 3) * front * nearH) + (diskC * diskI + blobC * blob) * front)

  // Small holes on top
  col = vec3(col * (1 - sDark))

  const mapped = vec3(vec3(1, 1, 1) - exp(-col * 1.35))
  return vec4(mapped, 1)
})


// Bodies (shapes): each draws only its own small square; the app charges by the area a shape may cover, much cheaper than per pixel in world.
// 0 the fixed planet top left, 1–3 thrown planets, 4 the star, 5 the comet head. Drawn on top (world is already tone mapped, so the same curve is applied here)
const QX = [-1, 1, -1, 1, 1, -1]
const QY = [-1, -1, 1, -1, 1, 1]
const tone = (c: vec3) => vec3(vec3(1, 1, 1) - exp(-c * 1.35))
const bodies = shapes(
  { count: 6, instances: 6, cover: 0.13 },
  (vi, n) => {
    const R = radius()
    const C = center()
    const prad = max(R * 0.075, 4)
    const P = clock.at(vec2(POS + max(n - 1, 0), 0))
    const isPark = 1 - step(0.5, n)
    const isPl = step(0.5, n) * (1 - step(3.5, n))
    const isSt = 1 - step(0.5, abs(n - 4))
    const isKo = 1 - step(0.5, abs(n - 5))
    const park = vec2(C + vec2(-3.6 * R, 1.25 * R + 6 * sin(time * 0.35)))
    const at = vec2(mix(vec2(P.x, P.y), park, isPark))
    const near = sat((2.4 * R - length(vec2(at - C))) / (1.3 * R)) * step(1.5, P.w) * isPl
    const stretch = 1 + 3 * near * near
    // An eaten planet (state 3) stays at the edge for 2.4 s, fading
    const fzP = sat((time - P.z) / 2.4)
    const plOn = step(0.5, P.w) * (1 - step(2.5, P.w)) + (1 - step(0.5, abs(P.w - 3))) * (1 - fzP) * (1 - fzP)
    const stOn = (1 - step(0.5, abs(P.w - 2))) + (1 - step(0.5, abs(P.w - 4))) * (1 - smoothstep(0, 1.4, time - P.z))
    const koOn = 1 - step(0.5, abs(P.w - 2))
    const on = isPark + isPl * plOn + isSt * stOn + isKo * koOn
    const half = prad * (isPark * 2.4 + isPl * 2.3 * stretch + isSt * 10.5 + isKo * 5.2)
    const toC = vec2(C - at)
    const ang = atan(toC.y, toC.x)
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(at + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, isSt + 2 * isKo, half),
      b: vec4(on, near, stretch, ang),
      hide: on < 0.01,
    }
  },
  s => {
    const R = radius()
    const prad = max(R * 0.075, 4)
    const pd = vec2(s.a.x, s.a.y)
    const kind = floor(s.a.z + 0.5)
    const on = s.b.x
    const edge = 1 - smoothstep(0.75, 1, max(abs(pd.x), abs(pd.y)) / s.a.w)
    if (kind < 0.5) {
      const ux = vec2(cos(s.b.w), sin(s.b.w))
      const uy = vec2(-ux.y, ux.x)
      const stretch = s.b.z
      const lx = dot(pd, ux) / (prad * stretch)
      const ly = (dot(pd, uy) * sqrt(stretch)) / prad
      const pr = length(vec2(lx, ly))
      const body = 1 - smoothstep(0.92, 1.05, pr)
      const lit = sat(lx / max(pr, 0.001)) * smoothstep(0.55, 1, pr) * body
      const rimC = mix(vec3(1, 0.86, 0.66), vec3(1, 0.32, 0.12), s.b.y)
      const glowP = exp(-pr * pr * 0.9) * 0.08 * edge
      return vec4(tone(vec3(rimC * (lit * 1.3 + glowP))) * on, body * 0.92 * on)
    }
    if (kind < 1.5) {
      const srad = prad * 1.5
      const sq = dot(pd, pd) / (srad * srad)
      return vec4(tone(vec3(vec3(1, 0.95, 0.85) * (exp(-sq) * 2.5 + exp(-sq * 0.08) * 0.25 * edge))) * on, 0)
    }
    const kq2 = dot(pd, pd) / (prad * prad)
    return vec4(tone(vec3(vec3(0.75, 0.88, 1) * (exp(-kq2 * 2) * 2 + exp(-kq2 * 0.15) * 0.2 * edge))) * on, 0)
  },
)

// Rings and halos of the small holes (shapes): each draws only a square 4.5 radii wide, fading at the edge
const minis = shapes(
  { count: 6, instances: 3, cover: 0.2 },
  (vi, k) => {
    const m = miniAt(k)
    const half = m.z * 4.5
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(vec2(m.x, m.y) + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, m.z, half),
      b: vec4(m.w, miniBoost(k), 0, 0),
      hide: m.w < 0.02,
    }
  },
  s => {
    const sr = s.a.z
    const rs = length(vec2(s.a.x, s.a.y))
    const sz = min(1, s.a.z / max(radius() * 0.24, 0.5))
    const edge = 1 - smoothstep(0.6, 1, rs / s.a.w)
    const sring = exp(-((rs / sr - 1.08) * (rs / sr - 1.08)) / 0.004)
    const shalo = exp(-max(rs - sr, 0) / (sr * 1.4)) * 0.4 * s.b.y * edge
    const outside = smoothstep(sr - 1, sr + 1, rs)
    return vec4(tone(vec3((vec3(1, 0.86, 0.62) * sring * 1.3 + vec3(1, 0.5, 0.18) * shalo) * sz * outside)), 0)
  },
)

// Supernova remnants (shapes): one each at turns 5, 15, 50, 100, in four corners of the right half; a flash first, then slowly growing into a filamentary nebula
// Each milestone's remnant is twice the size of the last (a per-instance constant, so it costs nothing per pixel)
const NS = [0.5, 1, 2, 4]
const NX = [0.88, 0.56, 0.96, 0.62]
const NY = [0.9, 0.88, 0.3, 0.14]
const novae = shapes(
  { count: 6, instances: 4, cover: 0.32 },
  (vi, k) => {
    const R = radius() * (k < 0.5 ? NS[0]! : k < 1.5 ? NS[1]! : k < 2.5 ? NS[2]! : NS[3]!)
    const c18 = clock.at(vec2(18, 0))
    const t0 = k < 0.5 ? c18.x : k < 1.5 ? c18.y : k < 2.5 ? c18.z : c18.w
    const a = time - t0
    const on = step(0.5, t0) * step(0, a)
    const half = R * 1.55
    const at = vec2(size.x * (k < 0.5 ? NX[0]! : k < 1.5 ? NX[1]! : k < 2.5 ? NX[2]! : NX[3]!), size.y * (k < 0.5 ? NY[0]! : k < 1.5 ? NY[1]! : k < 2.5 ? NY[2]! : NY[3]!))
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(at + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, a, half),
      b: vec4(on, k + 1, R, 0),
      hide: on < 0.5,
    }
  },
  s => {
    const v2 = vec2(s.a.x, s.a.y)
    const a = s.a.z
    const kk = s.b.y
    const R = s.b.z
    const dd = dot(v2, v2)
    const flash = exp(-((a - 0.25) * (a - 0.25)) / 0.08) * exp(-dd / (R * R * 0.02)) * 3 + exp(-a * 0.9) * exp(-dd / (R * R * 0.6)) * 0.5
    const sz = R * (0.1 + 0.7 * (1 - exp(-a / 9)))
    const dist = sqrt(dd)
    const r = dist / sz
    const u = vec2(v2.x / sz, v2.y / sz)
    const w1 = sin(u.x * 4.3 + kk * 1.7 + 1.3 * sin(u.y * 3.1 + kk)) * sin(u.y * 3.9 - kk * 2.3 + 1.3 * sin(u.x * 2.7 - kk))
    const w2 = sin(u.x * 9.1 + u.y * 5.3 + kk * 0.9 + 2 * w1) * sin(u.y * 8.3 - u.x * 4.1 - kk)
    const rr = r * (1 + 0.08 * w1)
    const rim = exp(-((rr - 0.78) * (rr - 0.78)) / 0.06) * (0.7 + 0.3 * w1)
    const fill = exp(-(rr * rr) / 0.4) * (0.6 + 0.25 * w1 + 0.15 * w2)
    const core = exp(-(r * r) / 0.05)
    const rimC = mix(vec3(1, 0.3, 0.35), vec3(1, 0.55, 0.3), fract(kk * 0.37))
    const fillC = mix(vec3(0.35, 0.75, 1), vec3(0.5, 0.95, 0.8), fract(kk * 0.61))
    const edge = 1 - smoothstep(0.7, 1, dist / s.a.w)
    const c = vec3((rimC * rim * 0.32 + fillC * fill * 0.2 + vec3(0.8, 0.9, 1) * core * 0.12) * smoothstep(0.2, 1.5, a) + vec3(1, 0.95, 0.85) * flash)
    return vec4(tone(vec3(c * edge)), 0)
  },
)

// Hot spots (shapes): one per message sent, circling just outside the inner edge, fading over minutes; hidden by the shadow when directly behind the hole
const spots = shapes(
  { count: 6, instances: 3, cover: 0.03 },
  (vi, k) => {
    const R = radius()
    const C = center()
    const c0 = clock.at(vec2(0, 0))
    const c19 = clock.at(vec2(19, 0))
    const sh = clock.at(vec2(20, 0))
    const sh2 = clock.at(vec2(21, 0))
    const st0 = k < 0.5 ? c19.x : k < 1.5 ? c19.y : c19.z
    const sa = time - (st0 - 1)
    const cm = c0.z
    const sp = sh.z
    const Rq = R * (1 - 0.14 * sh2.x + 0.1 * sh2.y)
    const rr = mix(1.95, 1.35, sp) + 0.25
    const a = k * 2.1 + 1 - sa * 1.25
    const ex = cos(a) * rr * Rq
    const ey = sin(a) * rr * Rq * 0.21
    const ct = cos(TILT)
    const st = sin(TILT)
    const dd = vec2(ex * ct - ey * st, ex * st + ey * ct)
    const waiting = bit(floor(v.mode + 0.5), 2)
    const amp =
      step(0.5, st0) * (1 - step(300, sa)) * (0.9 + 1.5 * exp(-sa * 1.5)) * exp(-sa / 120) * smoothstep(0, 0.3, sa) * (0.3 + 1.5 * pow(0.5 + 0.5 * -cos(a), 1.5)) *
      (1 - cm) * (1 - 0.3 * waiting) * sh2.z * (1 - clock.at(vec2(15, 0)).w)
    const half = R * 0.5
    const off = vec2(QX[vi]! * half, QY[vi]! * half)
    return {
      at: vec2((vec2(vec2(C + dd) + off) / size) * 2 - 1),
      a: vec4(off.x, off.y, Rq, half),
      b: vec4(amp, dd.x, dd.y, sp),
      hide: amp < 0.01,
    }
  },
  s => {
    const ct = cos(TILT)
    const st = sin(TILT)
    const o = vec2(s.a.x, s.a.y)
    const e = vec2(o.x * ct + o.y * st, -o.x * st + o.y * ct)
    const q = vec2(vec2(e.x, e.y / 0.21) / s.a.z)
    const edge = 1 - smoothstep(0.7, 1, max(abs(o.x), abs(o.y)) / s.a.w)
    // The part behind the hole that falls inside the D-shaped shadow is hidden (same shadow formula as world)
    const R = s.a.z
    const sp = s.b.w
    const dp = vec2(vec2(s.b.y, s.b.z) + o)
    const ep = vec2(dp.x * ct + dp.y * st, -dp.x * st + dp.y * ct)
    const eK = vec2(ep - vec2(0.11 * sp * R, 0))
    const rK = length(eK) / R
    const kL = max(-eK.x / max(rK * R, 1), 0)
    const rn2 = rK / (1 - 0.22 * sp * kL * kL * kL)
    const vis = 1 - (1 - smoothstep(R - 1.2, R + 1.2, rn2 * R)) * smoothstep(-2, 2, ep.y)
    return vec4(tone(vec3(vec3(1, 0.92, 0.78) * (exp(-dot(q, q) / 0.035) * s.b.x * edge * vis))), 0)
  },
)

// Edge light (shapes): while Claude works, a gold light runs round the window, like a ship's viewport at work.
//   Disk colors (warm white core, amber glow), not the model's, so it doesn't read as an ordinary app frame; one lap in about 12 s,
//   dragged by gravity along the stretch nearest the hole (down to 65% speed); it fades in and out with the disk's speed.
//   While waiting for you (a permission ask, or the turn is done and it is your move) it stops and the whole frame breathes;
//   asleep (cache expired) it is dark.
//   The frame is the window below the title bar (TOP points): the right, bottom and top edges are fixed, so nothing has to be
//   estimated and it stays put across displays. The left edge is the window's own; with the sidebar open the light slips
//   behind it and comes out at the top. (12-06 a left edge estimated from the prompt box went wrong after moving the window
//   to another display: the box position only updates on the app's next layout.)
//   Four thin strips along that frame, so only the border is computed, not every pixel.
//   1.5.4: cover was 0.12, past which a window wider than about 1100 points drew nothing; now 0.2 with 30-point strips.
const EW = 30
const TOP = 42
const frameL = () => 0
const edgeLight = shapes(
  { count: 6, instances: 4, cover: 0.2 },
  (vi, k) => {
    const c0 = clock.at(vec2(0, 0))
    const run = clamp((c0.y - 0.3) / 1.2, 0, 1)
    const md = floor(v.mode + 0.5)
    const idle = (1 - bit(md, 1)) * (1 - bit(md, 8))
    const waiting = max(bit(md, 2), idle)
    const L = frameL()
    const T = size.y - TOP
    const horiz = 1 - step(1.5, k)
    const top = mod(k, 2)
    const x0 = mix(mix(L, size.x - EW, top), L, horiz)
    const x1 = mix(x0 + EW, size.x, horiz)
    const y0 = mix(EW, mix(0, T - EW, top), horiz)
    const y1 = mix(T - EW, y0 + EW, horiz)
    const px = mix(x0, x1, step(0, QX[vi]!))
    const py = mix(y0, y1, step(0, QY[vi]!))
    return {
      at: vec2((vec2(px, py) / size) * 2 - 1),
      a: vec4(px, py, run, waiting),
      b: vec4(L, T, 0, 0),
      hide: run + waiting < 0.01,
    }
  },
  s => {
    const run = s.a.z
    const waiting = s.a.w
    const L = s.b.x
    const T = s.b.y
    const C = center()
    const mx = (L + size.x) * 0.5
    const my = T * 0.5
    const hw = (size.x - L) * 0.5 - 3
    const hh = T * 0.5 - 3
    const rad = 10
    const per = 4 * (hw + hh)
    const param = (qx: number, qy: number) =>
      abs(qy) / max(hh, 1) > abs(qx) / max(hw, 1)
        ? (qy > 0 ? hw + qx : 3 * hw + 2 * hh - qx)
        : (qx > 0 ? 2 * hw + hh - qy : 4 * hw + 3 * hh + qy)
    const qx = s.a.x - mx
    const qy = s.a.y - my
    const ex = abs(qx) - (hw - rad)
    const ey = abs(qy) - (hh - rad)
    const ax = max(ex, 0)
    const ay = max(ey, 0)
    const sd = sqrt(ax * ax + ay * ay) + min(max(ex, ey), 0) - rad
    const hole = param(C.x - mx, C.y - my) / per
    const u = time / 12
    const warp = u - (0.35 * sin(2 * PI * (u - hole))) / (2 * PI)
    const dd = mod(fract(warp) * per - param(qx, qy) + per * 2, per)
    const beam = exp(-dd / (per * 0.06)) * (1 - smoothstep(per * 0.16, per * 0.18, dd))
    const line = exp(-(sd * sd) / 0.8)
    // Tight halo (Bruce 12-06: less spread reads better): no long tail, gone within about 12 points of the line
    const glow = exp(-abs(sd) / 3.5) * 0.4 * (1 - smoothstep(10, 16, abs(sd)))
    const breath = waiting * (0.5 + 0.5 * sin(time * 2.1)) * (line * 0.45 + glow * 0.6)
    const lit = beam * run * (1 - waiting)
    return vec4(tone(vec3(vec3(1, 0.965, 0.9) * (lit * line * 1.5) + vec3(0.85, 0.6, 0.3) * (lit * glow + breath))), 0)
  },
)

export default shader({ fps: 30, passes: [clock, trail, world, novae, spots, bodies, minis, edgeLight] })
