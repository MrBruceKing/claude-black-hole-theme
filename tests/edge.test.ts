import { expect, mock, test } from 'claude-code/testing'

// Found by an independent review of 1.6.3: reload, resume, sleep, blocked messages, other themes
const HOUR = 3_600_000
const T0 = 1_800_000_000_000

const setup = async ($: any, on: any, doneAt?: number, w0?: any) => {
  on('env.get', () => ({ value: undefined }))
  const w: any = { tokens: 100_000, window: 1_000_000, rate: [], status: 'idle', model: 'claude-opus-5-6', agents: [], cache: undefined, themes: [], toasts: [], hint: '' }
  const clock = mock.clock(on, { now: T0 } as never)
  const store = w.store = new Map<string, unknown>(doneAt === undefined ? [] : [['doneAt:/t', doneAt]])
  on('session.usage', () => ({ value: { context: { tokens: w.tokens, window: w.window }, rateLimits: w.rate, promptCache: w.cache } }))
  on('session.info', () => ({ value: { transcriptPath: w.path ?? '/t', state: { status: w.status } } }))
  on('session.model', () => ({ value: w.model }))
  on('agent.list', () => ({ value: w.agents }))
  on('store.get', (_: any, e: any) => ({ value: store.get(e.key) }))
  on('store.set', (_: any, e: any) => { store.set(e.key, e.value); return { value: undefined } })
  on('store.keys', () => ({ value: [...store.keys()] }))
  on('store.delete', (_: any, e: any) => { store.delete(e.key); return { value: undefined } })
  on('audio.play', () => ({ value: undefined }))
  on('ui.toast', (_: any, e: any) => { w.toasts.push(e); return { value: undefined } })
  on('process.run', () => ({ value: { stdout: 'test', stderr: '', exitCode: 0 } }))
  on('theme.set', (_: any, e: any) => { if (e.backdrop?.scene === 'bad') throw new Error('out of range'); w.themes.push(JSON.stringify(e.sound ?? null)); return { value: { isDrawn: true } } })
  on('command.register', () => { if (w.taken) throw new Error('refused'); return { value: { command: 'x' } } })
  on('session.start', (_: any, e: any) => ({ cwd: e.cwd }))
  on('session.end', () => ({ sessionId: 's' }))
  on('session.measure', () => ({ changed: [] }))
  on('turn.start', () => ({ turnId: 't' }))
  on('turn.complete', () => ({ text: '' }))
  on('prompt.submit', (_: any, e: any) => (w.drop ? { drop: 'no' } : { text: e.text }))
  on('tool.call', () => ({ result: {} }))
  on('ui.render', { component: 'PromptHint' }, ($: any, e: any) => { w.hint = String(e.props.hint); const { Text } = $.ui.resolve(e); return h(Text, null, w.hint) })
  if (w0) Object.assign(w, w0)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  const look = async () => {
    const ui = await $.ui.mount({ plugin: 'black-hole-theme', surface: 'desktop', component: 'Backdrop', props: { plugin: 'black-hole-theme', scene: 'black-hole' } })
    const v = (await ui.find({ type: 'Shader' })).props.values
    await ui.unmount()
    return { ...v, busy: v.mode & 1, spent: (v.mode >> 2) & 1, cold: (v.mode >> 3) & 1, model: v.look % 4 }
  }
  const hint = async () => {
    const ui = await $.ui.mount({ plugin: 'black-hole-theme', surface: 'desktop', component: 'PromptHint', props: { hint: '' } })
    await ui.unmount()
    return w.hint as string
  }
  const wait = async (ms: number) => { for (let i = 0; i < ms; i += 5_000) await clock.advance(5_000) }
  const start = async () => { w.status = 'busy'; await $.prompt.submit({ text: 'hi' }); await $.turn.start({ text: 'hi', turnId: 't' }) }
  const done = async (reason = 'answer') => { w.status = 'idle'; await $.turn.complete({ turnId: 't', answer: '', durationMs: 1, reason }) }
  return { w, clock, look, hint, wait, start, done }
}


const NEARLY = T0 - HOUR + 20_000
const D = (t: string) => t.includes('"send"') ? 'DORMANT' : 'awake'
const mk = (reg: any) => ({ name: 'other', register: reg }) as never
const otherTheme = mk((on: any) => { on('command.run', { command: 'other' }, async ($: any) => { await $.theme.set({ backdrop: { scene: 'other-theme' } }); return { text: 'ok' } }) })
const badTheme = mk((on: any) => { on('command.run', { command: 'other' }, async ($: any) => { try { await $.theme.set({ backdrop: { scene: 'bad' } }) } catch {} return { text: 'ok' } }) })
const sameName = mk((on: any) => { on('command.run', { command: 'other' }, async ($: any) => { await $.theme.set({ backdrop: { scene: 'black-hole' } }); return { text: 'ok' } }) })
const sleeper = mk((on: any) => {
  let skew = 0
  on('command.run', { command: 'other' }, async ($: any) => { skew = 3 * 3_600_000; return { text: 'ok' } })
  on('clock.now', async ($: any, e: any, next: any) => { const r = await next(e); return typeof r === 'number' ? r + skew : { ...r, value: r.value + skew } })
})
const racer = mk((on: any) => {
  let armed = false
  on('command.run', { command: 'other' }, async ($: any) => { armed = true; return { text: 'ok' } })
  on('clock.now', async ($: any, e: any, next: any) => {
    const r = await next(e)
    if (armed) { armed = false; for (let i = 0; i < 40; i++) await $.env.get('X') }
    return r
  })
})
const boot = { cwd: '/', surface: 'desktop', isInteractive: true } as never

test('clear while dormant: ambience', async ($, on) => {
  const s = await setup($, on, NEARLY)
  await s.wait(30_000)
  expect(D(s.w.themes.at(-1))).toBe('DORMANT')
  s.w.path = '/t2'; s.w.tokens = undefined
  await $.session.end({ reason: 'clear' } as never)
  await s.wait(20_000)
  await s.start(); await s.wait(20_000); await s.done(); await s.wait(10_000)
  expect((await s.look()).cold).toBe(0)
  expect(D(s.w.themes.at(-1))).toBe('awake')
})
test('5m cache expired inside a long tool, then stopped', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  s.w.cache = { isWarm: false, ttl: '5m', expiresAt: T0 + 30_000 }
  await s.wait(40_000)
  await s.done('aborted')
  await s.wait(5_000)
  expect(await s.hint()).toContain('cache cold')
})
test('laptop sleep across the expiry', { plugins: [sleeper] }, async ($, on) => {
  const s = await setup($, on)
  await s.start(); await s.done(); await s.wait(5_000)
  await $.command.run({ command: 'other' } as never)
  await s.wait(10_000)
  expect((await s.look()).cold).toBe(1)
  expect(await s.hint()).toContain('cache cold')
})
test('reload while another theme is on', { plugins: [otherTheme] }, async ($, on) => {
  const s = await setup($, on)
  await $.command.run({ command: 'other' } as never)
  const n = s.w.themes.length
  await $.session.start(boot)
  expect(s.w.themes.length).toBe(n)
})
test('another theme is refused: ours still shown', { plugins: [badTheme] }, async ($, on) => {
  const s = await setup($, on, NEARLY)
  await $.command.run({ command: 'other' } as never)
  await s.wait(30_000)
  expect((await s.look()).cold).toBe(1)
  expect(D(s.w.themes.at(-1))).toBe('DORMANT')
})
test('another plugin with the same scene name', { plugins: [sameName] }, async ($, on) => {
  const s = await setup($, on, NEARLY)
  await $.command.run({ command: 'other' } as never)
  const n = s.w.themes.length
  await s.wait(30_000)
  expect(s.w.themes.length).toBe(n)
})
test('resume another conversation: countdown', async ($, on) => {
  const s = await setup($, on)
  await s.start(); await s.done()
  s.w.store.set('doneAt:/t2', T0 - 600_000); s.w.path = '/t2'
  await $.session.end({ reason: 'resume' } as never)
  await s.wait(10_000)
  expect(await s.hint()).toContain('⏳')
})
test('five hour window leaves', async ($, on) => {
  const s = await setup($, on)
  s.w.rate = [{ kind: 'five_hour', percentUsed: 90 }]
  await s.wait(5_000); s.w.rate = []; await s.wait(10_000)
  expect((await s.hint()).includes('5h 10%')).toBe(false)
})
test('one measure and one poll at once: one swallow', async ($, on) => {
  const s = await setup($, on)
  s.w.tokens = 390_000; await s.wait(5_000); s.w.tokens = undefined
  await Promise.all([s.clock.advance(5_000), $.session.measure({ context: { window: 1_000_000 }, rateLimits: [], changed: ['context'] } as never)])
  expect((await s.look()).evts).toBe(32)
})
test('blocked message while a background agent runs', async ($, on) => {
  const s = await setup($, on)
  s.w.status = 'busy'
  s.w.drop = true
  await $.prompt.submit({ text: 'hi' } as never)
  await s.wait(5_000)
  expect((await s.look()).busy).toBe(0)
})
test('loaded while a turn runs', async ($, on) => {
  const s = await setup($, on, NEARLY, { status: 'busy' })
  await s.wait(30_000)
  const v = await s.look()
  expect(`${v.busy} ${v.cold} ${D(s.w.themes.at(-1))} ${(await s.hint()).includes('⏱')}`).toBe('1 0 awake true')
})
for (const d of [0, 2, 7]) test(`submit ${d} ms into a tick while dormant`, { plugins: [racer] }, async ($, on) => {
  const s = await setup($, on, NEARLY)
  await s.wait(30_000)
  await $.command.run({ command: 'other' } as never)
  s.w.status = 'busy'
  const tick = s.clock.advance(1_000)
  await new Promise<void>(r => (globalThis as any).setTimeout(r, d))
  await $.prompt.submit({ text: 'hi' } as never); await $.turn.start({ text: 'hi', turnId: 't' } as never)
  await tick
  await s.wait(20_000)
  const v = await s.look()
  expect(`${v.busy} ${v.cold} ${D(s.w.themes.at(-1))}`).toBe('1 0 awake')
})
test('the command name is already taken: the rest still runs', async ($, on) => {
  const s = await setup($, on, NEARLY, { taken: true })
  await s.wait(30_000)
  expect((await s.look()).cold).toBe(1)
})
test('another theme, app closed, conversation resumed: ours shows again', { plugins: [otherTheme] }, async ($, on) => {
  const s = await setup($, on)
  await $.command.run({ command: 'other' } as never)
  const n = s.w.themes.length
  await $.session.end({ reason: 'other' } as never)
  await $.session.start(boot)
  expect(s.w.themes.length).toBe(n + 1)
})
test('another theme, /clear, then reload: still theirs', { plugins: [otherTheme] }, async ($, on) => {
  const s = await setup($, on)
  await $.command.run({ command: 'other' } as never)
  const n = s.w.themes.length
  await $.session.end({ reason: 'clear' } as never)
  s.w.path = '/t2'
  await s.wait(5_000)
  await $.session.start(boot)
  expect(s.w.themes.length).toBe(n)
})
test('loaded while a permission prompt is open: still a turn', async ($, on) => {
  const s = await setup($, on, NEARLY, { status: 'waiting' })
  s.w.status = 'busy'
  await s.wait(30_000)
  const v = await s.look()
  expect(`${v.busy} ${v.cold}`).toBe('1 0')
})
test('loaded while the turn waits on its subagent: the next tool call shows it', async ($, on) => {
  const s = await setup($, on, undefined, { status: 'busy', agents: [{ id: 'a1', taskStatus: 'running' }] })
  expect((await s.look()).agents).toBe(1)
  await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
  expect((await s.look()).busy).toBe(1)
})
