import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionRateLimit, ThemeCue, ThemeSetArgs } from 'claude-code'

import type { Phase } from '../types'
import { makeColors } from './make-colors.js'

const P = 'black-hole-theme'
const SCENE = 'black-hole'
const LIMIT = 400_000 // context treated as "full"
const HOUR = 3_600_000 // prompt cache lifetime
const FIVE_MIN = 300_000

// ---- state the shader and the status line read ----
const tools = atom({ plugin: 'black-hole-theme', key: 'tools' } as const, 0)
const ctx = atom({ plugin: 'black-hole-theme', key: 'ctx' } as const, 0)
const busy = atom({ plugin: 'black-hole-theme', key: 'busy' } as const, 0)
const cold = atom({ plugin: 'black-hole-theme', key: 'cold' } as const, 0) // 1 once the prompt cache has expired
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

const bhColors = {
  ...bh.theme,
  inputs: {
    ...bh.theme.inputs,
    dark: { ...bh.theme.inputs.dark, 'bg-user-message': '#161A33', 'text-user-message': '#ECEEF8' },
  },
} as typeof bh.theme

// Frosted glass between the scene and the chat: light by default, off in /config
let glass = { blur: 2, opacity: 0.2 }
const BH_BASE: ThemeSetArgs = {
  colors: bhColors,
  backdrop: { scene: SCENE, glass: { blur: 2, opacity: 0.2 } },
  overrideColorScheme: 'dark',
}

const BH_STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 24 },
  Heading: { color: '#F2C879', fontWeight: 'semibold' },
  UserMessage: { radius: 16, paddingX: 14, paddingY: 10 },
  AssistantMessage: { backgroundColor: 'surface-1', radius: 12, padding: 14 },
  ToolUse: { backgroundColor: 'surface-2', radius: 8, paddingX: 8 },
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

const BH_SOUND: ThemeSetArgs['sound'] = {
  // A deep space hum with the odd starlight chime; the speaker menu can turn just this off
  ambience: {
    layers: [
      { wave: 'sine', notes: ['A1'], drone: true, gain: 0.16, filter: { type: 'lowpass', hz: 180 }, tremolo: { hz: 0.07, depth: 0.4 } },
      { wave: 'triangle', notes: ['E2'], drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 260 }, tremolo: { hz: 0.11, depth: 0.6 } },
      // An octave above the hum, so laptop speakers (which can't play 55 Hz) still carry it
      { wave: 'sine', notes: ['A2'], drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 400 }, tremolo: { hz: 0.07, depth: 0.4 } },
      // Rarer and softer than before, so a chime isn't mistaken for Claude finishing
      { wave: 'bell', notes: ['A5', 'E6', 'B5', 'E5'], scatter: 0.04, gain: 0.03, attack: 0.01, release: 2.5 },
    ],
    reverb: 0.7,
  },
  cues: {
    // done falls home to A, so it sounds finished; ask rises and hangs, like a question
    done: MOTIF(['E5', 'B4', 'A4'], ['E4', 'B3', 'A3']),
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
}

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

async function applyTheme($: EngineInterface): Promise<void> {
  const base: ThemeSetArgs = { ...BH_BASE, backdrop: { scene: SCENE, glass } }
  const attempts: ThemeSetArgs[] = [{ ...base, style: BH_STYLE, sound: BH_SOUND }, { ...base, style: BH_STYLE }, base]
  for (const [i, look] of attempts.entries()) {
    try {
      const set = await $.theme.set(look)
      if (!set.isDrawn) $.ui.status(set.reason)
      return
    } catch (error) {
      $.ui.log(String(error))
      if (i === 0) $.ui.toast(`Theme sound refused, applied without it: ${String(error).slice(0, 80)}`)
    }
  }
}

// ---- status line ----
const mmss = (ms: number): string => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const timerText = (p: Phase, t: number): string => {
  if (p.kind === 'none') return ''
  if (p.kind === 'working') return `⏱ ${mmss(t - p.startedAt)}`
  const left = p.at + HOUR - t
  if (left <= 0) return '⌛ cache cold'
  return left <= FIVE_MIN ? `⏳ ${mmss(left)} !` : `⏳ ${mmss(left)}`
}

async function setFiveH($: EngineInterface, rs: readonly SessionRateLimit[]): Promise<void> {
  const r = rs.find(x => x.kind === 'five_hour')
  if (r !== undefined) await update($, fiveH, () => r.percentUsed)
}

// A context that drops below half (from over 50K) has just been compacted
async function setCtx($: EngineInterface, n: number): Promise<void> {
  const before = await read($, ctx)
  if (before > 50_000 && n > 0 && n < before * 0.5) await update($, compacts, c => (c + 1) % 1024)
  await update($, ctx, () => n)
}

async function readUsage($: EngineInterface): Promise<void> {
  try {
    const u = await $.session.usage()
    if (u.context.tokens !== undefined) await setCtx($, u.context.tokens)
    await setFiveH($, u.rateLimits)
  } catch {}
}

async function startWorking($: EngineInterface): Promise<void> {
  await update($, busy, () => 1)
  await update($, cold, () => 0)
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

  on('session.start', async ($, e, next) => {
    await applyTheme($)
    await $.command.register({ name: 'blackhole', description: 'Apply the Black Hole Theme' })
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
    await readUsage($)
    await readModel($)
    $.clock.every(1000, async () => {
      const p = await read($, phase)
      if (p.kind === 'none') return
      const t = await $.clock.now()
      if (p.kind === 'cached' && t - p.at > HOUR) {
        if ((await read($, cold)) === 0) await update($, cold, () => 1)
        if (t - p.at > HOUR + 2000) return
      }
      if (p.kind === 'cached' && warnedFor !== p.at && p.at + HOUR - t <= FIVE_MIN) {
        warnedFor = p.at
        $.ui.toast('Prompt cache expires in 5 minutes')
      }
      await update($, now, () => t)
    })
    return next(e)
  })

  on('command.run', { command: 'blackhole' }, async $ => {
    await applyTheme($)
    return { text: 'Black hole applied. Hold on the empty backdrop to pull out a planet: let go gently and it spirals in, fling it fast and it slingshots away.' }
  })

  on('tool.call', async ($, e, next) => {
    if (e.agentId === undefined) {
      const k = toolKind(String(e.tool), e.tool === 'Bash' ? String(e.command ?? '') : '')
      await update($, kind, () => k).catch(() => {})
      await update($, tools, n => n + 1).catch(() => {})
    }
    // Gating hook: whatever happens above, the tool call always goes through
    return next(e)
  })

  on('prompt.submit', async ($, e, next) => {
    await startWorking($).catch(() => {})
    // Gating hook: whatever happens above, the prompt always goes through
    return next(e)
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
      await update($, busy, () => 0)
      if (e.reason === 'error') await update($, errs, n => (n + 1) % 1024)
      if (e.reason === 'aborted') await update($, agents, () => [])
      const t = await $.clock.now()
      await update($, phase, (): Phase => ({ kind: 'cached', at: t }))
      await update($, now, () => t)
      await readUsage($)
    }
    return r
  })

  on('session.measure', async ($, e, next) => {
    if (e.context.tokens !== undefined) await setCtx($, e.context.tokens)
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
    const parts = [
      name !== '' ? `💻 ${name}` : '',
      five >= 0 ? `⚡ 5h ${Math.max(0, Math.round(100 - five))}%` : '',
      used > 0 ? `🧠 ${Math.round(used / 1000)}k${used >= limit * 0.9 ? ' ⚠' : ''}` : '',
      timerText(await read($, phase), await read($, now)),
    ].filter(s => s !== '')
    return next({ ...e, props: { ...e.props, hint: parts.join('  ·  ') } })
  })

  // Draw only our own scene; any other theme passes through untouched
  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    if (!e.props.plugin.startsWith(P) || e.props.scene !== SCENE) return next(e)
    const { Svg, Shader } = $.ui.resolve(e)
    const still = <Svg source={BH_STILL} alt="Black hole: accretion disk around the event horizon, starlight bent by gravity" />
    if (Shader === undefined) return still
    const fill = Math.min(1, (await read($, ctx)) / limit)
    const five = await read($, fiveH)
    const toolCount = await read($, tools)
    return (
      <Shader
        module="./scenes/black-hole.ts"
        values={{
          fill,
          calls: toolCount % 1024,
          mode: (await read($, busy)) + 2 * (await read($, waiting)) + 4 * (await read($, cold)),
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
