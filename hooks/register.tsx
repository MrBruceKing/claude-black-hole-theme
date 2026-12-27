import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionRateLimit, ThemeAmbience, ThemeCue, ThemeSetArgs } from 'claude-code'

import type { Phase } from '../types'
import { makeColors } from './make-colors.js'
import { DORMANT, WAKE_CUE, ambienceFor, nextSwapMs, toAmbienceName, variantCount } from './ambience.js'
import type { AmbienceName } from './ambience.js'

const P = 'black-hole-theme'
const SCENE = 'black-hole'
const LIMIT = 400_000 // context treated as "full"
const HOUR = 3_600_000 // prompt cache lifetime, when the engine gives no expiry of its own
const FIVE_MIN = 300_000

// ---- state the shader and the status line read ----
const tools = atom({ plugin: 'black-hole-theme', key: 'tools' } as const, 0)
const ctx = atom({ plugin: 'black-hole-theme', key: 'ctx' } as const, 0)
const win = atom({ plugin: 'black-hole-theme', key: 'win' } as const, 0) // the model's context window, 0 until known
const busy = atom({ plugin: 'black-hole-theme', key: 'busy' } as const, 0)
const cold = atom({ plugin: 'black-hole-theme', key: 'cold' } as const, 0) // 1 once the prompt cache has expired: the hole goes dormant
const spent = atom({ plugin: 'black-hole-theme', key: 'spent' } as const, 0) // 1 while the 5-hour or weekly limit is used up: a neutron star
const agents = atom({ plugin: 'black-hole-theme', key: 'agents' } as const, [] as string[]) // running subagents
const errs = atom({ plugin: 'black-hole-theme', key: 'errs' } as const, 0) // turns that ended in an error
const compacts = atom({ plugin: 'black-hole-theme', key: 'compacts' } as const, 0) // compactions seen
const MASS_FULL = 400 // tool calls at which the hole reaches its largest (+25%)
const waiting = atom({ plugin: 'black-hole-theme', key: 'waiting' } as const, 0) // a permission prompt or question is open
const model = atom({ plugin: 'black-hole-theme', key: 'model' } as const, 0) // four tiers, low to high: Haiku 2, Sonnet 1, Opus 0 (also any unknown model), Fable and above 3
const kind = atom({ plugin: 'black-hole-theme', key: 'kind' } as const, 0) // kind of the latest tool call

// 0 other, 1 shell, 2 write, 3 web, 4 read, 5 ships something out (a message, a push, a release, a deploy), 6 delegates
// Shell commands that leave the machine count as shipping out, not as plain shell
const SHIP_RE = /\bgit(\s+-[cC]\s+\S+)*\s+push\b|\bgh\s+(pr\s+(create|merge)|release\s+create)\b|\b(npm|pnpm|yarn|cargo|gem|poetry)\s+publish\b|\btwine\s+upload\b|\bdocker\s+push\b|\b(netlify|vercel|firebase|fly|flyctl)\s+deploy\b|\bwrangler\s+(pages\s+)?deploy\b|\bterraform\s+apply\b|\bkubectl\s+apply\b/
const SEND_RE = /send|reply|forward|create_draft|create_event|post|publish|teams_|line-desktop/i
const WEB_RE = /browser|Claude_Browser|playwright|claude-in-chrome|firecrawl|WebFetch|WebSearch|navigate/i
const toolKind = (tool: string, command = ''): number => {
  if (tool === 'Bash' && SHIP_RE.test(command)) return 5
  if (SEND_RE.test(tool) && !/search|list|get_|read/i.test(tool)) return 5
  if (tool === 'Edit' || tool === 'Write' || tool === 'NotebookEdit') return 2
  if (tool === 'Bash') return 1
  if (WEB_RE.test(tool)) return 3
  if (tool === 'Agent' || tool === 'Skill' || tool === 'Workflow') return 6
  if (tool === 'Read' || tool === 'Grep' || tool === 'Glob' || /search|list|get_|read/i.test(tool)) return 4
  return 0
}
const modelIndex = (name: string): number => {
  const n = name.toLowerCase()
  // Fable and anything above it (Mythos) share the top tier; an unrecognized name falls back to Opus
  return n.includes('haiku') ? 2 : n.includes('sonnet') ? 1 : n.includes('fable') || n.includes('mythos') ? 3 : 0
}
async function readModel($: EngineInterface): Promise<void> {
  try {
    const m = modelIndex(await $.session.model())
    if (m !== (await read($, model))) await update($, model, () => m)
  } catch {}
}
const machine = atom({ plugin: 'black-hole-theme', key: 'machine' } as const, '')
const phase = atom({ plugin: 'black-hole-theme', key: 'phase' } as const, { kind: 'none' } as Phase)
const now = atom({ plugin: 'black-hole-theme', key: 'now' } as const, 0)
const fiveH = atom({ plugin: 'black-hole-theme', key: 'fiveH' } as const, -1)

// ---- black hole look ----

const bh = makeColors({
  label: 'Black Hole',
  only: 'dark',
  roles: { accent: '#9DB2FF', danger: '#F0656A', success: '#4CC38A', warning: '#E9B44C', pro: '#B49CFF' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#05060C',
        'surface-1': '#0B0D18',
        'surface-2': '#121526',
        'surface-3': '#191D33',
        'text-primary': '#ECEEF8',
        'text-secondary': '#C3C7DA',
        'text-muted': '#8D93AD',
      },
    },
  },
})

// Message card opacity over the black hole (0-100): 80 by default, adjustable in /config
let msgAlpha = 'CC'

function toMsgAlpha(value: unknown): string {
  if (value === undefined || value === null || value === '') return 'CC'
  const n = typeof value === 'string' ? Number(value.replace('%', '').trim()) : Number(value)
  if (!Number.isFinite(n)) return 'CC'
  const clamped = Math.max(0, Math.min(100, Math.round(n)))
  if (clamped >= 100) return ''
  return Math.round((clamped / 100) * 255).toString(16).toUpperCase().padStart(2, '0')
}

function bhColorsFor(alpha: string): typeof bh.theme {
  return {
    ...bh.theme,
    inputs: {
      ...bh.theme.inputs,
      dark: { ...bh.theme.inputs.dark, 'bg-user-message': `#161A33${alpha}`, 'text-user-message': '#ECEEF8' },
    },
  } as typeof bh.theme
}

// Frosted glass between the scene and the chat: light by default, off in /config
let glass = { blur: 2, opacity: 0.2 }
const BH_BASE: ThemeSetArgs = {
  colors: bhColorsFor('CC'),
  backdrop: { scene: SCENE, glass: { blur: 2, opacity: 0.2 } },
  overrideColorScheme: 'dark',
}

function bhStyleFor(alpha: string): ThemeSetArgs['style'] {
  return {
    Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 24 },
    Heading: { color: '#F2C879', fontWeight: 'semibold' },
    UserMessage: { radius: 16, paddingX: 14, paddingY: 10 },
    AssistantMessage: { backgroundColor: alpha ? `#0B0D18${alpha}` : 'surface-1', radius: 12, padding: 14 },
    ToolUse: { backgroundColor: alpha ? `#121526${alpha}` : 'surface-2', radius: 8, paddingX: 8 },
  }
}

// Played by the app's own speaker menu (top right), at the volume chosen there.
// A slow organ-like motif: fundamental plus an octave below, soft attack, long tail.
const MOTIF = (notes: string[], low: string[]): ThemeCue => ({
  layers: [
    { wave: 'sine', notes, step: 0.62, attack: 0.06, release: 1.1, gain: 0.32 },
    { wave: 'sine', notes: low, step: 0.62, attack: 0.08, release: 1.1, gain: 0.22 },
  ],
  reverb: 0.55,
})

// The done motif, chosen in /config: the classic A E A E, or the falling E B A
const DONE_CUES: Record<string, ThemeCue> = {
  classic: MOTIF(['A4', 'E5', 'A4', 'E5'], ['A3', 'E4', 'A3', 'E4']),
  falling: MOTIF(['E5', 'B4', 'A4'], ['E4', 'B3', 'A3']),
}
type DoneName = 'classic' | 'falling'
const DONE_NAMES: readonly DoneName[] = ['classic', 'falling']

// What plays now. /config sets the starting choice; a pick from the right-click menu is kept in $.store and wins.
// 432 and 528 move to their next close variant every 3 to 5 minutes (hooks/ambience.js)
let ambName: AmbienceName = 'quiet'
let ambVariant = 0
let ambSwapAt = 0
let doneName: DoneName = 'classic'
// Wake chord (on by default): while dormant, the "message sent" cue is an organ chord, played through the app's speaker menu
let wakeChord = true
// When the dormant hole was relit: the ambience changes back a few seconds later, so the chord sounds first
let relitAt = 0
// Whether our theme is the one applied (another theme may have replaced it); reset on reload, set again when applied
let themeOn = false
// When the engine says the prompt cache expires (0: not given), and when the last message was sent
let cacheUntil = 0
let submittedAt = 0
// The conversation last seen (its transcript path), and whether our own start is over
let seenPath = ''
let started = false
// Menu labels are fixed English (they don't follow the system language): short enough to read at a glance
const AMB_LABEL: Record<AmbienceName, string> = { quiet: 'Quiet', 'deep space': 'Deep Space', voyager: 'Voyager', focus: 'Focus', '432 resonance': '432 Hz Resonance', '528 bright': '528 Hz Bright' }
const DONE_LABEL: Record<DoneName, string> = { classic: 'Classic (A E A E)', falling: 'Falling (E B A)' }

const bhSound = (ambience: ThemeAmbience, wake = false): ThemeSetArgs['sound'] => ({
  // The speaker menu can turn just the ambience off and keep the cues
  ambience,
  cues: {
    // Only while dormant: the next message relights the hole with an organ chord
    ...(wake ? { send: WAKE_CUE } : {}),
    // done sounds finished (classic A E A E, or E B A falling home); ask rises and hangs, like a question
    done: DONE_CUES[doneName],
    ask: MOTIF(['B4', 'E5'], ['B3', 'E4']),
    // compaction: a tone sinking two octaves as the disk is swallowed, over a low swell that peaks at the rebound
    // (cue layers all start together and attack is a fade-in, not a delay, so the swell does the timing)
    compact: {
      layers: [
        { wave: 'sine', notes: ['E5'], glide: -24, attack: 0.03, release: 0.9, gain: 0.22 },
        { wave: 'sine', notes: ['A2'], attack: 0.8, release: 1.6, gain: 0.22 },
      ],
      reverb: 0.5,
    },
  },
})

// The still shown before the shader loads, or when it can't play (Reduce Motion, mobile, slow GPU).
// Drawn to match the shader's first frame (same center, size, tilt, planet), so switching only fades the stars in.
// At 1600x1000: R = 95, center (1200, 340), disk tilt 9.2 deg, squash 0.21.
const BH_STARS: string = (() => {
  let s = 20261203
  const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648)
  return Array.from({ length: 70 }, () => {
    const b = rnd()
    return `<circle cx="${Math.round(rnd() * 1600)}" cy="${Math.round(rnd() * 1000)}" r="${(0.6 + b * 1.1).toFixed(1)}" opacity="${(0.2 + b * b * 0.6).toFixed(2)}"/>`
  }).join('')
})()

// Accretion disk: ring between two ellipses (inner 1.9R, outer 4.6R, squash 0.21)
const DISK = 'M -440 0 A 440 92 0 1 0 440 0 A 440 92 0 1 0 -440 0 Z M -180 0 A 180 38 0 1 0 180 0 A 180 38 0 1 0 -180 0 Z'

const DISK_G = `<g filter="url(#soft)"><path d="${DISK}" fill="url(#disk)" fill-rule="evenodd" opacity="0.85"/><path d="${DISK}" fill="url(#beam)" fill-rule="evenodd"/></g>`

const BH_STILL = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="n1" cx="288" cy="220" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#140A24"/><stop offset="1" stop-color="#140A24" stop-opacity="0"/></radialGradient>
<radialGradient id="n2" cx="672" cy="880" r="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#06101C"/><stop offset="1" stop-color="#06101C" stop-opacity="0"/></radialGradient>
<radialGradient id="halo" cx="0" cy="0" r="400" gradientUnits="userSpaceOnUse"><stop offset="0.2" stop-color="#FF8A30" stop-opacity="0.22"/><stop offset="1" stop-color="#FF8A30" stop-opacity="0"/></radialGradient>
<radialGradient id="disk" cx="0" cy="0" r="440" gradientUnits="userSpaceOnUse" gradientTransform="scale(1 0.21)"><stop offset="0.41" stop-color="#FFE9CF"/><stop offset="0.58" stop-color="#FFA544"/><stop offset="0.8" stop-color="#9A2A0A" stop-opacity="0.7"/><stop offset="1" stop-color="#5A1404" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="-440" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD9A8" stop-opacity="0.35"/><stop offset="0.6" stop-color="#FFD9A8" stop-opacity="0"/></linearGradient>
<clipPath id="front"><path d="M -104 0 A 104 104 0 0 0 104 0 Z"/></clipPath>
<radialGradient id="planet" cx="0.8" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#05060A"/><stop offset="0.85" stop-color="#3A2A1C"/><stop offset="1" stop-color="#FFDCA8"/></radialGradient>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<rect width="1600" height="1000" fill="#020205"/>
<rect width="1600" height="1000" fill="url(#n1)"/>
<rect width="1600" height="1000" fill="url(#n2)"/>
<g fill="#DCE2FF">${BH_STARS}</g>
<circle cx="858" cy="221" r="7" fill="url(#planet)"/>
<g transform="translate(1200 340) rotate(9.2)">
<circle r="400" fill="url(#halo)"/>
${DISK_G}
<path d="M -110 0 A 110 110 0 0 1 110 0" fill="none" stroke="#FFB860" stroke-width="20" opacity="0.75" filter="url(#soft)"/>
<path d="M -103 0 A 103 103 0 0 0 103 0" fill="none" stroke="#FFB860" stroke-width="6" opacity="0.35" filter="url(#soft)"/>
<circle r="98.5" fill="none" stroke="#FFE6BE" stroke-width="2.5"/>
<circle r="95" fill="#000"/>
<g clip-path="url(#front)">${DISK_G}</g>
</g>
</svg>`

// The person moved to another theme in this conversation: remembered across a reload, which would take the screen back.
// Only counted once our own start is over, so a theme that sets itself at startup does not keep the hole from showing
const YIELD_KEY = 'yield:'
async function setYield($: EngineInterface, isYielded: boolean): Promise<void> {
  try {
    const k = await doneKey($)
    if (k === undefined) return
    if (isYielded) await $.store.set(YIELD_KEY + k, await $.clock.now())
    else await $.store.delete(YIELD_KEY + k)
  } catch {}
}
async function hasYielded($: EngineInterface): Promise<boolean> {
  try {
    const k = await doneKey($)
    return k !== undefined && Number(await $.store.get(YIELD_KEY + k)) > 0
  } catch {
    return false
  }
}

async function applyTheme($: EngineInterface): Promise<void> {
  const base: ThemeSetArgs = { ...BH_BASE, colors: bhColorsFor(msgAlpha), backdrop: { scene: SCENE, glass } }
  const style = bhStyleFor(msgAlpha)
  // While dormant, the dormant ambience; otherwise the chosen scene. If the app refuses a scene, fall back to Deep Space rather than silence
  const asleep = (await read($, cold)) === 1 || relitAt > 0
  const sound = asleep ? bhSound(DORMANT, wakeChord) : bhSound(ambienceFor(ambName, ambVariant))
  const attempts: ThemeSetArgs[] = [
    { ...base, style, sound },
    { ...base, style, sound: bhSound(ambienceFor('deep space', 0)) },
    { ...base, style },
    base,
  ]
  for (const [i, look] of attempts.entries()) {
    try {
      const set = await $.theme.set(look)
      if (!set.isDrawn) $.ui.status(set.reason)
      themeOn = true
      return
    } catch (error) {
      $.ui.log(String(error))
      if (i === 0) $.ui.toast(`This ambience was refused, playing Deep Space instead: ${String(error).slice(0, 80)}`)
    }
  }
}

// ---- sound picks ----
async function loadSoundPicks($: EngineInterface): Promise<void> {
  const a = await $.store.get('ambience')
  if (a !== undefined) ambName = toAmbienceName(a)
  const d = await $.store.get('doneCue')
  if (d === 'classic' || d === 'falling') doneName = d
}

async function pickAmbience($: EngineInterface, name: AmbienceName): Promise<void> {
  ambName = name
  ambVariant = 0
  ambSwapAt = 0
  await $.store.set('ambience', name)
  $.ui.invalidate('ui.render') // the menu's check mark follows the pick
  await applyTheme($)
}

async function pickDone($: EngineInterface, name: DoneName): Promise<void> {
  doneName = name
  await $.store.set('doneCue', name)
  $.ui.invalidate('ui.render')
  await applyTheme($)
}

async function rotateAmbience($: EngineInterface): Promise<void> {
  if (!themeOn || variantCount(ambName) < 2 || (await read($, cold)) === 1) return
  const t = await $.clock.now()
  if (ambSwapAt === 0) ambSwapAt = t + nextSwapMs()
  if (t < ambSwapAt) return
  ambVariant += 1
  ambSwapAt = t + nextSwapMs()
  await applyTheme($)
}

// ---- status line ----
const mmss = (ms: number): string => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// The engine's own expiry wins: the cache can live 5 minutes instead of an hour
const expiry = (at: number): number => (cacheUntil > 0 ? cacheUntil : at + HOUR)

const timerText = (p: Phase, t: number): string => {
  if (p.kind === 'none') return ''
  if (p.kind === 'working') return `⏱ ${mmss(t - p.startedAt)}`
  const left = expiry(p.at) - t
  if (left <= 0) return '⌛ cache cold'
  return left <= FIVE_MIN ? `⏳ ${mmss(left)} !` : `⏳ ${mmss(left)}`
}

// A window whose reset time has passed counts as unused: the engine only says so with the next response
const usedNow = (r: SessionRateLimit, t: number): number =>
  r.resetsAt !== undefined && Date.parse(r.resetsAt) <= t ? 0 : r.percentUsed

async function setFiveH($: EngineInterface, rs: readonly SessionRateLimit[]): Promise<void> {
  const t = await $.clock.now()
  const r = rs.find(x => x.kind === 'five_hour')
  const used = r === undefined ? -1 : usedNow(r, t)
  if (used !== (await read($, fiveH))) await update($, fiveH, () => used)
  // Out of fuel: the 5-hour or the weekly limit is used up
  const out = rs.some(x => (x.kind === 'five_hour' || x.kind === 'seven_day') && usedNow(x, t) >= 100) ? 1 : 0
  if (out !== (await read($, spent))) await update($, spent, () => out)
}

async function setWin($: EngineInterface, w: number): Promise<void> {
  if (w > 0 && w !== (await read($, win))) await update($, win, () => w)
}

// Just compacted: the figure is gone (the engine gives none until the next response), or fell below half, from over 50K.
// No figure means zero, never the old value, or the hole would stay red until the next response
async function setCtx($: EngineInterface, n: number | undefined): Promise<void> {
  const before = await read($, ctx)
  if (before > 50_000 && (n === undefined || (n > 0 && n < before * 0.5))) await update($, compacts, c => (c + 1) % 1024)
  if (before !== (n ?? 0)) await update($, ctx, () => n ?? 0)
}

async function readUsage($: EngineInterface): Promise<void> {
  try {
    const u = await $.session.usage()
    cacheUntil = u.promptCache?.expiresAt ?? 0
    await setWin($, u.context.window)
    await setCtx($, u.context.tokens)
    await setFiveH($, u.rateLimits)
  } catch {}
}

// When the last turn ended, kept in the plugin store as well, one key per conversation (its transcript path).
// Seen in 1.5.2: after /reload-plugins re-read the plugin, the session's `phase` came back as 'none', so the
// countdown had no start and the hole never went dormant. At start and reload an empty phase is restored from here.
const DONE_KEY = 'doneAt:'
const KEEP_MS = 3 * 24 * HOUR

async function doneKey($: EngineInterface): Promise<string | undefined> {
  try {
    const p = (await $.session.info()).transcriptPath
    return p ? DONE_KEY + p : undefined
  } catch {
    return undefined
  }
}

async function saveDoneAt($: EngineInterface, t: number): Promise<void> {
  const k = await doneKey($)
  if (k !== undefined) await $.store.set(k, t).catch(() => {})
}

async function restoreDoneAt($: EngineInterface): Promise<void> {
  try {
    const t = await $.clock.now()
    // Drop keys of conversations older than three days, so the store does not grow without end
    for (const k of await $.store.keys()) {
      if (!k.startsWith(DONE_KEY) && !k.startsWith(YIELD_KEY)) continue
      const v = Number(await $.store.get(k))
      if (!(v > 0) || t - v > KEEP_MS) await $.store.delete(k)
    }
    if ((await read($, phase)).kind !== 'none') return
    const k = await doneKey($)
    if (k === undefined) return
    const at = Number(await $.store.get(k))
    if (at > 0) {
      await update($, phase, (): Phase => ({ kind: 'cached', at }))
      await update($, now, () => t)
    }
  } catch {}
}

// Another conversation took this one's place (/clear, /resume): forget the old context size without playing a
// compaction, and pick up that conversation's own countdown
async function followSession($: EngineInterface): Promise<void> {
  try {
    const path = (await $.session.info()).transcriptPath
    if (!path || path === seenPath) return
    if (seenPath !== '') {
      await update($, ctx, () => 0)
      if (!themeOn) await setYield($, true) // the other theme is still on the screen
    }
    seenPath = path
    await restoreDoneAt($)
  } catch {}
}

// A message that was blocked before its turn: take back what sending it showed
async function takeBack($: EngineInterface): Promise<void> {
  await update($, busy, () => 0)
  await update($, phase, (): Phase => ({ kind: 'none' }))
  await restoreDoneAt($)
}

// Loaded or reloaded in the middle of a turn: its start is not raised again. The engine is also busy for a background
// subagent alone, which is not a turn
async function joinTurn($: EngineInterface): Promise<void> {
  try {
    const st = (await $.session.info()).state?.status
    if (st === undefined || st === 'idle') return // waiting on the person is still a turn
    const running = (await $.agent.list()).filter(a => a.taskStatus === 'running').map(a => a.id)
    if (running.length === 0) await startWorking($)
    else await update($, agents, () => running)
  } catch {}
}

// Check against what the engine says now. The event that would clear a state may never come (a blocked message,
// a killed subagent, a limit that reset), so events alone are not enough. Local reads only, redrawn only on a change
async function syncState($: EngineInterface): Promise<void> {
  try {
    const st = (await $.session.info()).state?.status
    if (st !== undefined) {
      const w = st === 'waiting' ? 1 : 0
      if (w !== (await read($, waiting))) await update($, waiting, () => w)
    }
    // Between a message and its turn the engine still says idle: allow 10 seconds
    const isIdle = st === 'idle' && (await $.clock.now()) - submittedAt > 10_000
    if (isIdle) {
      if ((await read($, busy)) === 1) await update($, busy, () => 0)
      if ((await read($, phase)).kind === 'working') {
        await update($, phase, (): Phase => ({ kind: 'none' }))
        await restoreDoneAt($)
      }
    }
    const alive = await read($, agents)
    if (alive.length === 0) return
    if (isIdle) return void (await update($, agents, () => []))
    const ended = (await $.agent.list()).filter(a => ['completed', 'failed', 'killed'].includes(a.taskStatus)).map(a => a.id)
    if (alive.some(id => ended.includes(id))) await update($, agents, a => a.filter(id => !ended.includes(id)))
  } catch {}
}

async function startWorking($: EngineInterface): Promise<void> {
  submittedAt = await $.clock.now()
  await update($, busy, () => 1)
  if ((await read($, cold)) === 1) {
    // Relit from dormancy: the app plays the wake chord as this message's "sent" cue (when it's on), and the chosen
    // ambience comes back about 3.5 s later, from the clock below, so the chord isn't swapped out before it sounds
    await update($, cold, () => 0)
    if (wakeChord) relitAt = await $.clock.now()
    else if (themeOn) await applyTheme($)
  }
  if ((await read($, phase)).kind === 'working') return
  const t = await $.clock.now()
  await update($, phase, (): Phase => ({ kind: 'working', startedAt: t }))
  await update($, now, () => t)
}

export const register: Register = (on, options) => {
  let warnedFor = 0
  // Settings (asked at install, changeable in /config)
  const limit = Number(options.contextLimit) > 10_000 ? Number(options.contextLimit) : LIMIT
  const chirp = options.mergeChirp === true
  const flags = (options.comets === false ? 1 : 0) + (options.eclipse === false ? 2 : 0) + (options.trails === false ? 4 : 0)
  const showStatus = options.statusLine !== false
  glass = options.glass === false ? { blur: 0, opacity: 0 } : { blur: 2, opacity: 0.2 }
  msgAlpha = toMsgAlpha(options.messageOpacity)
  if (options.doneCue === 'falling') doneName = 'falling'
  ambName = toAmbienceName(options.ambience)
  wakeChord = options.wakeChord !== false

  on('session.start', async ($, e, next) => {
    await loadSoundPicks($)
    if (!(await hasYielded($))) await applyTheme($)
    started = true
    // Another plugin may already own the name: that must not stop the rest of the start
    await $.command.register({ name: 'blackhole', description: 'Apply the Black Hole Theme' }).catch(() => {})
    // macOS has a friendly ComputerName; elsewhere fall back to the short hostname
    for (const cmd of [['scutil', '--get', 'ComputerName'], ['hostname', '-s'], ['hostname']]) {
       try {
          const name = (await $.process.run(cmd)).stdout.trim()
          if (name) {
            await update($, machine, () => name)
            break
          }
       } catch {}
    }
    await restoreDoneAt($)
    await readUsage($)
    await readModel($)
    await followSession($)
    await joinTurn($)
    $.clock.every(1000, async () => {
     try {
      if (relitAt > 0 && (await $.clock.now()) - relitAt > 3500) {
        relitAt = 0
        if (themeOn) await applyTheme($)
      }
      const p = await read($, phase)
      if (p.kind === 'none') return
      const t = await $.clock.now()
      if (p.kind === 'cached') {
        const until = expiry(p.at)
        const isCold = t > until ? 1 : 0
        if ((await read($, cold)) !== isCold) {
          // The hole goes dormant, and so does the sound (or both come back, when the cache was warmed again)
          await update($, cold, () => isCold)
          if (themeOn && relitAt === 0) await applyTheme($)
        }
        // Past it, stop redrawing, but only once the line shows it: after a laptop sleep the last time drawn is old
        if (t - until > 2000 && (await read($, now)) >= until) return
      }
      // A cache that only lives 5 minutes gets no reminder, or one would show after every reply
      if (p.kind === 'cached' && warnedFor !== p.at && expiry(p.at) - p.at > FIVE_MIN + 60_000 && expiry(p.at) - t <= FIVE_MIN) {
        warnedFor = p.at
        $.ui.toast('Prompt cache expires in 5 minutes')
      }
      await update($, now, () => t)
     } catch {}
    })
    $.clock.every(5_000, async () => {
      await followSession($)
      await readUsage($)
      await readModel($)
      await syncState($)
    })
    $.clock.every(30_000, () => rotateAmbience($))
    return next(e)
  })

  on('command.run', { command: 'blackhole' }, async $ => {
    await applyTheme($)
    await setYield($, false)
    return { text: 'Black hole applied. Hold on the empty backdrop to pull out a planet: let go gently and it spirals in, fling it fast and it slingshots away.' }
  })

  // Another plugin set or cleared the theme: ours is no longer the one shown, so going dormant or changing the
  // ambience must not take the screen back
  on('theme.set', async ($, e, next) => {
    const r = await next(e) // a refused set throws here, and ours stays
    if (!next.origin.plugin.startsWith(P)) {
      themeOn = false
      if (started) await setYield($, true)
    }
    return r
  })
  on('theme.clear', async ($, e, next) => {
    const r = await next(e)
    if (!next.origin.plugin.startsWith(P)) {
      themeOn = false
      if (started) await setYield($, true)
    }
    return r
  })

  // /clear starts a new conversation without reloading the plugin: size, countdown and errors start over
  on('session.end', async ($, e, next) => {
    // The app closes: a resume brings no theme back, so the hole may show again (a reload does not come here)
    if (e.reason !== 'clear' && e.reason !== 'resume' && e.reason !== 'unload') await setYield($, false)
    if (e.reason === 'clear' || e.reason === 'resume') {
      cacheUntil = 0
      // Dormant until now: the usual ambience comes back from the clock, as after a message
      if ((await read($, cold)) === 1) relitAt = await $.clock.now()
      await update($, ctx, () => 0)
      await update($, tools, () => 0)
      await update($, cold, () => 0)
      await update($, busy, () => 0)
      await update($, errs, () => 0)
      await update($, agents, () => [])
      await update($, phase, (): Phase => ({ kind: 'none' }))
    }
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId === undefined) {
      const k = toolKind(String(e.tool), e.tool === 'Bash' ? String(e.command ?? '') : '')
      await update($, kind, () => k).catch(() => {})
      await update($, tools, n => n + 1).catch(() => {})
      // Reloaded in the middle of this turn: a tool call says it is running
      if ((await read($, busy).catch(() => 1)) === 0) await startWorking($).catch(() => {})
    }
    // Gating hook: whatever happens above, the tool call always goes through
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await startWorking($).catch(() => {})
    // Gating hook: whatever happens above, the prompt always goes through
    const r = await next(e)
    if ('drop' in r && r.drop !== undefined && e.turnId === undefined) await takeBack($).catch(() => {})
    return r
  })

  on('turn.start', async ($, e, next) => {
    const id = e.agentId
    if (id === undefined) {
      await startWorking($)
      await readModel($)
    } else await update($, agents, a => (a.includes(id) ? a : [...a, id]))
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const r = await next(e)
    const id = e.agentId
    if (id !== undefined) {
      await update($, agents, a => a.filter(x => x !== id))
      // Opt-in: a gravitational-wave chirp as the small hole merges (the file starts with 1.75 s of silence to line up)
      if (chirp) void $.audio.play({ asset: 'sounds/merge-chirp.wav' }, { gain: 0.6 }).catch(() => {})
    }
    if (id === undefined) {
      await readUsage($) // the cache expiry first, or the countdown starts from the last turn's
      await update($, busy, () => 0)
      if (e.reason === 'error') await update($, errs, n => (n + 1) % 1024)
      const t = await $.clock.now()
      await update($, phase, (): Phase => ({ kind: 'cached', at: t }))
      await update($, now, () => t)
      await saveDoneAt($, t)
    }
    return r
  })

  on('session.measure', async ($, e, next) => {
    await setWin($, e.context.window)
    await setCtx($, e.context.tokens)
    await setFiveH($, e.rateLimits)
    return next(e)
  })

  on('session.state', async ($, e, next) => {
    const w = e.status === 'waiting' ? 1 : 0
    if (w !== (await read($, waiting))) await update($, waiting, () => w)
    return next(e)
  })

  // Status line under the prompt box: machine · 5h left · context · turn timer / cache countdown
  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    if (!showStatus) return next(e)
    const name = await read($, machine)
    const five = await read($, fiveH)
    const used = await read($, ctx)
    const full = Math.min(limit, (await read($, win)) || limit)
    const parts = [
      name !== '' ? `💻 ${name}` : '',
      five >= 0 ? `⚡ 5h ${Math.max(0, Math.round(100 - five))}%` : '',
      used > 0 ? `🧠 ${Math.round(used / 1000)}k${used >= full * 0.85 ? ' ⚠' : ''}` : '',
      timerText(await read($, phase), await read($, now)),
    ].filter(s => s !== '')
    return next({ ...e, props: { ...e.props, hint: parts.join('  ·  ') } })
  })

  // Right-click a message: pick the ambience and the done sound (only while this theme is applied).
  // Not on links, selected text or code, which have their own menus
  on('ui.render', { component: 'ContextMenu' }, async ($, e, next) => {
    const p = e.props
    if (!themeOn || p.link !== undefined || p.selection !== undefined || p.code !== undefined) return next(e)
    const { Box, Button } = $.ui.resolve(e)
    const rest = await next(e)
    const mark = (isOn: boolean) => (isOn ? '✓ ' : '\u2003 ')
    return (
      <Box flexDirection="column">
        {(Object.keys(AMB_LABEL) as AmbienceName[]).map(n => (
          <Button key={`amb-${n}`} onPress={() => pickAmbience($, n)}>
            {mark(n === ambName)}Ambience · {AMB_LABEL[n]}
          </Button>
        ))}
        {DONE_NAMES.map(n => (
          <Button key={`done-${n}`} onPress={() => pickDone($, n)}>
            {mark(n === doneName)}Done sound · {DONE_LABEL[n]}
          </Button>
        ))}
        {rest}
      </Box>
    )
  })

  // Draw only our own scene; any other theme passes through untouched
  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    if (!e.props.plugin.startsWith(P) || e.props.scene !== SCENE) return next(e)
    const { Svg, Shader } = $.ui.resolve(e)
    const still = <Svg source={BH_STILL} alt="Black hole: accretion disk around the event horizon, starlight bent by gravity" />
    if (Shader === undefined) return still
    const fill = Math.min(1, (await read($, ctx)) / Math.min(limit, (await read($, win)) || limit))
    const five = await read($, fiveH)
    const toolCount = await read($, tools)
    return (
      <Shader
        module="./scenes/black-hole.ts"
        values={{
          fill,
          calls: toolCount % 1024,
          mode: (await read($, busy)) + 2 * (await read($, waiting)) + 4 * (await read($, spent)) + 8 * (await read($, cold)),
          agents: Math.min(3, (await read($, agents)).length),
          evts: ((await read($, errs)) % 32) + 32 * ((await read($, compacts)) % 32),
          mass: Math.min(1, toolCount / MASS_FULL),
          fuel: five < 0 ? 1 : Math.max(0, Math.min(1, 1 - five / 100)),
          look: (await read($, model)) + 4 * (await read($, kind)) + 28 * flags,
        }}
      >
        {still}
      </Shader>
    )
  })
}
