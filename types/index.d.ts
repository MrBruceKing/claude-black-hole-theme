export type Phase =
  | { kind: 'none' }
  | { kind: 'working'; startedAt: number }
  | { kind: 'cached'; at: number }

declare module 'claude-code' {
  interface PluginState {
    'black-hole-theme': {
      tools: number
      ctx: number
      win: number
      busy: number
      cold: number
      spent: number
      agents: string[]
      errs: number
      compacts: number
      waiting: number
      model: number
      kind: number
      machine: string
      phase: Phase
      now: number
      fiveH: number
    }
  }
}
