import { expect, mock, test } from 'claude-code/testing'

// Each test sets a state up, withholds the event that would clear it, and checks that the hole follows the engine anyway
const HOUR = 3_600_000
const T0 = 1_800_000_000_000

const setup = async ($: any, on: any, doneAt?: number) => {
  const w: any = { tokens: 100_000, window: 1_000_000, rate: [], status: 'idle', model: 'claude-opus-5-6', agents: [], cache: undefined, themes: [], toasts: [], hint: '' }
  const clock = mock.clock(on, { now: T0 } as never)
  const store = new Map<string, unknown>(doneAt === undefined ? [] : [['doneAt:/t', doneAt]])
  on('session.usage', () => ({ value: { context: { tokens: w.tokens, window: w.window }, rateLimits: w.rate, promptCache: w.cache } }))
  on('session.info', () => ({ value: { transcriptPath: '/t', state: { status: w.status } } }))
  on('session.model', () => ({ value: w.model }))
  on('agent.list', () => ({ value: w.agents }))
  on('store.get', (_: any, e: any) => ({ value: store.get(e.key) }))
  on('store.set', (_: any, e: any) => { store.set(e.key, e.value); return { value: undefined } })
  on('store.keys', () => ({ value: [...store.keys()] }))
  on('store.delete', () => ({ value: undefined }))
  on('audio.play', () => ({ value: undefined }))
  on('ui.toast', (_: any, e: any) => { w.toasts.push(e); return { value: undefined } })
  on('process.run', () => ({ value: { stdout: 'test', stderr: '', exitCode: 0 } }))
  on('theme.set', (_: any, e: any) => { w.themes.push(JSON.stringify(e.sound ?? null)); return { value: { isDrawn: true } } })
  on('command.register', () => ({ value: { command: 'x' } }))
  on('session.start', (_: any, e: any) => ({ cwd: e.cwd }))
  on('session.end', () => ({ sessionId: 's' }))
  on('turn.start', () => ({ turnId: 't' }))
  on('turn.complete', () => ({ text: '' }))
  on('prompt.submit', (_: any, e: any) => ({ text: e.text }))
  on('tool.call', () => ({ result: {} }))
  on('ui.render', { component: 'PromptHint' }, ($: any, e: any) => { w.hint = String(e.props.hint); const { Text } = $.ui.resolve(e); return h(Text, null, w.hint) })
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
  return { w, look, hint, wait, start, done }
}

test('compaction: the halo drops at once and the disk is swallowed once', async ($, on) => {
  const s = await setup($, on)
  s.w.tokens = 390_000
  await s.wait(5_000)
  expect((await s.look()).fill > 0.9).toBe(true)
  s.w.tokens = undefined
  await s.wait(10_000)
  const v = await s.look()
  expect(v.fill).toBe(0)
  expect(v.evts).toBe(32)
})

test('a small context window counts as full', async ($, on) => {
  const s = await setup($, on)
  s.w.window = 200_000
  s.w.tokens = 180_000
  await s.wait(5_000)
  expect((await s.look()).fill).toBe(0.9)
  expect(await s.hint()).toContain('180k ⚠')
})

test('a blocked message does not leave the hole busy or the timer running', async ($, on) => {
  const s = await setup($, on)
  await $.prompt.submit({ text: 'hi' } as never)
  expect((await s.look()).busy).toBe(1)
  await s.wait(20_000)
  expect((await s.look()).busy).toBe(0)
  expect((await s.hint()).includes('⏱')).toBe(false)
})

test('a long turn stays busy', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  await s.wait(60_000)
  expect((await s.look()).busy).toBe(1)
  expect(await s.hint()).toContain('⏱')
})

test('past the reset time the neutron star turns back', async ($, on) => {
  const s = await setup($, on)
  s.w.rate = [{ kind: 'five_hour', percentUsed: 100, resetsAt: new Date(T0 + 60_000).toISOString() }]
  await s.start(); await s.done()
  expect((await s.look()).spent).toBe(1)
  await s.wait(70_000)
  const v = await s.look()
  expect(v.spent).toBe(0)
  expect(v.fuel).toBe(1)
  expect(await s.hint()).toContain('5h 100%')
})

test('changing the model while idle recolors the hole', async ($, on) => {
  const s = await setup($, on)
  s.w.model = 'claude-haiku-5-5'
  await s.wait(5_000)
  expect((await s.look()).model).toBe(2)
})

test('a killed subagent leaves orbit', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  s.w.agents = [{ id: 'a1', taskStatus: 'running' }]
  await $.turn.start({ text: '', turnId: 'x', agentId: 'a1' } as never)
  await s.wait(10_000)
  expect((await s.look()).agents).toBe(1)
  s.w.agents = [{ id: 'a1', taskStatus: 'killed' }]
  await s.wait(5_000)
  expect((await s.look()).agents).toBe(0)
})

test('a background subagent outlives a stopped turn', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  s.w.agents = [{ id: 'bg', taskStatus: 'running' }]
  await $.turn.start({ text: '', turnId: 'x', agentId: 'bg' } as never)
  await s.done('aborted')
  expect((await s.look()).agents).toBe(1)
})

test('a 5-minute cache: honest countdown, dormant on time, no reminder', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  s.w.cache = { isWarm: true, ttl: '5m', expiresAt: T0 + 300_000 }
  await s.done()
  await s.wait(5_000)
  expect(await s.hint()).toContain('⏳ 4:5')
  await s.wait(310_000)
  expect((await s.look()).cold).toBe(1)
  expect(s.w.toasts.length).toBe(0)
})

// Restored 20 seconds short of the hour, so a test does not tick through all of it
const NEARLY = T0 - HOUR + 20_000

test('an hour: dormant, then awake again with its usual ambience', async ($, on) => {
  const s = await setup($, on, NEARLY)
  const awake = s.w.themes.at(-1)
  await s.wait(30_000)
  expect((await s.look()).cold).toBe(1)
  expect(s.w.themes.at(-1) === awake).toBe(false)
  expect(s.w.toasts.length).toBe(1)
  await s.start()
  await s.wait(10_000)
  expect((await s.look()).cold).toBe(0)
  expect(s.w.themes.at(-1)).toBe(awake)
})

test('/clear starts over', async ($, on) => {
  const s = await setup($, on)
  await s.start()
  await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
  await s.done()
  s.w.tokens = undefined
  await $.session.end({ reason: 'clear' } as never)
  await s.wait(5_000)
  const v = await s.look()
  expect(v.mass).toBe(0)
  expect(v.fill).toBe(0)
  expect(v.evts).toBe(0)
  expect(/🧠|⏳|⌛/.test(await s.hint())).toBe(false)
})

const other = {
  name: 'other',
  register: (on: any) => {
    on('command.run', { command: 'other' }, async ($: any) => {
      await $.theme.set({ backdrop: { scene: 'other-theme' } })
      return { text: 'ok' }
    })
  },
}

test('another theme is never replaced', { plugins: [other as never] }, async ($, on) => {
  const s = await setup($, on, NEARLY)
  await $.command.run({ command: 'other' } as never)
  const n = s.w.themes.length
  await s.wait(30_000)
  await s.start()
  await s.wait(10_000)
  expect(s.w.themes.length).toBe(n)
})
