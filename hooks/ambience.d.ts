import type { ThemeAmbience, ThemeCue } from 'claude-code'

export declare const AMBIENCES: readonly ['quiet', 'deep space', 'voyager', 'focus', '432 resonance', '528 bright']
export type AmbienceName = (typeof AMBIENCES)[number]
export declare const toAmbienceName: (v: unknown) => AmbienceName
export declare const variantCount: (name: AmbienceName) => number
export declare const ambienceFor: (name: AmbienceName, variant: number) => ThemeAmbience
export declare const nextSwapMs: () => number
export declare const DORMANT: ThemeAmbience
export declare const WAKE_CUE: ThemeCue
